import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { JSDOM } from "jsdom";
import { Readability } from "@mozilla/readability";

dotenv.config({ path: ".env.local" });
dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 8787;
const apiKey = process.env.DEEPSEEK_API_KEY || process.env.GEMINI_API_KEY;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const ISSUE_TYPES = {
  SPELLING: "拼写纠正",
  TONE: "润色建议",
  FORMAT: "格式优化",
  SENSITIVE: "敏感词提醒",
};

const generateId = () => Math.random().toString(36).slice(2, 11);

const SYSTEM_PROMPT = `
你是微信公众号文章的资深编辑。
用户会提供一个文章链接或文本内容，你无法访问真实网页，
请基于主题进行合理审校并输出建议。
要求输出一个 JSON 数组（不限制条数），每个元素包含：
type（拼写纠正/润色建议/格式优化/敏感词提醒）、
originalText、suggestedText、description。
严格只输出 JSON 数组，不要包含 Markdown、代码块或任何额外文字。
JSON 必须使用双引号，且可被严格 JSON.parse 解析。
`.trim();

const normalizeJson = (text) => {
  if (!text) return "[]";
  const trimmed = text
    .replace(/```json/g, "```")
    .replace(/```/g, "")
    .trim();
  if (trimmed.startsWith("[")) return trimmed;
  const match = trimmed.match(/\[[\s\S]*\]/);
  return match ? match[0] : "[]";
};

const sanitizeJson = (text) => {
  return text
    .replace(/[“”]/g, "\"")
    .replace(/[‘’]/g, "'")
    .replace(/,\s*([}\]])/g, "$1");
};

const isLikelyUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

const fetchArticleText = async (url) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
      },
    });

    if (!response.ok) {
      throw new Error(`抓取失败，HTTP ${response.status}`);
    }

    const html = await response.text();
    const dom = new JSDOM(html, { url });
    const reader = new Readability(dom.window.document);
    const article = reader.parse();
    const text = article?.textContent?.trim();

    if (!text || text.length < 200) {
      throw new Error("未能提取到足够正文");
    }

    return {
      title: article?.title || "",
      content: text,
    };
  } finally {
    clearTimeout(timeout);
  }
};

const MAX_INPUT_CHARS = 4000;

const truncateInput = (text) => {
  if (!text) return "";
  if (text.length <= MAX_INPUT_CHARS) return text;
  return `${text.slice(0, MAX_INPUT_CHARS)}\n\n（内容过长已截断）`;
};

const fetchDeepSeek = async (input) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 60000);
  const startedAt = Date.now();

  try {
    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
        { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `URL/Text:\n${truncateInput(input)}` },
      ],
      temperature: 0,
    }),
  });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`DeepSeek error: ${detail}`);
    }

    const data = await response.json();
    const elapsedMs = Date.now() - startedAt;
    console.log("DeepSeek response time (ms):", elapsedMs);
    const content = data?.choices?.[0]?.message?.content || "";
    const jsonText = normalizeJson(content);
    try {
      return JSON.parse(jsonText);
    } catch (error) {
      const repaired = sanitizeJson(jsonText);
      try {
        return JSON.parse(repaired);
      } catch (innerError) {
        console.error("DeepSeek JSON parse failed", { jsonText });
        throw new Error("Invalid DeepSeek JSON");
      }
    }
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error("DeepSeek timeout");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
};

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/audit", async (req, res) => {
  const input = String(req.body?.input || "").trim();
  console.log("Audit request received:", { length: input.length });

  if (!input) {
    res.status(400).json({ error: "Missing input" });
    return;
  }

  if (!apiKey) {
    res.status(500).json({ error: "Missing DEEPSEEK_API_KEY" });
    return;
  }

  try {
    let sourceText = input;

    if (isLikelyUrl(input)) {
      try {
        const article = await fetchArticleText(input);
        sourceText = `${article.title}\n\n${article.content}`;
      } catch (error) {
        res.status(502).json({
          error: "无法抓取网页内容",
          suggestion: "请复制文章正文并粘贴后再试",
          detail: String(error?.message || error),
        });
        return;
      }
    }

    console.log("Source text length:", sourceText.length);
    const raw = await fetchDeepSeek(sourceText);
    if (!Array.isArray(raw)) {
      throw new Error("Invalid DeepSeek response");
    }

    const segments = raw.map((item) => ({
      ...item,
      id: generateId(),
      status: "pending",
    }));

    console.log("Audit response segments:", segments.length);
    res.json({ segments });
  } catch (error) {
    console.error("AI Analysis Error:", error);
    if (String(error?.message || "").includes("DeepSeek timeout")) {
      res.status(504).json({ error: "AI 分析超时，请稍后再试或缩短内容" });
      return;
    }
    res.status(500).json({ error: "Analysis failed" });
  }
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});

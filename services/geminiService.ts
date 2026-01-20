import { ReviewSegment } from "../types";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8787";

export const analyzeArticle = async (urlOrText: string): Promise<ReviewSegment[]> => {
  try {
    const response = await fetch(`${API_BASE}/api/audit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ input: urlOrText }),
    });

    if (!response.ok) {
      const detail = await response.json().catch(() => ({}));
      throw new Error(detail?.error || "AI audit failed");
    }

    const data = await response.json();
    return Array.isArray(data?.segments) ? data.segments : [];
  } catch (error) {
    console.error("AI audit error:", error);
    return [];
  }
};

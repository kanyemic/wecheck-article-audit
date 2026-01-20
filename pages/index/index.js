// pages/index/index.js

// Replace with your actual Gemini API Key (or better, use a backend proxy)
const API_KEY = 'YOUR_API_KEY_HERE'; 

// SVG Icons converted to Base64 for self-containment
const icons = {
  menu: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48bGluZSB4MT0iNCIgeDE9IjEyIiB4Mj0iMjAiIHkyPSIxMiI+PC9saW5lPjxsaW5lIHgxPSI0IiB4MT0iNiIgeDI9IjIwIiB5Mj0iNiI+PC9saW5lPjxsaW5lIHgxPSI0IiB4MT0iMTgiIHgyPSIyMCIgeTI9IjE4Ij48L2xpbmU+PC9zdmc+',
  wand2: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwN2MxNjAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJtMTkgMiA1IDUtOSA5LTMtM20yLTJsLTUtNW0wIDBsLTUgNSAzIDMgNS01Ii8+PHBhdGggZD0ibTE1IDQgLTMgMyIvPjwvc3ZnPg==',
  wand2_white: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJtMTkgMiA1IDUtOSA5LTMtM20yLTJsLTUtNW0wIDBsLTUgNSAzIDMgNS01Ii8+PHBhdGggZD0ibTE1IDQgLTMgMyIvPjwvc3ZnPg==',
  link: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4ODgiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSWxMCAxM2E1IDUgMCAwIDAgNy41NCAuNTRsMy0zYTUgNSAwIDAgMC03LjA3LTcuMDdsLTEuNzIgMS43MSIvPjxwYXRoIGQ9Ik0xNCAxMWE1IDUgMCAwIDAtNy41NC0uNTRsLTMgM2E1IDUgMCAwIDAgNy4wNyA3LjA3bDEuNzEtMS43MSIvPjwvc3ZnPg==',
  fileCheck: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4ODgiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTUgMmgyYTUgNSAwIDAgMSA1IDV2MTAiLz48cGF0aCBkPSJNMTUgMmgtMmE1IDUgMCAwIDAtNSA1djEwIi8+PHBhdGggZD0iTTggMjB2MWg4di0xIi8+PHBhdGggZD0ibTkgMTUgMiAyIDQtNCIvPjwvc3ZnPg==',
  fileCheck_active: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwN2MxNjAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTUgMmgyYTUgNSAwIDAgMSA1IDV2MTAiLz48cGF0aCBkPSJNMTUgMmgtMmE1IDUgMCAwIDAtNSA1djEwIi8+PHBhdGggZD0iTTggMjB2MWg4di0xIi8+PHBhdGggZD0ibTkgMTUgMiAyIDQtNCIvPjwvc3ZnPg==',
  arrowLeft: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJtMTIgMTktNy03IDctNyIvPjxwYXRoIGQ9Ik0xOSAxMkg1Ii8+PC9zdmc+',
  check: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwN2MxNjAiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMjAgNiA5IDE3bC01LTUiLz48L3N2Zz4=',
  x: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4ODgiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTggNiA2IDE4Ii8+PHBhdGggZD0ibTYgNiAxMiAxMiIvPjwvc3ZnPg==',
  x_white: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTggNiA2IDE4Ii8+PHBhdGggZD0ibTYgNiAxMiAxMiIvPjwvc3ZnPg==',
  checkCheck: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJtMTggNi05LjE5IDkuMTlMNC4zNCAxMC44Ii8+PHBhdGggZD0ibTE2IDI0IDUuNjYgNC4zNCIvPjwvc3ZnPg==', // Simplified checkcheck
  bot: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwN2MxNjAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTIgOHY0bDMgM202LTMtMy0zbS02LTZMMTIgMmwtMyAzIi8+PC9zdmc+', // Simplified bot
  rotateCcw: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM5OTkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMyAxMnY2aDYiLz48cGF0aCBkPSJNM10gMTNhOSA5IDAgMSAwIDItOS4zIi8+PC9zdmc+',
  loader2: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMjEgMTJhOSA5IDAgMSAxLTYuMjE5LTguNTYiLz48L3N2Zz4=',
  history: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM5OTkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNM2wgMTJ2Nmg2Ii8+PHBhdGggZD0iTTNdIDEzYTkgOSAwIDEgMCAyLTkuMyIvPjwvc3ZnPg==',
  history_active: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwN2MxNjAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNM2wgMTJ2Nmg2Ii8+PHBhdGggZD0iTTNdIDEzYTkgOSAwIDEgMCAyLTkuMyIvPjwvc3ZnPg==',
  user: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM5OTkiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJtMTkgMjEtNy03IDctNyIvPjxwYXRoIGQ9Ik0xOSAxMkg1Ii8+PC9zdmc+', // simplified
  user_active: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwN2MxNjAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJtMTkgMjEtNy03IDctNyIvPjxwYXRoIGQ9Ik0xOSAxMkg1Ii8+PC9zdmc+', // simplified
  edit3: '',
  eye: ''
};

Page({
  data: {
    activeTab: 'audit',
    viewState: 'input', // input, loading, results
    urlInput: '',
    segments: [],
    icons: icons,
    pendingCount: 0
  },

  onLoad() {
    
  },

  // Switch Tab
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab });
  },

  // Handle Input
  handleInput(e) {
    this.setData({ urlInput: e.detail.value });
  },

  // Paste from Clipboard
  handlePaste() {
    wx.getClipboardData({
      success: (res) => {
        this.setData({ urlInput: res.data || 'https://mp.weixin.qq.com/s/sample' });
      }
    });
  },

  // Start Analysis (Simulated or Real Gemini Request)
  startAudit() {
    if (!this.data.urlInput) return;

    this.setData({ viewState: 'loading' });

    // Simulate API delay
    // Note: For real Gemini usage in Mini Program, use wx.request to a proxy server
    // or directly to Gemini REST API (if domain added to whitelist)
    
    // Using Mock for safety/demo, but here is the structure:
    setTimeout(() => {
        // Fallback or Gemini logic
        // If you had a real request:
        /*
        wx.request({
            url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
            method: 'POST',
            data: { contents: [{ parts: [{ text: "Audit this..." }] }] },
            success: (res) => { ... }
        })
        */
       
       // Using Mock data for display
       const initialSegments = MOCK_DATA.map(item => ({...item, id: Math.random().toString(36).substr(2, 9)}));
       this.setData({ 
         segments: initialSegments,
         viewState: 'results',
         pendingCount: initialSegments.length
       });

    }, 2000);
  },

  // Reset
  resetAudit() {
    this.setData({
      viewState: 'input',
      urlInput: '',
      segments: []
    });
  },

  // Update Pending Count helper
  updatePendingCount(segments) {
    const count = segments.filter(s => s.status === 'pending').length;
    this.setData({ segments, pendingCount: count });
  },

  // Actions
  handleAccept(e) {
    const id = e.currentTarget.dataset.id;
    const newSegments = this.data.segments.map(s => 
      s.id === id ? { ...s, status: 'accepted' } : s
    );
    this.updatePendingCount(newSegments);
  },

  handleReject(e) {
    const id = e.currentTarget.dataset.id;
    const newSegments = this.data.segments.map(s => 
      s.id === id ? { ...s, status: 'rejected' } : s
    );
    this.updatePendingCount(newSegments);
  },

  handleUndo(e) {
    const id = e.currentTarget.dataset.id;
    const newSegments = this.data.segments.map(s => 
      s.id === id ? { ...s, status: 'pending' } : s
    );
    this.updatePendingCount(newSegments);
  },

  handleAcceptAll() {
    const newSegments = this.data.segments.map(s => 
      s.status === 'pending' ? { ...s, status: 'accepted' } : s
    );
    this.updatePendingCount(newSegments);
  }
});

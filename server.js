import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 20, standardHeaders: true, legacyHeaders: false }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, chatConfigured: Boolean(API_KEY), model: MODEL });
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
    if (!message) return res.status(400).json({ error: "براہ کرم سوال لکھیں۔" });
    if (message.length > 12000) return res.status(413).json({ error: "پیغام بہت لمبا ہے۔" });
    if (!API_KEY) return res.status(503).json({ error: "GEMINI_API_KEY سرور میں سیٹ نہیں ہے۔" });

    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": API_KEY },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: "You are Apna AI, a helpful, honest assistant. Reply in the same language as the user. If the user writes Urdu or Roman Urdu, reply in clear, simple Urdu. Do not claim to perform actions you cannot perform." }]
          },
          contents: [{ role: "user", parts: [{ text: message }] }]
        })
      }
    );
    const data = await upstream.json();
    if (!upstream.ok) {
      console.error("Gemini API error:", data?.error?.message || upstream.status);
      return res.status(502).json({ error: "AI سروس سے جواب نہیں ملا۔ API key، ماڈل اور quota چیک کریں۔" });
    }
    const reply = data?.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("").trim();
    if (!reply) return res.status(502).json({ error: "AI نے خالی جواب دیا۔ دوبارہ کوشش کریں۔" });
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "سرور میں مسئلہ آیا۔ دوبارہ کوشش کریں۔" });
  }
});

// These routes are intentionally placeholders until a separate image/video provider is selected.
app.post("/api/image", (_req, res) => res.status(501).json({
  error: "AI image provider ابھی منسلک نہیں۔ تصویر بنانے کے لیے الگ image-generation سروس اور اس کی محفوظ API key درکار ہے۔"
}));
app.post("/api/video", (_req, res) => res.status(501).json({
  error: "AI video provider ابھی منسلک نہیں۔ ویڈیو بنانے کے لیے الگ video-generation سروس اور اس کی محفوظ API key درکار ہے۔"
}));

app.listen(PORT, () => console.log(`Apna AI running on port ${PORT}`));

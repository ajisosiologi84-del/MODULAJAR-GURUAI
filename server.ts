import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Shared Gemini client utility
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Gemini
  app.post("/api/generate", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not configured" });
      }

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      const text = response.text;
      if (!text) {
        throw new Error("No text content returned from Gemini");
      }
      
      res.json({ text });
    } catch (error: any) {
      console.error("Gemini Error:", error);
      
      // Check for specific error reasons
      const errorString = error instanceof Error ? error.message : String(error);
      const fullError = JSON.stringify(error, Object.getOwnPropertyNames(error));
      
      if (errorString.includes("API_KEY_INVALID") || errorString.includes("403") || fullError.includes("API_KEY_INVALID")) {
        return res.status(400).json({ 
          error: "API key tidak valid atau tidak diizinkan. Silakan periksa pengaturan Secrets di menu Settings AI Studio." 
        });
      }
      
      if (
        errorString.includes("429") || 
        errorString.includes("Quota exceeded") || 
        errorString.includes("RESOURCE_EXHAUSTED") ||
        fullError.includes("429") ||
        fullError.includes("Quota exceeded")
      ) {
        return res.status(429).json({
          error: "Batas permintaan gratis Gemini AI Anda telah tercapai (Quota exceeded). Silakan tunggu beberapa saat dan coba lagi nanti."
        });
      }
      
      res.status(500).json({ error: errorString });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

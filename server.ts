import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import {
  ApiConfigError,
  generateStoryBranch,
  generateStudioAlternateScene,
  type BranchRequestPayload,
  type StudioDraftPayload,
} from "./server/gemini.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, model: "gemini-4-hydrogen" });
  });

  app.post("/api/story/branch", async (req, res) => {
    try {
      const body = req.body as BranchRequestPayload;
      if (!body || typeof body.playerAction !== "string" || !body.playerAction.trim()) {
        res.status(400).json({ error: "Please enter or select an action to branch the story." });
        return;
      }
      const result = await generateStoryBranch(body);
      res.json(result);
    } catch (error) {
      handleGeminiError(error, res);
    }
  });

  app.post("/api/story/studio-draft", async (req, res) => {
    try {
      const body = req.body as StudioDraftPayload;
      if (!body || typeof body.twistPrompt !== "string" || !body.twistPrompt.trim()) {
        res.status(400).json({ error: "Please provide a twist or prompt for the alternate scene." });
        return;
      }
      const result = await generateStudioAlternateScene(body);
      res.json(result);
    } catch (error) {
      handleGeminiError(error, res);
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*path}", (_req, res) => {
      const indexFile = path.join(distDir, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build artifacts not found. Run npm run build first.");
      }
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`1% Fiction Studio server running at http://localhost:${port}`);
  });
}

function handleGeminiError(error: unknown, res: express.Response) {
  console.error("Gemini API route error:", error);

  if (error instanceof ApiConfigError) {
    res.status(error.status).json({ error: error.message });
    return;
  }

  const errObj = error as { status?: number; message?: string };
  const status = typeof errObj?.status === "number" ? errObj.status : 500;
  const rawMessage = errObj?.message || "Failed to generate interactive story response.";

  if (status === 403 || rawMessage.includes("PERMISSION_DENIED") || rawMessage.includes("API_KEY_INVALID")) {
    res.status(status).json({
      error: "The Gemini API key appears invalid or missing permissions. Please verify it in Settings > Secrets.",
    });
    return;
  }

  if (status === 429 || rawMessage.includes("RESOURCE_EXHAUSTED")) {
    res.status(429).json({
      error: "AI rate limit reached briefly. Please wait a moment and try again.",
    });
    return;
  }

  res.status(status >= 400 && status < 600 ? status : 500).json({
    error: rawMessage,
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});

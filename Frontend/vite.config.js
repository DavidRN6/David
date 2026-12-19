import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { cwd } from "node:process";
import { createChat } from "./server/chat.js";

export default defineConfig(({ mode }) => {
  const chat = createChat(loadEnv(mode, cwd(), [
    "AI_PROVIDER", "GROQ_", "OPENAI_", "XAI_", "GEMINI_", "ANTHROPIC_",
  ]));
  function mount(server) {
    server.middlewares.use("/api/chat", chat);
  }
  return {
    plugins: [
      react(),
      { name: "portfolio-chat", configureServer: mount, configurePreviewServer: mount },
    ],
  };
});

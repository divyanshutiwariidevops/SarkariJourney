import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const spaRoutes = ["english", "reasoning", "gk"];

function spaRouteCopies() {
  return {
    name: "spa-route-copies",
    apply: "build",
    closeBundle() {
      const dist = resolve(dirname(fileURLToPath(import.meta.url)), "dist");
      const html = readFileSync(resolve(dist, "index.html"));
      for (const route of spaRoutes) {
        const dir = resolve(dist, route);
        mkdirSync(dir, { recursive: true });
        writeFileSync(resolve(dir, "index.html"), html);
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), spaRouteCopies()]
});

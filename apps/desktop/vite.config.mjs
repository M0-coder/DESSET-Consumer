import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
export default defineConfig({
  root: fileURLToPath(new URL("./web/", import.meta.url)),
  base: "./",
  build: { outDir: fileURLToPath(new URL("./dist/", import.meta.url)), emptyOutDir: true, target: "chrome109", sourcemap: false, assetsInlineLimit: 0 },
  server: { host: "127.0.0.1", strictPort: true, port: 5173 },
  preview: { host: "127.0.0.1", strictPort: true, port: 4173 }
});

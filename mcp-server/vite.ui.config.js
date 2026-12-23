import { defineConfig } from "vite";
import { resolve } from "node:path";
import { viteSingleFile } from "vite-plugin-singlefile";
import { eoxMcpAppVitePlugin } from "@eox/elements-mcp-app";

export default defineConfig({
  root: resolve(import.meta.dirname, "ui"),
  plugins: [eoxMcpAppVitePlugin(), viteSingleFile()],
  build: {
    outDir: resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    target: "esnext",
    assetsInlineLimit: 100000000,
    rollupOptions: {
      input: resolve(import.meta.dirname, "ui/index.html"),
    },
  },
});

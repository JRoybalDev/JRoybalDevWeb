import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync, renameSync } from "node:fs";
import { fileURLToPath } from "node:url";

const rootDirectory = new URL("./src/frontend", import.meta.url).pathname;
const backendDirectory = new URL("./src/backend", import.meta.url).pathname;
const dbDirectory = new URL("./src/db", import.meta.url).pathname;
const sharedDirectory = new URL("./src/shared", import.meta.url).pathname;

export default defineConfig({
  plugins: [
    react(),
    // The built app is served as /app.html, not /index.html, so that "/" on Vercel falls through to the
    // Framer site (Vercel serves real files before applying rewrites). See vercel.json.
    {
      name: "serve-app-as-app-html",
      apply: "build",
      closeBundle() {
        const from = fileURLToPath(new URL("./dist/index.html", import.meta.url));
        const to = fileURLToPath(new URL("./dist/app.html", import.meta.url));
        if (existsSync(from)) renameSync(from, to);
      },
    },
  ],
  root: "src/frontend",
  server: {
    port: 5173,
  },
  resolve: {
    alias: {
      "@frontend": rootDirectory,
      "@backend": backendDirectory,
      "@db": dbDirectory,
      "@shared": sharedDirectory,
    },
  },
  build: {
    outDir: "../../dist",
    emptyOutDir: true,
    sourcemap: true,
  },
});

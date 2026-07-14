import path from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    // Proxies AI search requests to the local backend API (see `server/`)
    // so the frontend can call same-origin `/api/*` paths in dev without
    // any CORS setup. In production, deploy `server/` behind the same
    // reverse proxy/host and keep this same `/api` prefix.
    proxy: {
      "/api": {
        target: `http://localhost:${process.env.PORT ?? 8787}`,
        changeOrigin: true,
      },
    },
  },
})

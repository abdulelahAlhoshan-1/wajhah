import cors from "cors"
import express from "express"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { env } from "./config/env"
import { errorHandler, notFoundHandler } from "./middleware/error-handler"
import { searchRouter } from "./routes/search.route"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distPath = path.resolve(__dirname, "../dist")

/**
 * Builds the Express app. Kept separate from `index.ts` so the app can
 * be imported directly in tests later without binding a port.
 */
export function createApp() {
  const app = express()

  app.use(cors({ origin: env.corsOrigin }))
  app.use(express.json({ limit: "100kb" }))

  app.get("/api/health", (_req, res) => {
    res
      .status(200)
      .json({ status: "ok", hasGroqApiKey: Boolean(env.groqApiKey) })
  })

  app.use("/api/search", searchRouter)

  // Production (e.g. Render): serve the Vite build from the same process
  // so one Web Service hosts both the API and the SPA. In local `dev`
  // Vite serves the UI separately and this folder is usually absent.
  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath))

    app.use((req, res, next) => {
      if (req.method !== "GET" && req.method !== "HEAD") {
        next()
        return
      }
      if (req.path.startsWith("/api")) {
        next()
        return
      }
      res.sendFile(path.join(distPath, "index.html"), (error) => {
        if (error) next(error)
      })
    })
  }

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}

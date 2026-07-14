import { createApp } from "./app"
import { env } from "./config/env"

const app = createApp()

app.listen(env.port, () => {
  console.log(`[api] Listening on http://localhost:${env.port}`)
  if (!env.groqApiKey) {
    console.warn(
      "[api] GROQ_API_KEY is not set — AI search will fail and the frontend will fall back to local search. See .env.example."
    )
  }
})

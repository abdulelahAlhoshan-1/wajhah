import { config as loadEnvFile } from "dotenv"

/**
 * Loads `.env` first, then `.env.local` on top of it (matching the
 * README setup: copy `GROQ_API_KEY` from `.env.example` into a
 * `.env.local` you create yourself). Neither file is committed —
 * missing files are silently ignored by `dotenv`.
 */
loadEnvFile()
loadEnvFile({ path: ".env.local", override: true })

/**
 * Single place the backend reads `process.env` from. Nothing else in
 * `server/` should touch `process.env` directly — that keeps the API
 * key (and every other setting) readable from exactly one spot, and
 * makes it obvious the key is never hardcoded anywhere.
 */
export const env = {
  /** Read only from the environment — see `.env.example` at the project root. */
  groqApiKey: process.env.GROQ_API_KEY ?? "",
  groqApiUrl:
    process.env.GROQ_API_URL ??
    "https://api.groq.com/openai/v1/chat/completions",
  /** Fixed per the product spec; kept overridable for testing/staging. */
  groqModel: process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile",
  groqTimeoutMs: Number(process.env.GROQ_TIMEOUT_MS ?? 15_000),
  /**
   * How many locally pre-ranked candidates are sent to Groq per
   * request. Local retrieval always runs first (see
   * `server/lib/retrieval.ts`) so Llama only ever reasons over this
   * shortlist — never the full dataset.
   */
  candidatePoolSize: Number(process.env.SEARCH_CANDIDATE_POOL_SIZE ?? 25),
  port: Number(process.env.PORT ?? 8787),
  corsOrigin: process.env.CORS_ORIGIN ?? "*",
} as const

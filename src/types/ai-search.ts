/**
 * Shared contract for the AI-powered search endpoint (`POST /api/search`).
 * Imported by both the frontend (`src/services/ai-search.service.ts`) and
 * the backend (`server/`) so the request/response shape can never drift
 * between the two sides of the network boundary.
 */

/** Request body accepted by `POST /api/search`. */
export interface AiSearchRequest {
  query: string
}

/** A single recommendation as returned by the AI, before it's resolved to a `Place`. */
export interface AiRecommendation {
  /** Must match an `id` from the local places dataset. */
  id: string
  /** Match quality from 0-100. */
  score: number
  /** Short, human-readable reason this place was recommended. */
  explanation: string
}

/** Successful response body from `POST /api/search`. */
export interface AiSearchResponse {
  provider: "groq"
  query: string
  results: AiRecommendation[]
}

/** Stable machine-readable error codes returned by the search API. */
export type AiSearchErrorCode =
  | "EMPTY_QUERY"
  | "INVALID_REQUEST"
  | "MISSING_API_KEY"
  | "TIMEOUT"
  | "INVALID_AI_RESPONSE"
  | "NETWORK_ERROR"
  | "INTERNAL_ERROR"

/** Error response body from `POST /api/search` (and any other API route). */
export interface AiSearchErrorResponse {
  error: {
    code: AiSearchErrorCode
    message: string
  }
}

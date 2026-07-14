import type { AiSearchRequest, AiSearchResponse } from "@/types"
import { httpClient } from "./http-client"

const SEARCH_ENDPOINT = "/api/search"

/**
 * Calls the backend's AI search endpoint (`POST /api/search`), which
 * forwards the query to Groq (Llama 3.3 70B Versatile) and returns
 * structured recommendations. Throws on any failure (network error,
 * non-2xx response, timeout, etc.) — callers are expected to catch and
 * fall back to local search, per `lib/search`'s `searchPlacesWithAi`.
 */
export function fetchAiSearchResults(query: string): Promise<AiSearchResponse> {
  const body: AiSearchRequest = { query }
  return httpClient.post<AiSearchResponse>(SEARCH_ENDPOINT, body)
}

import { PLACES } from "@/data"
import { fetchAiSearchResults } from "@/services/ai-search.service"
import type { AiRecommendation, RankedPlace } from "@/types"
import { keywordSearchProvider } from "./keyword-provider"
import type { SearchProvider } from "./provider"

/**
 * Public search API. Pages/components should only ever import from
 * here (`@/lib/search`) — never reach into `keyword-provider.ts` or any
 * other future provider directly. That keeps this file as the single
 * wiring point: swapping the local keyword provider for a real ranking
 * service (e.g. Llama) later means implementing `SearchProvider` and
 * changing `activeSearchProvider` below. Nothing else in the app —
 * pages, components, types — needs to change.
 */
const activeSearchProvider: SearchProvider = keywordSearchProvider

/** Ranks the full local catalog against a free-text query, purely locally. */
export function searchPlaces(query: string): RankedPlace[] {
  return activeSearchProvider.search(query, PLACES)
}

/** Resolves AI recommendations (id/score/explanation) back onto full local `Place` records. */
function resolveAiRecommendations(
  recommendations: AiRecommendation[]
): RankedPlace[] {
  const placesById = new Map(PLACES.map((place) => [place.id, place]))
  const resolved: RankedPlace[] = []

  for (const recommendation of recommendations) {
    const place = placesById.get(recommendation.id)
    if (!place) continue // safety net: never surface an id outside the local dataset

    resolved.push({
      ...place,
      matchScore: recommendation.score,
      aiExplanation: recommendation.explanation,
    })
  }

  return resolved.sort((a, b) => b.matchScore - a.matchScore)
}

/**
 * The search entry point the results page uses: sends the query to the
 * backend, which asks Groq (Llama 3.3 70B Versatile) to rank the local
 * catalog. If that request fails for *any* reason — missing API key,
 * timeout, network error, an invalid/empty AI response — this
 * transparently falls back to the deterministic local
 * `activeSearchProvider`, so the user always gets results and the app
 * never breaks.
 */
export async function searchPlacesWithAi(
  query: string
): Promise<RankedPlace[]> {
  if (query.trim().length === 0) {
    return searchPlaces(query)
  }

  try {
    const response = await fetchAiSearchResults(query)
    const resolved = resolveAiRecommendations(response.results)
    if (resolved.length === 0) {
      throw new Error("AI search returned no usable results.")
    }
    return resolved
  } catch {
    return searchPlaces(query)
  }
}

/** Ranks a single place by id, independent of any search query. */
export function getRankedPlaceById(id: string): RankedPlace | undefined {
  const place = PLACES.find((item) => item.id === id)
  if (!place) return undefined
  return activeSearchProvider.search("", [place])[0]
}

/** The full local catalog, each ranked independent of any query. */
export function getAllRankedPlaces(): RankedPlace[] {
  return activeSearchProvider.search("", PLACES)
}

export type { SearchProvider } from "./provider"
export type { ReservationInfo } from "./copy"
export {
  getAiSummary,
  getRecommendationReasons,
  getReservationInfo,
} from "./copy"
export { findSimilarPlaces } from "./similarity"

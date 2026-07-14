import { getExplanationForPlace } from "./copy"
import type { SearchProvider } from "./provider"
import { scorePlacesByKeywords } from "./scoring"

/**
 * Local, fully deterministic `SearchProvider`. Scores each place by how
 * many query keywords overlap with its searchable `Place` properties
 * (via the shared `scorePlacesByKeywords`) — no hardcoded per-place
 * logic, no AI, no network calls. Used both as the UI's own local
 * search and as the automatic fallback whenever the AI-backed search
 * (`searchPlacesWithAi`) fails for any reason.
 */
export const keywordSearchProvider: SearchProvider = {
  id: "local-keyword",

  search(query, places) {
    const trimmed = query.trim().toLowerCase()

    return scorePlacesByKeywords(query, places).map(
      ({ place, matchScore }) => ({
        ...place,
        matchScore,
        aiExplanation: getExplanationForPlace(place, trimmed),
      })
    )
  },
}

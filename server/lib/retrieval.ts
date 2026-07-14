import { scorePlacesByKeywords } from "../../src/lib/search/scoring"
import type { Place } from "../../src/types/place"

/**
 * Retrieval-before-reasoning: narrows the full local dataset down to a
 * shortlist before Groq is called. Prioritises all strongly relevant
 * matches (not just the top N by score) so category searches like
 * "coffee" or "burger" send every matching place to the model.
 */
export function selectCandidatePlaces(
  query: string,
  places: Place[],
  limit: number
): Place[] {
  const scored = scorePlacesByKeywords(query, places)
  if (scored.length === 0) return []

  const topScore = scored[0].matchScore
  const relevanceFloor = Math.max(84, topScore - 10)

  const selected: Place[] = []
  const seen = new Set<string>()

  for (const { place, matchScore } of scored) {
    if (matchScore < relevanceFloor) break
    if (seen.has(place.id)) continue
    seen.add(place.id)
    selected.push(place)
  }

  for (const { place } of scored) {
    if (selected.length >= limit) break
    if (seen.has(place.id)) continue
    seen.add(place.id)
    selected.push(place)
  }

  return selected
}

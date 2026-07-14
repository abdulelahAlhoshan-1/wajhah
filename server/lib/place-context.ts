import type { Place } from "../../src/types/place"

/**
 * The minimal, token-cheap projection of a `Place` sent to Groq — only
 * the fields that actually help the model choose and justify a match.
 * Everything else on `Place` (image URLs, maps queries, raw ids used
 * only for UI wiring, etc.) is deliberately left out of the prompt.
 */
export interface PlaceContext {
  id: string
  name: string
  type: string
  category: string
  cuisine: string
  district: string
  priceLevel: number
  vibes: string[]
  bestFor: string[]
  moodTags: string[]
  description: string
}

/** Projects the full local catalog down to what Groq needs to see. */
export function buildPlaceContext(places: Place[]): PlaceContext[] {
  return places.map((place) => ({
    id: place.id,
    name: place.name,
    type: place.type,
    category: place.category,
    cuisine: place.cuisine,
    district: place.district,
    priceLevel: place.priceLevel,
    vibes: place.vibes,
    bestFor: place.bestFor,
    moodTags: place.moodTags,
    description: place.description,
  }))
}

/** Builds a lookup set of valid ids so hallucinated ids can be filtered out. */
export function buildKnownIdSet(places: Place[]): Set<string> {
  return new Set(places.map((place) => place.id))
}

/**
 * A relative price tier from 1 (budget) to 4 (luxury), used to render
 * the price level indicator on place cards.
 */
export type PriceLevel = 1 | 2 | 3 | 4

/** How loud a place tends to be, independent of its price or category. */
export type NoiseLevel = "quiet" | "moderate" | "lively"

/**
 * Physical setting signals for a place — whether it has indoor/outdoor
 * seating and how loud it typically is. Kept as its own shape so it can
 * be filtered on independently (e.g. "outdoor seating" or "quiet spot").
 */
export interface PlaceAtmosphere {
  indoor: boolean
  outdoor: boolean
  noiseLevel: NoiseLevel
}

/**
 * A single dining place in the local dataset. This is the one source of
 * truth every search provider (local keyword matching today, a real
 * Llama-backed ranking service later) reads from — no hardcoded
 * per-place logic should live outside this shape.
 *
 * `vibes`, `bestFor`, `moodTags` and `searchKeywords` are all free-text
 * arrays rather than a single field so the search layer has multiple,
 * independent angles to match a natural-language query against.
 */
export interface Place {
  id: string
  name: string
  /** Broad kind of place, e.g. "restaurant", "cafe", "dessert". */
  type: string
  /** Display category shown in the UI, e.g. "Rooftop • European". */
  category: string
  cuisine: string
  district: string
  priceLevel: PriceLevel
  reservationRequired: boolean
  /** Whether this place is presented as a lesser-known, local favorite. */
  hiddenGem: boolean
  image: string
  /** Query string used to deep-link to this place on Google Maps. */
  mapsQuery: string
  description: string

  /** Descriptive tags for mood/atmosphere, e.g. "Romantic", "Cozy". */
  vibes: string[]
  /** Occasions or use cases this place suits, e.g. "Date night". */
  bestFor: string[]
  /** Short mood descriptors used for mood-based matching/filtering. */
  moodTags: string[]
  /** Extra free-text terms to widen what a search query can match on. */
  searchKeywords: string[]

  atmosphere: PlaceAtmosphere
}

/**
 * A place enriched with a query-specific match score and explanation.
 * This is what search providers return, and what the UI actually
 * renders — the shape stays identical whether it came from the local
 * keyword provider or a future real ranking service.
 */
export interface RankedPlace extends Place {
  matchScore: number
  aiExplanation: string
}

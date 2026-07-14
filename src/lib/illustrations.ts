/**
 * Maps a place's category/cuisine/type text to one shared illustration
 * key. This is the single source of truth for "which illustration
 * represents this place" — every place with the same underlying food
 * category always resolves to the same key, and therefore always
 * renders the same illustration (see `PlaceIllustration`).
 *
 * Kept independent from the dataset and the search engine: it only
 * reads the free-text fields already on `Place`, so neither
 * `src/data/places.ts` nor `src/lib/search` need to change as the
 * catalog grows.
 */
export type IllustrationKey =
  | "burger"
  | "pizza"
  | "sandwich"
  | "shawarma"
  | "mexican"
  | "steak"
  | "japanese"
  | "saudi"
  | "rice"
  | "healthy"
  | "breakfast"
  | "chocolate"
  | "gelato"
  | "dessert"
  | "coffee"
  | "fineDining"

interface IllustrationRule {
  key: IllustrationKey
  match: RegExp
}

/**
 * Ordered most → least specific. The first matching rule wins, so a
 * category like "Fine Dining • Japanese" resolves to "japanese" (a
 * more specific rule) rather than the generic "fineDining" fallback.
 */
const ILLUSTRATION_RULES: IllustrationRule[] = [
  { key: "burger", match: /burger|chicken|nashville/i },
  { key: "pizza", match: /pizza/i },
  { key: "sandwich", match: /sandwich|focaccia/i },
  { key: "shawarma", match: /shawarma|middle eastern/i },
  { key: "mexican", match: /mexican|taco|burrito/i },
  { key: "steak", match: /steak/i },
  { key: "japanese", match: /japanese|sushi/i },
  { key: "saudi", match: /\bsaudi\b/i },
  { key: "rice", match: /\brice\b|uzbek|plov/i },
  { key: "healthy", match: /healthy/i },
  { key: "breakfast", match: /breakfast|brunch|bakery|pastr/i },
  { key: "chocolate", match: /chocolate|cacao|cocoa/i },
  { key: "gelato", match: /gelato|ice cream|frozen yogurt/i },
  { key: "dessert", match: /dessert|\bcake\b/i },
  { key: "coffee", match: /coffee|café|cafe/i },
]

export interface IllustrationInput {
  category?: string
  cuisine?: string
  type?: string
}

/** Falls back to "fineDining" — a neutral, elegant default for any
 * category that doesn't match a more specific food type. */
export function resolveIllustrationKey({
  category = "",
  cuisine = "",
  type = "",
}: IllustrationInput): IllustrationKey {
  const haystack = `${category} ${cuisine} ${type}`.toLowerCase()

  for (const rule of ILLUSTRATION_RULES) {
    if (rule.match.test(haystack)) return rule.key
  }

  return "fineDining"
}

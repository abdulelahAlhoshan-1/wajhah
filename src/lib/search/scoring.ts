import type { Place } from "@/types"
import { clampScore, hashString } from "./utils"

/** Intrinsic starting point for every place before any query overlap. */
const BASE_SCORE = 78

/** Maps user intents to place attributes for stronger category matching. */
const INTENT_RULES: Array<{
  triggers: string[]
  matches: (place: Place) => boolean
  boost: number
  penalty?: (place: Place) => boolean
}> = [
  {
    triggers: ["coffee", "cafe", "café", "espresso", "latte", "cappuccino"],
    matches: (p) =>
      p.type === "cafe" ||
      p.category.toLowerCase().includes("café") ||
      p.category.toLowerCase().includes("cafe"),
    boost: 22,
    penalty: (p) => p.type === "restaurant" && !p.searchKeywords.some((k) => k.includes("coffee")),
  },
  {
    triggers: ["burger", "burgers", "smash burger", "smash"],
    matches: (p) => p.category.toLowerCase().includes("burger"),
    boost: 24,
    penalty: (p) => !p.category.toLowerCase().includes("burger") && !p.searchKeywords.some((k) => k.includes("burger")),
  },
  {
    triggers: ["pizza", "pizzeria"],
    matches: (p) =>
      p.category.toLowerCase().includes("pizza") ||
      p.searchKeywords.some((k) => k.includes("pizza")),
    boost: 24,
    penalty: (p) => !p.category.toLowerCase().includes("pizza") && !p.searchKeywords.some((k) => k.includes("pizza")),
  },
  {
    triggers: ["breakfast", "brunch", "morning"],
    matches: (p) =>
      p.category.toLowerCase().includes("breakfast") ||
      p.category.toLowerCase().includes("brunch") ||
      p.category.toLowerCase().includes("bakery") ||
      p.bestFor.some((b) => /breakfast|brunch|morning/i.test(b)) ||
      p.searchKeywords.some((k) => /breakfast|brunch|morning|bakery/.test(k)),
    boost: 20,
  },
  {
    triggers: ["dessert", "sweet", "sweets", "ice cream", "gelato", "chocolate", "cake"],
    matches: (p) =>
      p.type === "dessert" ||
      p.category.toLowerCase().includes("dessert") ||
      p.vibes.some((v) => /dessert|chocolate|ice cream/i.test(v)),
    boost: 22,
  },
  {
    triggers: ["japanese", "sushi", "ramen"],
    matches: (p) =>
      p.cuisine.toLowerCase().includes("japanese") ||
      p.category.toLowerCase().includes("japanese"),
    boost: 24,
    penalty: (p) => !p.cuisine.toLowerCase().includes("japanese") && !p.category.toLowerCase().includes("japanese"),
  },
  {
    triggers: ["healthy", "nutrition", "fitness", "salad"],
    matches: (p) =>
      p.cuisine.toLowerCase().includes("healthy") ||
      p.category.toLowerCase().includes("healthy") ||
      p.vibes.some((v) => v.toLowerCase().includes("healthy")),
    boost: 22,
  },
  {
    triggers: ["fine dining", "luxury", "upscale", "elegant", "premium dining"],
    matches: (p) =>
      p.category.toLowerCase().includes("fine dining") ||
      (p.priceLevel >= 4 && p.vibes.some((v) => /luxury|elegant|premium/i.test(v))),
    boost: 20,
  },
  {
    triggers: ["hidden gem", "hidden", "undiscovered", "local favorite"],
    matches: (p) => p.hiddenGem || p.vibes.some((v) => v.toLowerCase().includes("hidden gem")),
    boost: 18,
  },
  {
    triggers: ["date night", "romantic", "date"],
    matches: (p) =>
      p.vibes.some((v) => /romantic|date/i.test(v)) ||
      p.bestFor.some((b) => /date|anniversary|romantic/i.test(b)),
    boost: 16,
  },
  {
    triggers: ["family", "family friendly", "kids"],
    matches: (p) =>
      p.bestFor.some((b) => /family|kids/i.test(b)) ||
      p.moodTags.some((m) => /family/i.test(m)),
    boost: 14,
  },
  {
    triggers: ["shawarma", "middle eastern", "arabic"],
    matches: (p) =>
      p.cuisine.toLowerCase().includes("middle eastern") ||
      p.cuisine.toLowerCase().includes("saudi") ||
      p.searchKeywords.some((k) => /shawarma|saudi|middle eastern/.test(k)),
    boost: 18,
  },
  {
    triggers: ["rooftop", "skyline", "view"],
    matches: (p) =>
      p.vibes.some((v) => /rooftop|skyline|view/i.test(v)) ||
      p.category.toLowerCase().includes("rooftop"),
    boost: 18,
  },
  {
    triggers: ["late night", "late-night"],
    matches: (p) =>
      p.vibes.some((v) => /late night/i.test(v)) ||
      p.searchKeywords.some((k) => k.includes("late night")),
    boost: 16,
  },
  {
    triggers: ["cozy", "quiet", "study"],
    matches: (p) =>
      p.vibes.some((v) => /cozy|quiet|study/i.test(v)) ||
      p.moodTags.some((m) => /cozy|quiet|calm/i.test(m)),
    boost: 12,
  },
]

function buildHaystack(place: Place): string {
  return [
    place.name,
    place.type,
    place.category,
    place.cuisine,
    place.district,
    place.description,
    ...place.vibes,
    ...place.bestFor,
    ...place.moodTags,
    ...place.searchKeywords,
  ]
    .join(" ")
    .toLowerCase()
}

function extractKeywords(query: string): string[] {
  const normalized = query.trim().toLowerCase()
  const words = normalized.split(/\s+/).filter((word) => word.length > 1)
  const phrases = INTENT_RULES.flatMap((rule) =>
    rule.triggers.filter((trigger) => normalized.includes(trigger))
  )
  return [...new Set([...words, ...phrases])]
}

function computeIntentAdjustment(query: string, place: Place): number {
  const normalized = query.trim().toLowerCase()
  if (normalized.length === 0) return 0

  let boost = 0
  let penalty = 0

  for (const rule of INTENT_RULES) {
    const triggered = rule.triggers.some((trigger) => normalized.includes(trigger))
    if (!triggered) continue

    if (rule.matches(place)) {
      boost = Math.max(boost, rule.boost)
    } else if (rule.penalty?.(place)) {
      penalty = Math.max(penalty, 14)
    }
  }

  return boost - penalty
}

export interface ScoredPlace {
  place: Place
  matchScore: number
}

/**
 * Pure, framework-free keyword scoring over the local `Place` catalog.
 * Uses intent-aware boosts so category searches (coffee, burger, pizza,
 * etc.) strongly prefer matching places and deprioritize cross-category
 * noise when better matches exist.
 */
export function scorePlacesByKeywords(
  query: string,
  places: Place[]
): ScoredPlace[] {
  const trimmed = query.trim().toLowerCase()
  const keywords = extractKeywords(query)

  const scored = places.map((place) => {
    const haystack = buildHaystack(place)
    const overlap = keywords.filter((keyword) => haystack.includes(keyword)).length

    const seed = hashString(place.id + trimmed)
    const jitter = (seed % 5) - 2

    const intentAdjustment = computeIntentAdjustment(query, place)

    const matchScore = clampScore(
      trimmed.length === 0
        ? BASE_SCORE + jitter
        : BASE_SCORE + overlap * 6 + intentAdjustment + jitter
    )

    return { place, matchScore }
  })

  return scored.sort((a, b) => b.matchScore - a.matchScore)
}

/** Returns places scoring at or above the relevance threshold for a query. */
export function filterRelevantPlaces(
  query: string,
  places: Place[],
  minScore = 84
): ScoredPlace[] {
  if (query.trim().length === 0) {
    return scorePlacesByKeywords(query, places)
  }
  return scorePlacesByKeywords(query, places).filter(
    ({ matchScore }) => matchScore >= minScore
  )
}

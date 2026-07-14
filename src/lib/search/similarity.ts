import type { Place, RankedPlace } from "@/types"
import { categoryFamily } from "./utils"

const MIN_SIMILAR_RESULTS = 3

function normalize(value: string): string {
  return value.toLowerCase().trim()
}

function haystack(place: Place): string {
  return [
    place.type,
    place.category,
    place.cuisine,
    ...place.bestFor,
    ...place.vibes,
    ...place.moodTags,
    ...place.searchKeywords,
  ]
    .join(" ")
    .toLowerCase()
}

/**
 * Primary dining experience / meal type. Used to keep Similar Places
 * within the same experience family (breakfast≠saudi dinner, coffee≠burger).
 */
export function experienceType(place: Place): string {
  const category = place.category.toLowerCase()
  const cuisine = place.cuisine.toLowerCase()
  const text = haystack(place)

  if (category.includes("burger") || /\bburger\b/.test(text)) {
    return "burger"
  }
  if (category.includes("pizza") || /\bpizza\b|\bpizzeria\b/.test(text)) {
    return "pizza"
  }
  if (
    place.type === "dessert" ||
    category.includes("dessert") ||
    /\bice cream\b|\bgelato\b|\bfrozen yogurt\b/.test(text)
  ) {
    return "dessert"
  }
  if (cuisine.includes("japanese") || category.includes("japanese")) {
    return "japanese"
  }
  if (category.includes("fine dining")) {
    return "fine-dining"
  }
  if (/\bhealthy\b/.test(cuisine) || category.includes("healthy")) {
    return "healthy"
  }
  if (cuisine.includes("saudi") || category.includes("saudi")) {
    return "saudi"
  }
  if (cuisine.includes("mexican") || category.includes("mexican")) {
    return "mexican"
  }
  if (category.includes("rooftop") || /\brooftop\b/.test(text)) {
    return "rooftop"
  }
  if (/\bshawarma\b/.test(text) || cuisine.includes("middle eastern")) {
    return "middle-eastern"
  }

  // Breakfast / bakery / brunch — before coffee so bakeries stay in breakfast
  const isBreakfast =
    place.type === "bakery" ||
    category.includes("breakfast") ||
    category.includes("brunch") ||
    category.includes("bakery") ||
    place.bestFor.some((b) => /breakfast|brunch|morning/i.test(b)) ||
    place.searchKeywords.some((k) => /breakfast|brunch/.test(k))

  if (isBreakfast) {
    return "breakfast"
  }

  if (
    place.type === "cafe" ||
    category.includes("café") ||
    category.includes("cafe") ||
    /\bcoffee\b|\bespresso\b|specialty coffee/.test(text)
  ) {
    return "coffee"
  }

  return categoryFamily(place.category) || place.type
}

function sharedCount(a: string[], b: string[]): number {
  const setB = new Set(b.map(normalize))
  return a.filter((item) => setB.has(normalize(item))).length
}

function cuisineOverlap(a: string, b: string): number {
  const na = normalize(a)
  const nb = normalize(b)
  if (na === nb) return 20
  if (na.includes(nb) || nb.includes(na)) return 14

  const tokensA = na.split(/[•&,]+/).map((t) => t.trim()).filter(Boolean)
  const tokensB = nb.split(/[•&,]+/).map((t) => t.trim()).filter(Boolean)
  const overlap = tokensA.filter((t) =>
    tokensB.some((u) => u.includes(t) || t.includes(u))
  )
  return overlap.length > 0 ? 8 : 0
}

/**
 * Weighted similarity with experience/meal type as the dominant signal.
 * Unrelated dining experiences score near zero when same-experience
 * alternatives exist.
 */
function computeSimilarityScore(source: Place, candidate: Place): number {
  let score = 0

  const sourceExperience = experienceType(source)
  const candidateExperience = experienceType(candidate)

  // 1. Same experience / meal type (dominant)
  if (sourceExperience === candidateExperience) {
    score += 100
  } else if (
    // Japanese fine dining can relate to other Japanese or other fine dining
    (sourceExperience === "japanese" && candidateExperience === "fine-dining") ||
    (sourceExperience === "fine-dining" && candidateExperience === "japanese")
  ) {
    score += 40
  } else {
    return 0 // never recommend a completely different dining experience
  }

  // 2. Same category family
  if (categoryFamily(candidate.category) === categoryFamily(source.category)) {
    score += 30
  } else if (
    normalize(candidate.category).includes(categoryFamily(source.category)) ||
    normalize(source.category).includes(categoryFamily(candidate.category))
  ) {
    score += 12
  }

  // 3. Same cuisine
  score += cuisineOverlap(source.cuisine, candidate.cuisine)

  // 4. Shared bestFor
  score += sharedCount(candidate.bestFor, source.bestFor) * 8

  // 5. Shared vibes
  score += sharedCount(candidate.vibes, source.vibes) * 5

  // 6. Shared moodTags
  score += sharedCount(candidate.moodTags, source.moodTags) * 4

  // 7. Similar price level
  const priceDiff = Math.abs(candidate.priceLevel - source.priceLevel)
  if (priceDiff === 0) score += 10
  else if (priceDiff === 1) score += 5
  else if (priceDiff === 2) score += 2

  // 8. Same district (small bonus)
  if (
    source.district &&
    candidate.district &&
    normalize(source.district) === normalize(candidate.district)
  ) {
    score += 4
  }

  return score
}

function rankBySimilarity(
  place: Place,
  pool: RankedPlace[],
  minScore: number
): RankedPlace[] {
  return pool
    .filter((candidate) => candidate.id !== place.id)
    .map((candidate) => ({
      candidate,
      score: computeSimilarityScore(place, candidate),
    }))
    .filter(({ score }) => score >= minScore)
    .sort((a, b) => b.score - a.score)
    .map(({ candidate }) => candidate)
}

/**
 * Finds places similar to a given place. Same meal/experience type is
 * required before secondary signals (category, cuisine, tags, price).
 * Returns at least {@link MIN_SIMILAR_RESULTS} when the pool allows.
 */
export function findSimilarPlaces(
  place: Place,
  pool: RankedPlace[]
): RankedPlace[] {
  // Prefer same-experience matches; only soften if fewer than 3 exist.
  for (const minScore of [100, 50, 25, 1]) {
    const results = rankBySimilarity(place, pool, minScore)
    if (results.length >= MIN_SIMILAR_RESULTS) return results
    if (results.length > 0 && minScore <= 25) return results
  }

  return rankBySimilarity(place, pool, 1)
}

export { MIN_SIMILAR_RESULTS }

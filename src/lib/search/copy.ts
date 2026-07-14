import { PRICE_LABELS } from "@/components/restaurant/price-level-indicator"
import { DEFAULT_CITY } from "@/lib/constants"
import type { Place, PriceLevel } from "@/types"
import { capitalize, categoryFamily, hashString, withArticle } from "./utils"

/**
 * Deterministic mock "AI copy" generators. These produce presentable,
 * per-place explanations/summaries purely from a place's own attributes
 * (no query, no AI, no network) — the same static copy is reused by
 * whichever search provider is active, so it doesn't need to change
 * when a real ranking service is plugged in.
 */

const EXPLANATION_TEMPLATES = [
  "Recommended because it matches your mood, budget and preferred atmosphere.",
  "A strong fit for the vibe, budget and atmosphere you described.",
  "Selected for its atmosphere, price range and how well it fits your mood.",
  "This lines up with what you're after — the mood, the budget and the setting.",
] as const

/** Short, card-level explanation for why a place was matched/shown. */
export function getExplanationForPlace(place: Place, seedSuffix = ""): string {
  const seed = hashString(place.id + seedSuffix)
  return EXPLANATION_TEMPLATES[seed % EXPLANATION_TEMPLATES.length]
}

/** Loose "mood" descriptor per price tier, used in generated AI copy. */
const PRICE_MOOD_LABEL: Record<PriceLevel, string> = {
  1: "budget-friendly",
  2: "everyday",
  3: "premium",
  4: "luxury",
}

/**
 * Builds the single-paragraph "AI Summary" shown on a place's details
 * page — longer and more specific than the short card-level
 * `aiExplanation`, but generated the same deterministic, query-free way
 * from the place's own attributes.
 */
export function getAiSummary(place: Place): string {
  const primaryVibe = place.vibes[0]?.toLowerCase()
  const moodLabel = PRICE_MOOD_LABEL[place.priceLevel]
  const descriptor =
    primaryVibe && primaryVibe !== moodLabel
      ? `${primaryVibe}, ${moodLabel}`
      : moodLabel

  return `This place was recommended because it closely matches your preferences for ${withArticle(descriptor)} dining experience while staying within your selected budget.`
}

/**
 * Generates 3-5 elegant, human-readable reasons a place was
 * recommended, derived from its own vibes, price, and best-for tags —
 * no AI or backend involved, just presentable mock copy.
 */
export function getRecommendationReasons(place: Place): string[] {
  const [firstVibe, secondVibe, thirdVibe] = place.vibes
  const reasons: string[] = []

  if (firstVibe) {
    reasons.push(
      `Matches your preference for ${withArticle(firstVibe.toLowerCase())} atmosphere`
    )
  }

  reasons.push(
    `Priced at a ${PRICE_LABELS[place.priceLevel].toLowerCase()} level, right within your selected budget`
  )

  if (place.bestFor[0]) {
    reasons.push(`Well suited for ${place.bestFor[0].toLowerCase()}`)
  }

  if (secondVibe) {
    reasons.push(
      `Known for being ${secondVibe.toLowerCase()}, a quality you tend to favor`
    )
  }

  reasons.push(
    thirdVibe
      ? `Delivers ${withArticle(thirdVibe.toLowerCase())} experience true to its ${capitalize(categoryFamily(place.category))} roots`
      : place.district
        ? `Conveniently located in ${place.district}, close to where you usually search`
        : `A well-rated spot in ${DEFAULT_CITY} that fits what you're looking for`
  )

  return reasons.slice(0, 5)
}

/** Whether a place is presented as needing a reservation, plus its label. */
export interface ReservationInfo {
  recommended: boolean
  label: string
}

/**
 * Reads the reservation signal directly off the place's own
 * `reservationRequired` field — no heuristics needed now that it's part
 * of the data model.
 */
export function getReservationInfo(place: Place): ReservationInfo {
  return {
    recommended: place.reservationRequired,
    label: place.reservationRequired
      ? "Reservation recommended"
      : "Walk-ins welcome",
  }
}

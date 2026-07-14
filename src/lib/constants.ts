export const APP_NAME = "Wajhah"
export const APP_NAME_AR = "وجهة"
export const APP_DESCRIPTION =
  "Discover restaurants and cafés in Riyadh with natural-language AI recommendations."
export const DEFAULT_CITY = "Riyadh"

/**
 * How long the premium AI "thinking" experience plays before search
 * results are revealed. Purely presentational — no real work happens
 * during this window until AI/backend are connected.
 */
export const SEARCH_LOADING_DURATION_MS = 2000

/**
 * Status messages cycled through during the search loading experience,
 * evenly spaced across `SEARCH_LOADING_DURATION_MS`.
 */
export const SEARCH_STATUS_MESSAGES = [
  "Understanding your request...",
  "Analyzing your preferences...",
  "Searching verified places...",
  "Finding the best matches...",
] as const

/**
 * Brief, purely presentational delay before a restaurant's details
 * settle in, so the page's loading skeleton reads as intentional
 * rather than an instant, jarring swap.
 */
export const DETAILS_LOADING_DURATION_MS = 650

/**
 * Small deterministic helpers shared across the search layer. Nothing
 * here is provider-specific — both the local keyword provider and any
 * future ranking service can reuse them for stable, presentable output.
 */

/** Small deterministic string hash so generated output is stable per input. */
export function hashString(value: string): number {
  let hash = 0
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

/** Keeps a match score within a believable, non-extreme range. */
export function clampScore(score: number): number {
  return Math.max(72, Math.min(99, Math.round(score)))
}

/** The broad category family before any " • " qualifier, e.g. "Rooftop". */
export function categoryFamily(category: string): string {
  return category.split("•")[0].trim().toLowerCase()
}

/** Prefixes a word with "a"/"an" based on its leading sound. */
export function withArticle(word: string): string {
  return /^[aeiou]/i.test(word) ? `an ${word}` : `a ${word}`
}

export function capitalize(word: string): string {
  return word.length > 0 ? word[0].toUpperCase() + word.slice(1) : word
}

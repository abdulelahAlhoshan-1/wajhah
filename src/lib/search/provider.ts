import type { Place, RankedPlace } from "@/types"

/**
 * Contract for anything that can rank the local `Place` catalog against
 * a free-text query. `keywordSearchProvider` (in `keyword-provider.ts`)
 * is the only implementation today — a real ranking service (e.g. a
 * Llama-backed endpoint) can implement this same interface later and be
 * swapped in from `lib/search/index.ts`'s single `activeSearchProvider`
 * wiring point, without touching any component or page.
 */
export interface SearchProvider {
  /** Short identifier, useful for logging/debugging which provider ran. */
  readonly id: string
  search(query: string, places: Place[]): RankedPlace[]
}

import type { LucideIcon } from "lucide-react"

/**
 * A browsable dining category shown on the landing page. Clicking a
 * card runs `searchQuery` through the same search flow as the search
 * bar (UI → search request → local retrieval → AI ranking), so results
 * stay scoped to that category end to end.
 */
export interface Category {
  id: string
  title: string
  description: string
  icon: LucideIcon
  /** Free-text query sent to search when this category card is clicked. */
  searchQuery: string
}

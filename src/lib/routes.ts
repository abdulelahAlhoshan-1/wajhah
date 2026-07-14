/**
 * Centralized route paths. Import this instead of hardcoding strings
 * so navigation stays consistent as pages are added.
 */
export const ROUTES = {
  home: "/",
  search: "/search",
  /** Builds a search results URL, optionally pre-filled with a query. */
  searchResults: (query?: string) =>
    query && query.trim().length > 0
      ? `/search?q=${encodeURIComponent(query.trim())}`
      : "/search",
  /**
   * Opens the search page filtered to places similar to the given place id.
   * Used when Similar Places is clicked outside an in-page filter context
   * (e.g. from restaurant details).
   */
  similarPlaces: (placeId: string) =>
    `/search?similar=${encodeURIComponent(placeId)}`,
  restaurant: (id: string | number = ":id") => `/restaurants/${id}`,
} as const

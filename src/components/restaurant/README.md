# restaurant components

Domain components for displaying restaurants/cafés.

- `restaurant-card.tsx` — a single AI search result: image, name,
  category, match score, AI explanation, vibe tags, price level, and
  Open Maps / Similar Places actions (both placeholders for now). The
  whole card is a click/keyboard link through to that restaurant's
  details page (`/restaurants/:id`); reused as-is for the "Similar
  Places" grid on the details page.
- `restaurant-card-skeleton.tsx` — matching loading placeholder.
- `restaurant-details-skeleton.tsx` — loading placeholder for the full
  details page (hero, info card, reasons, similar places), reusing
  `restaurant-card-skeleton.tsx` for its similar-places grid.
- `price-level-indicator.tsx` — small reusable price-tier indicator;
  also exports `PRICE_LABELS`, reused by the mock ranking layer to
  describe price in generated AI copy.

The details page itself (`pages/restaurant-details.tsx`) composes
these with `lib/search` helpers (`getRankedPlaceById`,
`getRecommendationReasons`, `getReservationInfo`, etc.), which read from
the local `Place` dataset in `data/places.ts` — all local, deterministic,
and query-free (a specific place doesn't need an AI call to be shown).
The search results page (`pages/search.tsx`) is the one page that goes
through the Groq-backed `searchPlacesWithAi`, with the same local ranking
here as its automatic fallback.

More (lists, filters, menus, reviews) will be added as those features
are built.

# ai components

UI for the AI-powered natural-language search and recommendation experience.

- `search-bar.tsx` — compact natural-language search input, used on the
  search results page to run or refine a query.
- `search-loading.tsx` — premium "AI is thinking" loading experience
  (animated status messages) shown while a search resolves.

These are presentational only — they don't call the backend directly.
Result ranking is orchestrated by `lib/search`'s `searchPlacesWithAi`,
which calls the backend API (`server/`, Groq + Llama 3.3 70B Versatile)
and transparently falls back to the local keyword-matching
`SearchProvider` over the `Place` dataset in `data/places.ts` if the AI
request fails for any reason. Nothing in this folder changed to support
that — the swap happened entirely behind `lib/search`.

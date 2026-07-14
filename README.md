# Wajhah (وجهة)

An AI-powered web app that helps people discover restaurants and cafés in
Riyadh using natural-language search and AI recommendations.

Search is AI-powered end to end: the frontend sends the query to a small
backend API, which asks **Groq (Llama 3.3 70B Versatile)** to rank the local
places dataset and explain each match. If the AI request fails for any
reason (missing key, timeout, network error, invalid response, ...), the
app automatically falls back to its local keyword search — the user always
gets results.

## Tech stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) — build tool & dev server
- [Tailwind CSS v4](https://tailwindcss.com) — styling
- [shadcn/ui](https://ui.shadcn.com) (Radix primitives) — accessible UI components, RTL-ready
- [Framer Motion](https://motion.dev) — animation
- [Lucide](https://lucide.dev) — icons
- [React Router](https://reactrouter.com) — client-side routing
- [Express](https://expressjs.com) — backend API (`server/`)
- [Groq](https://groq.com) (`llama-3.3-70b-versatile`) — AI search ranking
- [Prettier](https://prettier.io) + [oxlint](https://oxc.rs) — formatting & linting

## Getting started

```bash
npm install
npm run dev:all
```

`npm run dev:all` starts both the Vite dev server (frontend) and the
Express API (backend) together. You can also run them separately:

| Command                | Description                                       |
| ---------------------- | ------------------------------------------------- |
| `npm run dev`          | Start the Vite dev server (frontend) only         |
| `npm run dev:server`   | Start the Express API (backend) only, with reload |
| `npm run dev:all`      | Start both the frontend and backend together      |
| `npm run build`        | Type-check and build the frontend for production  |
| `npm run preview`      | Preview the production frontend build locally     |
| `npm run lint`         | Lint the codebase with oxlint                     |
| `npm run format`       | Format the codebase with Prettier                 |
| `npm run format:check` | Check formatting without writing                  |

### Setting up the Groq API key

AI search calls [Groq](https://console.groq.com) using the
`llama-3.3-70b-versatile` model. The key is **never hardcoded** and is only
ever read from environment variables (`process.env.GROQ_API_KEY`) on the
backend — it's never sent to or exposed in the browser.

1. Create a `.env.local` file in the project root.
2. Copy the variable from `.env.example`:
   ```
   GROQ_API_KEY=your_groq_api_key_here
   ```
3. Paste your real Groq API key as the value (get one from the
   [Groq console](https://console.groq.com/keys)).
4. Restart the development server (`npm run dev:all`) so the backend picks
   up the new environment variable.

If `GROQ_API_KEY` is missing or invalid, or the AI request fails for any
other reason, the backend returns a clean JSON error and the frontend
automatically falls back to local search — the app never breaks and the
user always sees results.

### Testing AI search

1. Add your key to `.env.local` as above and run `npm run dev:all`.
2. Open the app, search for something descriptive (e.g. "romantic rooftop
   dinner with a view"), and check the terminal running `dev:server` — you
   should see the request hit `POST /api/search`.
3. To see the fallback in action, temporarily remove/comment out
   `GROQ_API_KEY` (or stop the backend) and search again — the same UI
   still returns results, now from the local keyword search.
4. `GET http://localhost:8787/api/health` reports whether the backend has
   a Groq API key configured (`{ "status": "ok", "hasGroqApiKey": true }`).

## Project structure

```
server/                 backend API (Express) — see "Backend architecture" below
├─ config/env.ts         reads/validates env vars (the only place `process.env` is read)
├─ controllers/          request handlers (validate → call service → respond)
├─ services/groq.service.ts  calls Groq's chat completions API
├─ lib/                  prompt building, place projection, error types
├─ middleware/           shared error handling
├─ routes/               Express routers
├─ app.ts                builds the Express app
└─ index.ts              starts the HTTP server

src/
├─ components/
│  ├─ ui/          shadcn/ui primitives (button, card, dialog, ...)
│  ├─ layout/       app shell — header, footer, main layout
│  ├─ common/       shared, reusable, non-domain components
│  ├─ restaurant/   domain components for restaurants/cafés
│  ├─ ai/           AI search & recommendation UI
│  └─ providers/    app-wide providers (theme, routing, tooltips, toasts)
├─ pages/           route-level views (Home, Search, RestaurantDetails, ...)
├─ hooks/           reusable custom React hooks
├─ lib/
│  └─ search/       search orchestration — `searchPlacesWithAi` (Groq, with
│                    local fallback) and the local keyword `SearchProvider`
├─ services/        API/service layer (HTTP client + `ai-search.service.ts`)
├─ types/           shared TypeScript types & interfaces (incl. the AI
│                    search request/response contract, shared with `server/`)
├─ data/            static dataset (`places.ts`) and fixtures
└─ assets/          images, icons, fonts
```

Path alias `@/*` maps to `src/*` (configured in `tsconfig` and
`vite.config.ts`). The Vite dev server proxies `/api/*` requests to the
backend (see `server.proxy` in `vite.config.ts`), so the frontend can
always call same-origin `/api/search` without any CORS setup in dev.

## Backend architecture

`server/` is a small, modular Express API with one job: turn a free-text
query into AI-ranked places.

```
Frontend  →  POST /api/search  →  validate request
                                 →  read local places dataset (src/data/places.ts)
                                 →  LOCAL RETRIEVAL (server/lib/retrieval.ts): rank
                                    the full dataset with the same deterministic
                                    keyword scorer the frontend's local search
                                    uses, keep only the top ~12 candidates
                                 →  project just those candidates to minimal
                                    fields (server/lib/place-context.ts)
                                 →  call Groq (llama-3.3-70b-versatile) with a
                                    strict "recommend only from this shortlist,
                                    return JSON only" prompt — Llama only
                                    reasons/ranks/explains, it never retrieves
                                    from (or even sees) the full dataset
                                 →  parse + validate the AI's JSON, dropping any
                                    id that isn't in the shortlist
                                 →  respond with { provider, query, results }
```

Retrieval and reasoning are deliberately separate steps: local keyword
scoring (`src/lib/search/scoring.ts`) is fast, free, and shared by both the
backend's retrieval step and the frontend's own local search/fallback — it
does the narrowing. Groq/Llama only ever reasons and ranks over that
already-relevant shortlist, which keeps prompts small, fast, and cheap
regardless of how large the dataset grows.

Every failure mode (missing API key, empty query, timeout, invalid AI
response, network error) is caught and turned into a clean JSON error
(`{ error: { code, message } }`) by `server/middleware/error-handler.ts` —
the process never crashes. The frontend (`lib/search`'s
`searchPlacesWithAi`) treats _any_ non-success response or thrown error as
a signal to fall back to the local `keywordSearchProvider`.

## Conventions

- UI primitives from shadcn live in `components/ui` and are managed via the
  `shadcn` CLI (`npx shadcn@latest add <component>`) — avoid hand-editing
  them where possible.
- Domain-specific components (restaurants, AI) get their own folder under
  `components/` once that functionality is built.
- Centralize route paths in `lib/routes.ts` instead of hardcoding strings.
- RTL and dark mode are already wired up via shadcn's theme + `ThemeProvider`.
- The frontend never talks to Groq directly — only the backend does, and
  only the backend ever sees `GROQ_API_KEY`.

## Deploying to Render (single Web Service)

This app is prepared to run as **one** Render Web Service: Express serves
both `/api/*` and the built Vite SPA from `dist/`.

| Field | Value |
|-------|-------|
| **Build Command** | `npm ci --include=dev && npm run build` |
| **Start Command** | `npm start` |
| **Environment** | `GROQ_API_KEY` = your Groq API key (required for AI search) |

`PORT` is set automatically by Render — do not hardcode it.
`VITE_API_BASE_URL` is not required (the frontend calls same-origin `/api`).

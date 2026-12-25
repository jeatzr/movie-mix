# AGENTS.md

## Project
Web app for a group of friends to save and share movies and TV shows.
Priority: simple and fast to use, mobile first.

Before naming variables, components or collections, read
[GLOSSARY.md](GLOSSARY.md) and use its terms.

## Current scope (v1, local prototype)
1. Google sign-in (Firebase Auth).
2. Search movies and TV shows on TMDB.
3. Add and remove titles from the personal watchlist.

Out of scope for now: groups, recommendations, ratings, notifications
and deployment. Do not implement them unless asked.

## Stack
- React + Vite, TypeScript (strict mode)
- Firebase: Auth (Google) and Firestore
- TMDB API v3

## Commands
- `npm run dev`: local server
- `npm run build`: production build
- `npm run lint`: linting
- `npx tsc -b`: type check

## Structure
```
src/
  components/   atoms/ molecules/ organisms/ templates/
  pages/
  hooks/        useAuth, useSearch, useWatchlist
  services/     firebase.ts, auth.ts, tmdb.ts, watchlist.ts
  types/        domain types (Title, TitleType, User)
```

## Atomic Design
Build the whole UI with these levels. A level only imports from levels
below it.

| Level | Rule | v1 components |
|---|---|---|
| atoms | Basic element, no business logic | Button, Input, Poster, Spinner |
| molecules | Small group of atoms | SearchBar, TitleCard, UserMenu |
| organisms | Complete UI section | Header, MainNav, SearchResults, Watchlist |
| templates | Layout only, content via props or children | MainLayout |
| pages | Use hooks and pass data down | LoginPage, SearchPage, WatchlistPage |

- `atoms` to `templates` get data and callbacks through props only.
- One folder per component: `Button/Button.tsx` and `Button/Button.css`.
- Reuse an existing component before creating a new one.

## Responsive layout
- Mobile first: base styles are for mobile, extend with `min-width` queries.
- A single `MainNav` with two items: "Buscar" and "Mi lista".
  - Below 768px: fixed bar at the bottom, icon and label.
  - From 768px: side navigation, desktop style.
- Switch layouts with CSS only; do not duplicate components.
- Title grid: more columns as the screen gets wider.

## Routing
- React Router v8 in **data mode** (approved dependency). Not declarative,
  not framework mode: this is a client-side SPA without SSR.
- Package `react-router`; do not install `react-router-dom`.
- Define routes with `createBrowserRouter` in `src/router.tsx` and render
  them with `RouterProvider` from `react-router/dom`.
- Use route objects, never `<BrowserRouter>` or `<Routes>`.
- `MainLayout` is the parent route and renders `<Outlet />` as children.
- Load data with `loader` and mutate with `action` when it fits; keep
  live Firestore subscriptions in hooks.
- Each route handles errors with `errorElement`.
- Requires Node 22.22+, React 19.2.7+ and Vite 7+.

## Conventions
- Function components and hooks.
- BEM for CSS, block name matching the component (`title-card__poster`).
- All API access (TMDB, Firebase) lives in functions in `src/services/`.
  Only `services/` uses `fetch` or imports from `firebase/*`.
- Components never call services directly: they go through `hooks/`
  or route loaders and actions.
- Service functions return app data (glossary names), not raw API
  responses, and throw on errors.
- `services/auth.ts` wraps sign-in, sign-out and session changes.
- Use English for code identifiers, documentation and glossary terms.
- UI text in Spanish. Domain names in code follow the glossary.
- Every request handles loading, error and empty states.

## TypeScript
- Components are `.tsx`, everything else `.ts`.
- No `any`; use `unknown` and narrow it.
- Domain types live in `src/types/` and follow the glossary.
- Each component declares its own props type.
- Type raw TMDB responses inside `services/` and map them to domain
  types there.

## Data (Firestore)
```
users/{uid}/watchlist/{type}_{tmdbId}
  tmdbId: number
  type: "movie" | "tv"
  date: timestamp
```
Each user can only read and write under their own `users/{uid}`.
If the model changes, update the Firestore rules too.
Fetch title details from TMDB when needed; do not persist TMDB metadata.

## TMDB
- Header `Authorization: Bearer` with `VITE_TMDB_TOKEN`.
- Use `language=es-ES`; for watch providers, region `ES`.
- In `/search/multi`, discard results of type `person`.
- Movies use `title`; TV shows use `name`.
- Do not cache TMDB data for more than 6 months.
- Credit TMDB in the app, and JustWatch if providers are shown.

## Security
- The repo is public: never put keys or tokens in the code.
- Variables go in `.env.local`; keep `.env.example` without values.
- `.gitignore` includes `.env`, `.env.*` and `!.env.example`.
- Anything prefixed `VITE_` is visible in the browser.

## Workflow
- Small changes, one feature at a time.
- Ask before adding dependencies.
- Run `lint`, the type check and `build` before calling something done.
- Add any new domain term to `GLOSSARY.md`.

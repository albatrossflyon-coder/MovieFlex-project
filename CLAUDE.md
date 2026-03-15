# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Task Management
- Always use `TaskCreate` for multi-step features.
- Before starting, check the `/obsidian` brain link (if active) for prior context.
- Use `/compact` every 10 messages to keep token usage low.
- **Autoresearch**: Before writing code for an unfamiliar API, library version, or error, invoke the `autoresearch` agent (`.claude/agents/autoresearch.md`) to look it up first.

## Development Commands

All commands run from `MovieFlex/movieflex-ui/`:

```bash
npm start                          # Dev server on localhost:3000 (hot reload)
npm run build                      # Production build to /build
npm test                           # Jest in watch mode
npm test -- --testPathPattern=Row  # Run a single test file by name
```

## Architecture

**React app** (Create React App) located at `MovieFlex/movieflex-ui/src/`.

### API Layer
- `axios.js` — Axios instance with TMDB base URL (`https://api.themoviedb.org/3`). Import this (not raw axios) in components.
- `requests.js` — TMDB endpoint strings (`fetchNowPlaying`, `fetchTrending`, `fetchTopRated`). API key reads from `process.env.REACT_APP_TMDB_API_KEY`.
- `axios_test.js` — Standalone TMDB connectivity check: call `runTest(apiKey)` to verify a key works.

### Firebase
- `firebase.js` — Uses Firebase Compat API. Exports `db` (Firestore) and `auth` (Authentication).
- Config reads from `REACT_APP_FIREBASE_*` env vars. Throws a runtime error if `REACT_APP_FIREBASE_API_KEY` is missing — **app will not start without a complete Firebase config**.

### Components
- `App.js` — Root component. Renders three `<Row>` components (Trending, Now Playing, Top Rated) using `requests.js` endpoints.
- `components/Row.js` — Fetches and displays a horizontal scrollable row of movie posters from TMDB. Props: `title` (string), `fetchUrl` (TMDB endpoint from `requests.js`).
- `components/Row.css` — Styles for Row: flexbox horizontal scroll, poster hover scale (1.08×, 450ms).

### Key Patterns
- Functional components with Hooks (`useState`, `useEffect`)
- TMDB images via `https://image.tmdb.org/t/p/original/{poster_path}`
- Response data accessed as `response.data.results`

## Environment Setup

Create `.env.local` in `MovieFlex/movieflex-ui/` with:
```
REACT_APP_TMDB_API_KEY=
REACT_APP_FIREBASE_API_KEY=
REACT_APP_FIREBASE_AUTH_DOMAIN=
REACT_APP_FIREBASE_PROJECT_ID=
REACT_APP_FIREBASE_STORAGE_BUCKET=
```

## Current State & Next Steps
- `App.test.js` tests for "learn react" text — outdated, will fail. Needs updating to match current App.
- No `Row.test.js` exists yet.
- Firebase credentials are not yet configured — app crashes on startup until `REACT_APP_FIREBASE_API_KEY` is set.
- No routing, state management, or CSS framework installed yet.

## Tech Stack
- React 19, Firebase 12 (Compat API), Axios 1.x, react-youtube 10.x

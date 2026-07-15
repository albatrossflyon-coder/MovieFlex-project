<p align="center">
  <img src="docs/banner.png" alt="MovieFlex" width="100%"/>
</p>

A Netflix-style movie browser built with React and the TMDB API — trending, now playing, and top-rated rows with horizontal scroll and poster hover effects.

## Tech Stack

React 19 (Create React App), Firebase 12 (Compat API) for auth/storage, Axios, react-youtube.

## Architecture

- `axios.js` — Axios instance pointed at the TMDB API
- `requests.js` — TMDB endpoint definitions (trending, now playing, top rated)
- `App.js` — Root component rendering three `Row` components
- `components/Row.js` — Horizontal scrollable row of movie posters, fetched from TMDB

## Setup

```bash
cd MovieFlex/movieflex-ui
npm start
```

Requires a `.env.local` with a TMDB API key and Firebase project config — see `CLAUDE.md` for the full variable list.

## Status

- [ ] Firebase credentials not yet configured — app currently crashes on startup until `REACT_APP_FIREBASE_API_KEY` is set
- [ ] `App.test.js` is outdated (still checks for CRA's default "learn react" text)
- [ ] No routing or state management installed yet

# St Mary's Urban Mobility Hub

A React web application built for CPS4006 (Web Design and Development)
that helps students and staff around St Mary's University, Twickenham
compare bus, rail, cycling and walking journeys.

## Features

- **Home** — overview of the four travel modes and the tools available.
- **Travel Modes** — descriptions, benefits and limitations of bus, rail, cycling and walking.
- **Fare Estimator** — estimated cost range for a distance + mode, with the last search remembered via `localStorage`.
- **Compare** — side-by-side comparison of two modes across cost, time and convenience, with a weighted recommendation and the option to save a journey.
- **Live Updates** — real-time line disruption status, nearby stops and nearby cycle-hire docks, fetched live from the [TfL Open Data API](https://api.tfl.gov.uk).
- **Dashboard** — saved journeys and a personal watch-list of routes/lines, both stored locally.
- **Sustainability** — carbon footprint comparison across modes for a given distance, plus a weekly cycling goal tracker.

## Tech stack

- React 19 + React Router
- Vite
- Plain CSS with a small design-token system (`src/index.css`)
- TfL Unified API (no API key required at the request volumes used here)

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to /dist
npm run preview   # preview the production build
```

## Project structure

```
src/
  components/   Navbar, Footer, RouteLine (signature divider), ModeIcon
  data/         Static travel mode reference data
  pages/        One file + one CSS file per route
  utils/        Fare/comparison/carbon calculations, localStorage helpers, TfL API client
```

## Notes

- The fare estimator and carbon figures are illustrative estimates for
  coursework purposes, not live pricing data.
- The live updates page depends on `api.tfl.gov.uk` being reachable from
  the browser; if the network blocks it, the page shows a friendly error
  state rather than crashing.

# Dashboard Enterprise: Analytics en Tiempo Real

A production-quality SaaS analytics dashboard built with React 18, TypeScript, and Vite.

## Features

- **5 interactive pages:** Overview, Revenue, Users, Geography, Forecast
- **Real-time simulation:** data updates every 2 seconds via an in-memory simulator
- **24 months of historical data** generated client-side with Faker.js — no backend or API calls required
- **3 company presets:** Startup ($15k MRR) · Scaleup ($120k MRR) · Enterprise ($800k MRR)
- **Period comparison:** every KPI shows % change vs. the equivalent prior period
- **Interactive geo map:** React-Leaflet choropleth with country drill-down to cities
- **90-day forecast:** linear regression with ±1σ confidence band
- **Export:** Excel (.xlsx) via SheetJS · PDF via jsPDF + html2canvas
- **Dark / Light theme:** persisted in localStorage
- **Responsive:** mobile-first, bottom nav on < 768px

## Tech Stack

| Layer | Library |
|-------|---------|
| Build | Vite + React 18 + TypeScript (strict) |
| UI | shadcn/ui + Tailwind CSS |
| Charts | Recharts |
| State | Zustand |
| Mock data | Faker.js |
| Map | React-Leaflet + OpenStreetMap |
| Animations | Framer Motion |
| Export | SheetJS + jsPDF |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Data

All data is generated locally. No environment variables or API keys required.
The dataset covers **24 months of history** with realistic SaaS growth curves.
Switch between company presets in the top bar to see different scales.

## Build

```bash
npm run build   # production build
npm run preview # preview production build locally
```

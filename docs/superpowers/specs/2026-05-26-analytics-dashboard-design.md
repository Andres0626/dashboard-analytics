# Dashboard Enterprise: Analytics en Tiempo Real — Design Spec

**Date:** 2026-05-26  
**Status:** Approved  
**Project:** Portfolio Project #3 — Interactive Analytics Dashboard

---

## Context

This is a portfolio project designed to demonstrate advanced frontend skills: interactive data visualization, real-time updates, responsive design, and clean feature-sliced architecture. The dashboard simulates a SaaS analytics platform with 24 months of realistic historical data generated client-side — no backend required, enabling zero-config deployment to Vercel.

The primary audience is technical recruiters and engineering teams evaluating frontend + architecture competency.

---

## Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Build | Vite 5 + React 18 + TypeScript (strict) | Fast HMR, SPA, no SSR needed |
| UI | shadcn/ui + Tailwind CSS | Accessible components, themeable with CSS vars |
| Charts | Recharts | React-native, TypeScript-first, animatable |
| State | Zustand (one store per feature) | Lightweight, no Redux boilerplate |
| Mock data | Faker.js + custom generators | Realistic data with temporal coherence |
| Map | React-Leaflet + OpenStreetMap | Open source, no API key required |
| Forecast | Custom linear regression (~20 lines TS) | Zero dependencies |
| Export | SheetJS (xlsx) + jsPDF + html2canvas | Browser-side Excel and PDF |
| Routing | React Router v6 | One route per sidebar page |
| Dates | date-fns | Lightweight, tree-shakeable |
| Animations | Framer Motion | Entry animations and chart transitions |
| Deploy | Vercel | Auto-deploy from `main` branch |

---

## Architecture

Feature-sliced architecture. Each page maps 1:1 to a feature folder that owns its components, hooks, and Zustand store. Features communicate only through a shared `globalFilters.store.ts`.

```
src/
  features/
    overview/
      components/    KPICard.tsx, ActivityFeed.tsx, SummaryChart.tsx
      hooks/         useOverviewData.ts
      store.ts
    revenue/
      components/    MRRChart.tsx, ChurnChart.tsx, ARPUCard.tsx, RevenueDonut.tsx
      hooks/         useRevenueData.ts, usePeriodComparison.ts
      store.ts
    users/
      components/    DAUChart.tsx, CohortHeatmap.tsx, FunnelChart.tsx
      hooks/         useUsersData.ts
      store.ts
    geography/
      components/    WorldMap.tsx, CountryTable.tsx, RegionFilter.tsx
      hooks/         useGeoData.ts
      store.ts
    forecast/
      components/    ForecastChart.tsx, ConfidenceBand.tsx, InsightCard.tsx
      hooks/         useForecast.ts
      store.ts
  components/
    ui/              shadcn/ui primitives
    layout/          Sidebar.tsx, TopBar.tsx, PageWrapper.tsx
    shared/          DateRangePicker.tsx, ExportButton.tsx, ThemeToggle.tsx
  data/
    generators/      revenue.ts, users.ts, geography.ts, events.ts
    seeds/           companies.ts  (startup | scaleup | enterprise presets)
    simulator.ts     setInterval engine → Zustand stores
  stores/
    globalFilters.store.ts   date range, region, company preset
  router/
    routes.tsx
```

---

## Pages

### 1. Overview
- 4 global KPI cards: MRR, Active Users, Churn Rate, NPS
- Each KPI shows current value + % change vs previous period (green/red)
- Summary area chart (revenue trend, last 30 days)
- Activity feed (last 10 real-time events)

### 2. Revenue
- KPIs: MRR, ARR, ARPU, Churn Rate
- Line chart: MRR over 24 months with period comparison overlay
- Bar chart: Monthly new vs churned revenue
- Donut chart: Revenue by plan tier (Starter / Pro / Enterprise)
- Period comparison: current range vs same-length prior period

### 3. Users
- KPIs: DAU, MAU, DAU/MAU ratio, Retention rate
- Line chart: DAU/MAU over time
- Cohort heatmap: monthly retention grid (month 0–12 per cohort)
- Funnel chart: Signup → Activation → Retention → Expansion

### 4. Geography
- Full-page React-Leaflet choropleth map colored by user density
- Click on country → drill-down panel with top cities table
- Toggle between Users view and Revenue view
- CountryTable below map: sortable, top 20 countries

### 5. Forecast
- Line chart: 90 days actual (solid) + 90 days projected (dashed)
- Confidence band (±1σ shaded area) around projection
- Insight cards: projected MRR at 30/60/90 days
- Algorithm: linear regression on last 90 days of daily revenue data, implemented in `useForecast.ts`

---

## Data Layer

All data is generated client-side. No network requests.

**Generators** (`src/data/generators/`): Each generator produces a typed array covering **24 months of history**. Data follows realistic SaaS growth curves — not random noise — using seeded Faker.js instances for reproducibility.

**Seeds** (`src/data/seeds/companies.ts`): Three preset company profiles that differ in scale and growth rate:
- `startup` — early stage, high volatility, ~$15k MRR
- `scaleup` — growth stage, steady curve, ~$120k MRR  
- `enterprise` — mature, low volatility, ~$800k MRR

**Simulator** (`src/data/simulator.ts`): `setInterval` at 2s intervals. Appends a new data point to each active store, simulating live updates. Exposes `start()`, `pause()`, and `setSpeed(ms)`. TopBar shows a pulsing "LIVE" badge when active.

> **README note:** The dashboard ships with 24 months of simulated historical data. All data is generated locally — no external API calls are made.

---

## Visual Design

**Color palette:** Cyan / Deep Blue  
- Background: `#0c1a2e` (dark) / `slate-50` (light)
- Surface: `#0f2744` (dark) / `white` (light)
- Accent: `#06b6d4` (cyan-500)
- Positive: `#3b82f6` (blue-500)
- Alert: `#f59e0b` (amber-500)
- Danger: `#ef4444` (red-500)

**Layout:**
- Sidebar: 48px wide, icon-only, collapses to bottom nav on mobile
- TopBar: date range picker, company preset selector, LIVE badge, theme toggle, export button
- Content: KPI row (4 cards) + 2×2 chart grid

**Responsive breakpoints:**
- `< 768px` — bottom nav, single column, charts stacked
- `768px–1024px` — icon sidebar, 2×1 grid
- `> 1024px` — full layout, 2×2 grid

**Themes:** Dark by default. `ThemeToggle` flips `dark` class on `<html>`. All colors via Tailwind CSS variables — no hardcoded values in components.

---

## Key Differentials

| Feature | Implementation |
|---------|---------------|
| Real-time updates | `simulator.ts` → Zustand → React re-render, 2s interval |
| Period comparison | `usePeriodComparison.ts` compares selected range vs same-length prior period |
| Forecast | Linear regression in `useForecast.ts`, confidence band at ±1σ |
| Geo map | React-Leaflet choropleth, click drill-down to city table |
| Excel export | SheetJS: filtered data from active store → `.xlsx` |
| PDF export | jsPDF + html2canvas: captures current chart view → `.pdf` |
| Drill-down | Geography: country → cities. Revenue: plan tier → customer list |
| Animations | Framer Motion on page transitions and KPI card entry |

---

## Export

`ExportButton` lives in the shared `TopBar`. On click, a dropdown offers:
- **Export Excel** — SheetJS serializes the currently filtered dataset from the active feature's store
- **Export PDF** — html2canvas captures the chart container, jsPDF wraps it with title and date range

Both respect the active date range and region filters.

---

## What's Not In Scope

- Authentication / user accounts
- Real backend or database
- Unit/integration tests (portfolio project; TypeScript strict mode serves as primary safety net)
- i18n / multi-language
- Shareable report links (URL-encoded state) — deferred to v2

---

## Verification Plan

1. `npm run dev` — all 5 pages load without errors
2. Date range picker filters all charts simultaneously
3. "LIVE" badge pulses; new data points appear on charts every ~2s
4. Dark/light toggle works across all pages
5. Export Excel downloads a valid `.xlsx` file with correct data
6. Export PDF downloads a `.pdf` with the current chart view
7. Geography map renders, country click shows city drill-down
8. Forecast page shows solid + dashed line with confidence band
9. Mobile view (375px): bottom nav works, all charts readable
10. `npm run build` completes without TypeScript or lint errors
11. Vercel deploy preview loads and functions correctly

# Analytics Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-quality SaaS analytics dashboard SPA with 5 feature pages, real-time mock data, interactive charts, geo map, forecast, and Excel/PDF export.

**Architecture:** Feature-sliced — each of the 5 pages owns its components, hooks, and Zustand store. A shared `globalFilters.store.ts` coordinates date range and company preset across all features. All data is generated client-side with Faker.js (24 months of history); a `simulator.ts` engine pushes live updates via `setInterval`.

**Tech Stack:** Vite 5 · React 18 · TypeScript (strict) · Tailwind CSS · shadcn/ui · Recharts · Zustand · Faker.js · React-Leaflet · date-fns · Framer Motion · SheetJS · jsPDF · html2canvas · React Router v6

---

## File Map

```
src/
  router/
    routes.tsx
  components/
    layout/
      AppShell.tsx          outer wrapper: sidebar + topbar + outlet
      Sidebar.tsx           icon-only nav, collapses to bottom on mobile
      TopBar.tsx            date picker, preset selector, LIVE badge, export, theme
    shared/
      DateRangePicker.tsx   wraps shadcn Popover + Calendar
      CompanyPreset.tsx     startup | scaleup | enterprise selector
      ExportButton.tsx      dropdown: Excel / PDF
      ThemeToggle.tsx       dark/light toggle
      KPICard.tsx           reusable KPI card with % change badge
    ui/                     shadcn/ui primitives (auto-generated)
  stores/
    globalFilters.store.ts  date range, company preset, region filter
  data/
    types.ts                shared TypeScript types for all data shapes
    generators/
      revenue.ts            MRR/ARR/churn/ARPU time series (24 months)
      users.ts              DAU/MAU/cohort/funnel data (24 months)
      geography.ts          country distribution with lat/lng
      events.ts             activity event stream
    seeds/
      companies.ts          startup | scaleup | enterprise profile configs
    simulator.ts            setInterval engine that appends live data points
  features/
    overview/
      OverviewPage.tsx
      components/
        SummaryChart.tsx    Recharts AreaChart (30-day revenue trend)
        ActivityFeed.tsx    live event list
      hooks/
        useOverviewData.ts
      store.ts
    revenue/
      RevenuePage.tsx
      components/
        MRRChart.tsx        Recharts LineChart with period comparison overlay
        ChurnChart.tsx      Recharts LineChart
        ARPUCard.tsx        KPI card variant
        RevenueDonut.tsx    Recharts PieChart
      hooks/
        useRevenueData.ts
        usePeriodComparison.ts
      store.ts
    users/
      UsersPage.tsx
      components/
        DAUChart.tsx        Recharts LineChart dual axis
        CohortHeatmap.tsx   custom CSS grid heatmap
        FunnelChart.tsx     Recharts FunnelChart
      hooks/
        useUsersData.ts
      store.ts
    geography/
      GeographyPage.tsx
      components/
        WorldMap.tsx        React-Leaflet choropleth
        CountryTable.tsx    shadcn Table, sortable
        DrillDownPanel.tsx  slide-in panel with city breakdown
      hooks/
        useGeoData.ts
      store.ts
    forecast/
      ForecastPage.tsx
      components/
        ForecastChart.tsx   Recharts ComposedChart: solid + dashed + confidence band
        InsightCard.tsx     projected values at 30/60/90 days
      hooks/
        useForecast.ts      linear regression + confidence interval
      store.ts
  main.tsx
  index.css               Tailwind directives + CSS custom properties
```

---

## Task 1: Scaffold project

**Files:**
- Create: `package.json` (via Vite scaffold)
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tailwind.config.ts`
- Create: `src/index.css`
- Create: `components.json`

- [ ] **Step 1: Create Vite project**

```bash
cd "/Users/andres/Proyectos Andres/PersonalProyect/Proyects/DASHBOARD ANALYTICS"
npm create vite@latest . -- --template react-ts
```

- [ ] **Step 2: Install all dependencies**

```bash
npm install
npm install recharts zustand @faker-js/faker react-router-dom react-leaflet leaflet date-fns framer-motion xlsx jspdf html2canvas
npm install -D tailwindcss postcss autoprefixer @types/leaflet @types/node
```

- [ ] **Step 3: Configure TypeScript with strict mode and path alias**

Replace `tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 4: Configure Vite with path alias**

Replace `vite.config.ts`:
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
})
```

- [ ] **Step 5: Initialize Tailwind CSS**

```bash
npx tailwindcss init -p
```

Replace `tailwind.config.ts`:
```ts
import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
        },
      },
    },
  },
  plugins: [],
} satisfies Config
```

- [ ] **Step 6: Initialize shadcn/ui**

```bash
npx shadcn@latest init
```

When prompted:
- Style: Default
- Base color: Slate
- CSS variables: Yes

- [ ] **Step 7: Install shadcn components used in the project**

```bash
npx shadcn@latest add button card select popover calendar badge separator tooltip table dropdown-menu
```

- [ ] **Step 8: Replace `src/index.css` with theme variables**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 210 40% 98%;
    --foreground: 215 25% 12%;
    --surface: 0 0% 100%;
    --accent: 189 94% 43%;
    --muted: 215 20% 65%;
    --border: 215 20% 88%;
    --positive: 217 91% 60%;
    --danger: 0 84% 60%;
    --warning: 38 92% 50%;
  }
  .dark {
    --background: 214 47% 12%;
    --foreground: 210 40% 94%;
    --surface: 214 52% 15%;
    --accent: 189 94% 43%;
    --muted: 215 20% 50%;
    --border: 215 25% 22%;
    --positive: 217 91% 60%;
    --danger: 0 84% 60%;
    --warning: 38 92% 50%;
  }
}

body {
  @apply bg-[hsl(var(--background))] text-[hsl(var(--foreground))];
}
```

- [ ] **Step 9: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```
Expected: no errors.

- [ ] **Step 10: Add `.gitignore` entries**

Append to `.gitignore`:
```
.superpowers/
dist/
```

- [ ] **Step 11: Commit**

```bash
git add -A
git commit -m "feat: scaffold Vite + React + TS project with shadcn/ui and Tailwind"
```

---

## Task 2: App shell — routing and layout

**Files:**
- Create: `src/main.tsx`
- Create: `src/router/routes.tsx`
- Create: `src/components/layout/AppShell.tsx`
- Create: `src/components/layout/Sidebar.tsx`
- Create: `src/components/layout/TopBar.tsx`
- Create: `src/features/overview/OverviewPage.tsx` (placeholder)
- Create: `src/features/revenue/RevenuePage.tsx` (placeholder)
- Create: `src/features/users/UsersPage.tsx` (placeholder)
- Create: `src/features/geography/GeographyPage.tsx` (placeholder)
- Create: `src/features/forecast/ForecastPage.tsx` (placeholder)

- [ ] **Step 1: Create placeholder feature pages**

Create `src/features/overview/OverviewPage.tsx`:
```tsx
export function OverviewPage() {
  return <div className="p-6"><h1 className="text-2xl font-bold">Overview</h1></div>
}
```

Repeat for `RevenuePage`, `UsersPage`, `GeographyPage`, `ForecastPage` — same pattern, different title text.

- [ ] **Step 2: Create router**

Create `src/router/routes.tsx`:
```tsx
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { OverviewPage } from '@/features/overview/OverviewPage'
import { RevenuePage } from '@/features/revenue/RevenuePage'
import { UsersPage } from '@/features/users/UsersPage'
import { GeographyPage } from '@/features/geography/GeographyPage'
import { ForecastPage } from '@/features/forecast/ForecastPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/overview" replace /> },
      { path: 'overview', element: <OverviewPage /> },
      { path: 'revenue', element: <RevenuePage /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'geography', element: <GeographyPage /> },
      { path: 'forecast', element: <ForecastPage /> },
    ],
  },
])
```

- [ ] **Step 3: Create Sidebar**

Create `src/components/layout/Sidebar.tsx`:
```tsx
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, TrendingUp, Users, Globe, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { to: '/overview',   icon: LayoutDashboard, label: 'Overview'   },
  { to: '/revenue',    icon: TrendingUp,      label: 'Revenue'    },
  { to: '/users',      icon: Users,           label: 'Users'      },
  { to: '/geography',  icon: Globe,           label: 'Geography'  },
  { to: '/forecast',   icon: Sparkles,        label: 'Forecast'   },
]

export function Sidebar() {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-12 min-h-screen bg-[hsl(var(--surface))] border-r border-[hsl(var(--border))] items-center py-4 gap-2 shrink-0">
        <div className="w-7 h-7 rounded-lg bg-cyan-500 mb-4" />
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            title={label}
            className={({ isActive }) =>
              cn('p-2 rounded-lg transition-colors', isActive
                ? 'bg-cyan-500/20 text-cyan-500'
                : 'text-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--border))]')
            }
          >
            <Icon size={18} />
          </NavLink>
        ))}
      </aside>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-around bg-[hsl(var(--surface))] border-t border-[hsl(var(--border))] py-2">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn('flex flex-col items-center gap-0.5 text-xs p-1', isActive
                ? 'text-cyan-500'
                : 'text-[hsl(var(--muted))]')
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  )
}
```

- [ ] **Step 4: Install lucide-react**

```bash
npm install lucide-react
```

- [ ] **Step 5: Create TopBar (placeholder)**

Create `src/components/layout/TopBar.tsx`:
```tsx
export function TopBar() {
  return (
    <header className="h-12 flex items-center px-4 border-b border-[hsl(var(--border))] bg-[hsl(var(--surface))] gap-3">
      <span className="text-sm text-[hsl(var(--muted))]">TopBar — controls added in later tasks</span>
    </header>
  )
}
```

- [ ] **Step 6: Create AppShell**

Create `src/components/layout/AppShell.tsx`:
```tsx
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

export function AppShell() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <TopBar />
        <main className="flex-1 overflow-auto pb-16 md:pb-0">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
```

- [ ] **Step 7: Wire up main.tsx**

Replace `src/main.tsx`:
```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './router/routes'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
```

- [ ] **Step 8: Verify in browser**

```bash
npm run dev
```
Expected: sidebar renders with 5 nav icons, clicking each shows the correct placeholder page, mobile view shows bottom nav.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: add app shell with sidebar, routing, and placeholder pages"
```

---

## Task 3: Theme system — dark/light toggle

**Files:**
- Create: `src/components/shared/ThemeToggle.tsx`
- Create: `src/stores/theme.store.ts`
- Modify: `src/components/layout/TopBar.tsx`
- Modify: `src/main.tsx`

- [ ] **Step 1: Create theme store**

Create `src/stores/theme.store.ts`:
```ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Theme = 'dark' | 'light'

interface ThemeStore {
  theme: Theme
  toggle: () => void
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      toggle: () => {
        const next = get().theme === 'dark' ? 'light' : 'dark'
        document.documentElement.classList.toggle('dark', next === 'dark')
        set({ theme: next })
      },
    }),
    { name: 'dashboard-theme' }
  )
)
```

- [ ] **Step 2: Apply theme class on app load**

In `src/main.tsx`, add before `createRoot`:
```tsx
// Apply persisted theme before first render
const stored = localStorage.getItem('dashboard-theme')
const theme = stored ? JSON.parse(stored).state?.theme : 'dark'
document.documentElement.classList.toggle('dark', theme !== 'light')
```

- [ ] **Step 3: Create ThemeToggle component**

Create `src/components/shared/ThemeToggle.tsx`:
```tsx
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/stores/theme.store'

export function ThemeToggle() {
  const { theme, toggle } = useThemeStore()
  return (
    <Button variant="ghost" size="icon" onClick={toggle} className="h-8 w-8">
      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </Button>
  )
}
```

- [ ] **Step 4: Add ThemeToggle to TopBar**

Replace `src/components/layout/TopBar.tsx`:
```tsx
import { ThemeToggle } from '@/components/shared/ThemeToggle'

export function TopBar() {
  return (
    <header className="h-12 flex items-center px-4 border-b border-[hsl(var(--border))] bg-[hsl(var(--surface))] gap-3">
      <div className="flex-1" />
      <ThemeToggle />
    </header>
  )
}
```

- [ ] **Step 5: Verify toggle works**

```bash
npm run dev
```
Expected: clicking the sun/moon icon switches between dark and light modes. Refresh preserves the last chosen theme.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add dark/light theme toggle with localStorage persistence"
```

---

## Task 4: Data types, generators, and simulator

**Files:**
- Create: `src/data/types.ts`
- Create: `src/data/seeds/companies.ts`
- Create: `src/data/generators/revenue.ts`
- Create: `src/data/generators/users.ts`
- Create: `src/data/generators/geography.ts`
- Create: `src/data/generators/events.ts`
- Create: `src/data/simulator.ts`

- [ ] **Step 1: Create shared data types**

Create `src/data/types.ts`:
```ts
export interface DataPoint {
  date: string        // ISO date 'YYYY-MM-DD'
  value: number
}

export interface RevenueDataPoint {
  date: string
  mrr: number
  arr: number
  newMrr: number
  churnedMrr: number
  arpu: number
  customers: number
}

export interface UsersDataPoint {
  date: string
  dau: number
  mau: number
  newUsers: number
  churned: number
}

export interface CohortRow {
  cohortMonth: string    // 'Jan 2025'
  retention: number[]   // index = months since cohort start, value = % retained
}

export interface FunnelStep {
  name: string
  value: number
}

export interface GeoDataPoint {
  country: string
  countryCode: string
  lat: number
  lng: number
  users: number
  revenue: number
}

export interface ActivityEvent {
  id: string
  type: 'signup' | 'upgrade' | 'churn' | 'payment'
  user: string
  detail: string
  timestamp: Date
}

export type CompanyPreset = 'startup' | 'scaleup' | 'enterprise'

export interface CompanyConfig {
  name: string
  baseMrr: number
  monthlyGrowthRate: number     // e.g. 0.08 = 8% MoM
  churnRate: number             // e.g. 0.02 = 2%
  dau: number
  mau: number
}
```

- [ ] **Step 2: Create company seed profiles**

Create `src/data/seeds/companies.ts`:
```ts
import type { CompanyConfig, CompanyPreset } from '@/data/types'

export const COMPANY_CONFIGS: Record<CompanyPreset, CompanyConfig> = {
  startup: {
    name: 'Acme SaaS (Startup)',
    baseMrr: 15_000,
    monthlyGrowthRate: 0.12,
    churnRate: 0.035,
    dau: 420,
    mau: 2_800,
  },
  scaleup: {
    name: 'Acme SaaS (Scaleup)',
    baseMrr: 120_000,
    monthlyGrowthRate: 0.07,
    churnRate: 0.02,
    dau: 3_400,
    mau: 18_000,
  },
  enterprise: {
    name: 'Acme SaaS (Enterprise)',
    baseMrr: 800_000,
    monthlyGrowthRate: 0.03,
    churnRate: 0.008,
    dau: 22_000,
    mau: 95_000,
  },
}
```

- [ ] **Step 3: Create revenue generator**

Create `src/data/generators/revenue.ts`:
```ts
import { faker } from '@faker-js/faker'
import { subMonths, format, addDays } from 'date-fns'
import type { RevenueDataPoint } from '@/data/types'
import type { CompanyConfig } from '@/data/types'

faker.seed(42)

export function generateRevenueSeries(config: CompanyConfig, months = 24): RevenueDataPoint[] {
  const result: RevenueDataPoint[] = []
  let mrr = config.baseMrr

  for (let i = months; i >= 0; i--) {
    const date = subMonths(new Date(), i)
    const newMrr = mrr * config.monthlyGrowthRate * (1 + faker.number.float({ min: -0.2, max: 0.2 }))
    const churnedMrr = mrr * config.churnRate * (1 + faker.number.float({ min: -0.1, max: 0.1 }))
    mrr = mrr + newMrr - churnedMrr
    const customers = Math.round(mrr / faker.number.float({ min: 80, max: 120 }))

    result.push({
      date: format(date, 'yyyy-MM-dd'),
      mrr: Math.round(mrr),
      arr: Math.round(mrr * 12),
      newMrr: Math.round(newMrr),
      churnedMrr: Math.round(churnedMrr),
      arpu: customers > 0 ? Math.round(mrr / customers) : 0,
      customers,
    })
  }
  return result
}

export function generateDailyRevenue(config: CompanyConfig, days = 90): RevenueDataPoint[] {
  const monthly = generateRevenueSeries(config, 3)
  const result: RevenueDataPoint[] = []
  const dailyMrr = monthly[monthly.length - 1].mrr / 30

  for (let i = days; i >= 0; i--) {
    const date = addDays(new Date(), -i)
    const variance = 1 + faker.number.float({ min: -0.05, max: 0.05 })
    const dayMrr = Math.round(dailyMrr * variance)
    result.push({
      date: format(date, 'yyyy-MM-dd'),
      mrr: dayMrr,
      arr: dayMrr * 12,
      newMrr: Math.round(dayMrr * config.monthlyGrowthRate / 30),
      churnedMrr: Math.round(dayMrr * config.churnRate / 30),
      arpu: Math.round(dayMrr / (config.baseMrr / 100)),
      customers: Math.round(dayMrr / 95),
    })
  }
  return result
}
```

- [ ] **Step 4: Create users generator**

Create `src/data/generators/users.ts`:
```ts
import { faker } from '@faker-js/faker'
import { subMonths, format } from 'date-fns'
import type { UsersDataPoint, CohortRow, FunnelStep } from '@/data/types'
import type { CompanyConfig } from '@/data/types'

faker.seed(43)

export function generateUsersSeries(config: CompanyConfig, months = 24): UsersDataPoint[] {
  const result: UsersDataPoint[] = []
  let mau = config.mau

  for (let i = months; i >= 0; i--) {
    const date = subMonths(new Date(), i)
    const growth = 1 + config.monthlyGrowthRate * (1 + faker.number.float({ min: -0.3, max: 0.3 }))
    mau = Math.round(mau * growth)
    const dau = Math.round(mau * (config.dau / config.mau) * (1 + faker.number.float({ min: -0.05, max: 0.05 })))
    const newUsers = Math.round(mau * 0.15)
    const churned = Math.round(mau * config.churnRate)

    result.push({ date: format(date, 'yyyy-MM-dd'), dau, mau, newUsers, churned })
  }
  return result
}

export function generateCohorts(months = 12): CohortRow[] {
  faker.seed(44)
  return Array.from({ length: months }, (_, i) => {
    const cohortMonth = format(subMonths(new Date(), months - i), 'MMM yyyy')
    const retention: number[] = [100]
    for (let m = 1; m <= months - i; m++) {
      const prev = retention[m - 1]
      retention.push(Math.max(5, Math.round(prev * (0.82 + faker.number.float({ min: -0.05, max: 0.05 })))))
    }
    return { cohortMonth, retention }
  })
}

export function generateFunnel(config: CompanyConfig): FunnelStep[] {
  const visitors = config.mau * 8
  return [
    { name: 'Visitors',    value: visitors },
    { name: 'Signups',     value: Math.round(visitors * 0.12) },
    { name: 'Activated',   value: Math.round(visitors * 0.07) },
    { name: 'Retained',    value: Math.round(visitors * 0.035) },
    { name: 'Expanded',    value: Math.round(visitors * 0.015) },
  ]
}
```

- [ ] **Step 5: Create geography generator**

Create `src/data/generators/geography.ts`:
```ts
import { faker } from '@faker-js/faker'
import type { GeoDataPoint } from '@/data/types'
import type { CompanyConfig } from '@/data/types'

faker.seed(45)

const COUNTRIES = [
  { country: 'United States',    countryCode: 'US', lat: 37.1,  lng: -95.7,  weight: 0.35 },
  { country: 'United Kingdom',   countryCode: 'GB', lat: 51.5,  lng: -0.1,   weight: 0.10 },
  { country: 'Germany',          countryCode: 'DE', lat: 51.2,  lng: 10.4,   weight: 0.08 },
  { country: 'Canada',           countryCode: 'CA', lat: 56.1,  lng: -106.3, weight: 0.06 },
  { country: 'France',           countryCode: 'FR', lat: 46.2,  lng: 2.2,    weight: 0.05 },
  { country: 'Australia',        countryCode: 'AU', lat: -25.3, lng: 133.8,  weight: 0.04 },
  { country: 'Netherlands',      countryCode: 'NL', lat: 52.1,  lng: 5.3,    weight: 0.04 },
  { country: 'India',            countryCode: 'IN', lat: 20.6,  lng: 79.0,   weight: 0.04 },
  { country: 'Brazil',           countryCode: 'BR', lat: -14.2, lng: -51.9,  weight: 0.03 },
  { country: 'Spain',            countryCode: 'ES', lat: 40.5,  lng: -3.7,   weight: 0.03 },
  { country: 'Sweden',           countryCode: 'SE', lat: 60.1,  lng: 18.6,   weight: 0.03 },
  { country: 'Japan',            countryCode: 'JP', lat: 36.2,  lng: 138.3,  weight: 0.02 },
  { country: 'Mexico',           countryCode: 'MX', lat: 23.6,  lng: -102.6, weight: 0.02 },
  { country: 'Singapore',        countryCode: 'SG', lat: 1.3,   lng: 103.8,  weight: 0.02 },
  { country: 'Poland',           countryCode: 'PL', lat: 51.9,  lng: 19.1,   weight: 0.02 },
  { country: 'Switzerland',      countryCode: 'CH', lat: 46.8,  lng: 8.2,    weight: 0.02 },
  { country: 'South Korea',      countryCode: 'KR', lat: 35.9,  lng: 127.8,  weight: 0.01 },
  { country: 'Argentina',        countryCode: 'AR', lat: -38.4, lng: -63.6,  weight: 0.01 },
  { country: 'Italy',            countryCode: 'IT', lat: 41.9,  lng: 12.6,   weight: 0.01 },
  { country: 'Portugal',         countryCode: 'PT', lat: 39.4,  lng: -8.2,   weight: 0.01 },
]

export function generateGeoData(config: CompanyConfig): GeoDataPoint[] {
  return COUNTRIES.map(({ country, countryCode, lat, lng, weight }) => ({
    country,
    countryCode,
    lat,
    lng,
    users:   Math.round(config.mau * weight * (1 + faker.number.float({ min: -0.1, max: 0.1 }))),
    revenue: Math.round(config.baseMrr * weight * (1 + faker.number.float({ min: -0.1, max: 0.1 }))),
  }))
}
```

- [ ] **Step 6: Create events generator**

Create `src/data/generators/events.ts`:
```ts
import { faker } from '@faker-js/faker'
import type { ActivityEvent } from '@/data/types'

faker.seed(46)

const EVENT_TYPES: ActivityEvent['type'][] = ['signup', 'upgrade', 'churn', 'payment']

export function generateEvents(count = 20): ActivityEvent[] {
  return Array.from({ length: count }, (_, i) => {
    const type = EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)]
    const user = faker.internet.username()
    const detail = {
      signup:  `${user} signed up for Free plan`,
      upgrade: `${user} upgraded to Pro — $${faker.number.int({ min: 49, max: 299 })}/mo`,
      churn:   `${user} cancelled their subscription`,
      payment: `Payment of $${faker.number.int({ min: 49, max: 999 })} received`,
    }[type]
    return {
      id: String(i),
      type,
      user,
      detail,
      timestamp: faker.date.recent({ days: 1 }),
    }
  }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
}

export function generateLiveEvent(): ActivityEvent {
  const type = EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)]
  const user = faker.internet.username()
  const detail = {
    signup:  `${user} signed up for Free plan`,
    upgrade: `${user} upgraded to Pro — $${faker.number.int({ min: 49, max: 299 })}/mo`,
    churn:   `${user} cancelled their subscription`,
    payment: `Payment of $${faker.number.int({ min: 49, max: 999 })} received`,
  }[type]
  return { id: crypto.randomUUID(), type, user, detail, timestamp: new Date() }
}
```

- [ ] **Step 7: Create simulator engine**

Create `src/data/simulator.ts`:
```ts
type Listener = () => void

class Simulator {
  private intervalId: ReturnType<typeof setInterval> | null = null
  private listeners: Set<Listener> = new Set()
  private _isRunning = false
  private _speed = 2000

  get isRunning() { return this._isRunning }

  subscribe(listener: Listener) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  start(speed = this._speed) {
    if (this._isRunning) return
    this._speed = speed
    this._isRunning = true
    this.intervalId = setInterval(() => {
      this.listeners.forEach(fn => fn())
    }, this._speed)
  }

  pause() {
    if (this.intervalId) clearInterval(this.intervalId)
    this._isRunning = false
  }

  setSpeed(ms: number) {
    this._speed = ms
    if (this._isRunning) {
      this.pause()
      this.start(ms)
    }
  }
}

export const simulator = new Simulator()
```

- [ ] **Step 8: Type-check**

```bash
npx tsc --noEmit
```
Expected: no errors.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: add data types, generators (24-month history), and simulator engine"
```

---

## Task 5: Global filters store + TopBar controls

**Files:**
- Create: `src/stores/globalFilters.store.ts`
- Create: `src/components/shared/CompanyPreset.tsx`
- Modify: `src/components/layout/TopBar.tsx`

- [ ] **Step 1: Create global filters store**

Create `src/stores/globalFilters.store.ts`:
```ts
import { create } from 'zustand'
import { subMonths } from 'date-fns'
import type { CompanyPreset } from '@/data/types'

interface DateRange {
  from: Date
  to: Date
}

interface GlobalFiltersStore {
  preset: CompanyPreset
  dateRange: DateRange
  setPreset: (preset: CompanyPreset) => void
  setDateRange: (range: DateRange) => void
}

export const useGlobalFilters = create<GlobalFiltersStore>((set) => ({
  preset: 'scaleup',
  dateRange: { from: subMonths(new Date(), 6), to: new Date() },
  setPreset: (preset) => set({ preset }),
  setDateRange: (dateRange) => set({ dateRange }),
}))
```

- [ ] **Step 2: Create CompanyPreset selector**

Create `src/components/shared/CompanyPreset.tsx`:
```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useGlobalFilters } from '@/stores/globalFilters.store'
import { COMPANY_CONFIGS } from '@/data/seeds/companies'
import type { CompanyPreset } from '@/data/types'

export function CompanyPresetSelector() {
  const { preset, setPreset } = useGlobalFilters()
  return (
    <Select value={preset} onValueChange={(v) => setPreset(v as CompanyPreset)}>
      <SelectTrigger className="h-8 w-40 text-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {(Object.keys(COMPANY_CONFIGS) as CompanyPreset[]).map((key) => (
          <SelectItem key={key} value={key} className="text-xs">
            {COMPANY_CONFIGS[key].name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
```

- [ ] **Step 3: Create LIVE badge component**

Create `src/components/shared/LiveBadge.tsx`:
```tsx
import { useEffect, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { simulator } from '@/data/simulator'

export function LiveBadge() {
  const [isLive, setIsLive] = useState(simulator.isRunning)

  useEffect(() => {
    const id = setInterval(() => setIsLive(simulator.isRunning), 500)
    return () => clearInterval(id)
  }, [])

  const toggle = () => isLive ? simulator.pause() : simulator.start()

  return (
    <button onClick={toggle} className="flex items-center gap-1.5">
      <Badge
        variant={isLive ? 'default' : 'secondary'}
        className={`text-xs px-2 py-0.5 ${isLive ? 'bg-cyan-500 hover:bg-cyan-600' : ''}`}
      >
        {isLive && (
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse mr-1 inline-block" />
        )}
        {isLive ? 'LIVE' : 'PAUSED'}
      </Badge>
    </button>
  )
}
```

- [ ] **Step 4: Update TopBar with all controls**

Replace `src/components/layout/TopBar.tsx`:
```tsx
import { CompanyPresetSelector } from '@/components/shared/CompanyPreset'
import { LiveBadge } from '@/components/shared/LiveBadge'
import { ThemeToggle } from '@/components/shared/ThemeToggle'

export function TopBar() {
  return (
    <header className="h-12 flex items-center px-4 border-b border-[hsl(var(--border))] bg-[hsl(var(--surface))] gap-3 shrink-0">
      <CompanyPresetSelector />
      <div className="flex-1" />
      <LiveBadge />
      <ThemeToggle />
    </header>
  )
}
```

- [ ] **Step 5: Start simulator on app load**

In `src/main.tsx`, add after the theme class setup:
```tsx
import { simulator } from './data/simulator'
simulator.start()
```

- [ ] **Step 6: Verify**

```bash
npm run dev
```
Expected: TopBar shows company preset selector and a pulsing LIVE badge. Switching presets doesn't crash. Clicking LIVE badge toggles to PAUSED.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add global filters store, company preset selector, and LIVE badge"
```

---

## Task 6: Shared KPICard component

**Files:**
- Create: `src/components/shared/KPICard.tsx`

- [ ] **Step 1: Create KPICard**

Create `src/components/shared/KPICard.tsx`:
```tsx
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface KPICardProps {
  label: string
  value: string
  change?: number          // percentage, e.g. 12.4 means +12.4%
  subtitle?: string
  accentColor?: string     // Tailwind border color class
}

export function KPICard({ label, value, change, subtitle, accentColor = 'border-cyan-500' }: KPICardProps) {
  const isPositive = change !== undefined && change > 0
  const isNegative = change !== undefined && change < 0

  return (
    <Card className={cn('border-l-4', accentColor)}>
      <CardContent className="pt-4 pb-3 px-4">
        <p className="text-xs text-[hsl(var(--muted))] uppercase tracking-wide mb-1">{label}</p>
        <p className="text-2xl font-bold leading-none mb-2">{value}</p>
        {change !== undefined && (
          <div className={cn('flex items-center gap-1 text-xs font-medium',
            isPositive ? 'text-[hsl(var(--positive))]' :
            isNegative ? 'text-[hsl(var(--danger))]' :
            'text-[hsl(var(--muted))]')}>
            {isPositive ? <TrendingUp size={12} /> : isNegative ? <TrendingDown size={12} /> : <Minus size={12} />}
            <span>{change > 0 ? '+' : ''}{change.toFixed(1)}% vs prev period</span>
          </div>
        )}
        {subtitle && <p className="text-xs text-[hsl(var(--muted))] mt-1">{subtitle}</p>}
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add reusable KPICard component with trend indicator"
```

---

## Task 7: Overview page

**Files:**
- Create: `src/features/overview/store.ts`
- Create: `src/features/overview/hooks/useOverviewData.ts`
- Create: `src/features/overview/components/SummaryChart.tsx`
- Create: `src/features/overview/components/ActivityFeed.tsx`
- Modify: `src/features/overview/OverviewPage.tsx`

- [ ] **Step 1: Create Overview store**

Create `src/features/overview/store.ts`:
```ts
import { create } from 'zustand'
import type { RevenueDataPoint, ActivityEvent } from '@/data/types'

interface OverviewStore {
  series: RevenueDataPoint[]
  events: ActivityEvent[]
  setSeries: (s: RevenueDataPoint[]) => void
  pushEvent: (e: ActivityEvent) => void
}

export const useOverviewStore = create<OverviewStore>((set) => ({
  series: [],
  events: [],
  setSeries: (series) => set({ series }),
  pushEvent: (e) => set((state) => ({
    events: [e, ...state.events].slice(0, 20)
  })),
}))
```

- [ ] **Step 2: Create useOverviewData hook**

Create `src/features/overview/hooks/useOverviewData.ts`:
```ts
import { useEffect } from 'react'
import { useGlobalFilters } from '@/stores/globalFilters.store'
import { useOverviewStore } from '@/features/overview/store'
import { generateRevenueSeries } from '@/data/generators/revenue'
import { generateEvents, generateLiveEvent } from '@/data/generators/events'
import { COMPANY_CONFIGS } from '@/data/seeds/companies'
import { simulator } from '@/data/simulator'
import { isWithinInterval, parseISO } from 'date-fns'

export function useOverviewData() {
  const { preset, dateRange } = useGlobalFilters()
  const { series, events, setSeries, pushEvent } = useOverviewStore()

  useEffect(() => {
    const config = COMPANY_CONFIGS[preset]
    const all = generateRevenueSeries(config, 24)
    const filtered = all.filter(d =>
      isWithinInterval(parseISO(d.date), { start: dateRange.from, end: dateRange.to })
    )
    setSeries(filtered)
    useOverviewStore.getState().events.length === 0 &&
      generateEvents(15).forEach(e => pushEvent(e))
  }, [preset, dateRange, setSeries, pushEvent])

  useEffect(() => {
    return simulator.subscribe(() => pushEvent(generateLiveEvent()))
  }, [pushEvent])

  const latest  = series[series.length - 1]
  const previous = series[series.length - 2]
  const mrrChange = latest && previous
    ? ((latest.mrr - previous.mrr) / previous.mrr) * 100
    : 0

  return { series, events, latest, mrrChange }
}
```

- [ ] **Step 3: Create SummaryChart**

Create `src/features/overview/components/SummaryChart.tsx`:
```tsx
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { format, parseISO } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { RevenueDataPoint } from '@/data/types'

interface Props { data: RevenueDataPoint[] }

export function SummaryChart({ data }: Props) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Revenue Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}   />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="date"
              tickFormatter={(d) => format(parseISO(d), 'MMM')}
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              width={45}
            />
            <Tooltip
              formatter={(v: number) => [`$${v.toLocaleString()}`, 'MRR']}
              labelFormatter={(l) => format(parseISO(l as string), 'MMM d, yyyy')}
              contentStyle={{ background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 8 }}
            />
            <Area type="monotone" dataKey="mrr" stroke="#06b6d4" strokeWidth={2} fill="url(#mrrGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 4: Create ActivityFeed**

Create `src/features/overview/components/ActivityFeed.tsx`:
```tsx
import { formatDistanceToNow } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { ActivityEvent } from '@/data/types'

const TYPE_STYLES: Record<ActivityEvent['type'], string> = {
  signup:  'bg-[hsl(var(--positive))]/20 text-[hsl(var(--positive))]',
  upgrade: 'bg-cyan-500/20 text-cyan-400',
  churn:   'bg-[hsl(var(--danger))]/20 text-[hsl(var(--danger))]',
  payment: 'bg-[hsl(var(--warning))]/20 text-[hsl(var(--warning))]',
}

export function ActivityFeed({ events }: { events: ActivityEvent[] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Live Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 max-h-72 overflow-y-auto">
        {events.map((e) => (
          <div key={e.id} className="flex items-start gap-2 text-xs">
            <span className={cn('px-1.5 py-0.5 rounded text-[10px] font-medium uppercase shrink-0', TYPE_STYLES[e.type])}>
              {e.type}
            </span>
            <span className="flex-1 text-[hsl(var(--foreground))]">{e.detail}</span>
            <span className="text-[hsl(var(--muted))] shrink-0 text-[10px]">
              {formatDistanceToNow(e.timestamp, { addSuffix: true })}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 5: Wire up OverviewPage**

Replace `src/features/overview/OverviewPage.tsx`:
```tsx
import { KPICard } from '@/components/shared/KPICard'
import { SummaryChart } from './components/SummaryChart'
import { ActivityFeed } from './components/ActivityFeed'
import { useOverviewData } from './hooks/useOverviewData'

export function OverviewPage() {
  const { series, events, latest, mrrChange } = useOverviewData()

  if (!latest) return <div className="p-6 text-[hsl(var(--muted))]">Loading…</div>

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Overview</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label="MRR"          value={`$${(latest.mrr / 1000).toFixed(1)}k`}  change={mrrChange} />
        <KPICard label="ARR"          value={`$${(latest.arr / 1000).toFixed(0)}k`}  accentColor="border-blue-500" />
        <KPICard label="Customers"    value={latest.customers.toLocaleString()}       accentColor="border-amber-500" />
        <KPICard label="ARPU"         value={`$${latest.arpu}`}                       accentColor="border-purple-500" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SummaryChart data={series} />
        <ActivityFeed events={events} />
      </div>
    </div>
  )
}
```

- [ ] **Step 6: Verify**

```bash
npm run dev
```
Navigate to `/overview`. Expected: 4 KPI cards with values, area chart with MRR trend, activity feed with live events appearing every 2s.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: implement Overview page with KPI cards, area chart, and live activity feed"
```

---

## Task 8: Revenue page

**Files:**
- Create: `src/features/revenue/store.ts`
- Create: `src/features/revenue/hooks/useRevenueData.ts`
- Create: `src/features/revenue/hooks/usePeriodComparison.ts`
- Create: `src/features/revenue/components/MRRChart.tsx`
- Create: `src/features/revenue/components/ChurnChart.tsx`
- Create: `src/features/revenue/components/RevenueDonut.tsx`
- Modify: `src/features/revenue/RevenuePage.tsx`

- [ ] **Step 1: Create Revenue store**

Create `src/features/revenue/store.ts`:
```ts
import { create } from 'zustand'
import type { RevenueDataPoint } from '@/data/types'

interface RevenueStore {
  series: RevenueDataPoint[]
  setSeries: (s: RevenueDataPoint[]) => void
  pushPoint: (p: RevenueDataPoint) => void
}

export const useRevenueStore = create<RevenueStore>((set) => ({
  series: [],
  setSeries: (series) => set({ series }),
  pushPoint: (p) => set((state) => ({ series: [...state.series, p] })),
}))
```

- [ ] **Step 2: Create usePeriodComparison hook**

Create `src/features/revenue/hooks/usePeriodComparison.ts`:
```ts
import type { RevenueDataPoint } from '@/data/types'

export function usePeriodComparison(current: RevenueDataPoint[], previous: RevenueDataPoint[]) {
  const avg = (arr: RevenueDataPoint[], key: keyof RevenueDataPoint) =>
    arr.length ? arr.reduce((s, d) => s + (d[key] as number), 0) / arr.length : 0

  const pctChange = (curr: number, prev: number) =>
    prev === 0 ? 0 : ((curr - prev) / prev) * 100

  return {
    mrrChange:      pctChange(avg(current, 'mrr'),      avg(previous, 'mrr')),
    churnChange:    pctChange(avg(current, 'churnedMrr'), avg(previous, 'churnedMrr')),
    arrChange:      pctChange(avg(current, 'arr'),      avg(previous, 'arr')),
    arpuChange:     pctChange(avg(current, 'arpu'),     avg(previous, 'arpu')),
  }
}
```

- [ ] **Step 3: Create useRevenueData hook**

Create `src/features/revenue/hooks/useRevenueData.ts`:
```ts
import { useEffect } from 'react'
import { isWithinInterval, parseISO, subMonths } from 'date-fns'
import { useGlobalFilters } from '@/stores/globalFilters.store'
import { useRevenueStore } from '@/features/revenue/store'
import { generateRevenueSeries } from '@/data/generators/revenue'
import { COMPANY_CONFIGS } from '@/data/seeds/companies'
import { usePeriodComparison } from './usePeriodComparison'

export function useRevenueData() {
  const { preset, dateRange } = useGlobalFilters()
  const { series, setSeries } = useRevenueStore()

  useEffect(() => {
    const config = COMPANY_CONFIGS[preset]
    setSeries(generateRevenueSeries(config, 24))
  }, [preset, setSeries])

  const current = series.filter(d =>
    isWithinInterval(parseISO(d.date), { start: dateRange.from, end: dateRange.to })
  )

  const rangeMs = dateRange.to.getTime() - dateRange.from.getTime()
  const prevEnd = new Date(dateRange.from.getTime() - 1)
  const prevStart = new Date(prevEnd.getTime() - rangeMs)
  const previous = series.filter(d =>
    isWithinInterval(parseISO(d.date), { start: prevStart, end: prevEnd })
  )

  const comparison = usePeriodComparison(current, previous)
  const latest = current[current.length - 1]

  return { series: current, latest, comparison }
}
```

- [ ] **Step 4: Create MRRChart**

Create `src/features/revenue/components/MRRChart.tsx`:
```tsx
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { format, parseISO } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { RevenueDataPoint } from '@/data/types'

export function MRRChart({ data }: { data: RevenueDataPoint[] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">MRR & New MRR</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data}>
            <XAxis dataKey="date" tickFormatter={(d) => format(parseISO(d), 'MMM')} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={45} />
            <Tooltip
              formatter={(v: number, name: string) => [`$${v.toLocaleString()}`, name]}
              labelFormatter={(l) => format(parseISO(l as string), 'MMM yyyy')}
              contentStyle={{ background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 8 }}
            />
            <Legend />
            <Line type="monotone" dataKey="mrr"    name="MRR"     stroke="#06b6d4" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="newMrr" name="New MRR" stroke="#3b82f6" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 5: Create ChurnChart**

Create `src/features/revenue/components/ChurnChart.tsx`:
```tsx
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { format, parseISO } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { RevenueDataPoint } from '@/data/types'

export function ChurnChart({ data }: { data: RevenueDataPoint[] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">New vs Churned MRR</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data}>
            <XAxis dataKey="date" tickFormatter={(d) => format(parseISO(d), 'MMM')} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={45} />
            <Tooltip
              formatter={(v: number, name: string) => [`$${v.toLocaleString()}`, name]}
              contentStyle={{ background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 8 }}
            />
            <Legend />
            <Bar dataKey="newMrr"     name="New MRR"     fill="#06b6d4" radius={[3,3,0,0]} />
            <Bar dataKey="churnedMrr" name="Churned MRR" fill="#ef4444" radius={[3,3,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 6: Create RevenueDonut**

Create `src/features/revenue/components/RevenueDonut.tsx`:
```tsx
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { RevenueDataPoint } from '@/data/types'

const TIERS = [
  { name: 'Starter',    share: 0.25, color: '#06b6d4' },
  { name: 'Pro',        share: 0.45, color: '#3b82f6' },
  { name: 'Enterprise', share: 0.30, color: '#6366f1' },
]

export function RevenueDonut({ latest }: { latest?: RevenueDataPoint }) {
  if (!latest) return null
  const data = TIERS.map(t => ({ name: t.name, value: Math.round(latest.mrr * t.share), color: t.color }))

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">MRR by Plan Tier</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={3}>
              {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
            </Pie>
            <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, '']} contentStyle={{ background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 7: Wire up RevenuePage**

Replace `src/features/revenue/RevenuePage.tsx`:
```tsx
import { KPICard } from '@/components/shared/KPICard'
import { MRRChart } from './components/MRRChart'
import { ChurnChart } from './components/ChurnChart'
import { RevenueDonut } from './components/RevenueDonut'
import { useRevenueData } from './hooks/useRevenueData'

export function RevenuePage() {
  const { series, latest, comparison } = useRevenueData()
  if (!latest) return <div className="p-6 text-[hsl(var(--muted))]">Loading…</div>

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Revenue</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label="MRR"   value={`$${(latest.mrr/1000).toFixed(1)}k`} change={comparison.mrrChange} />
        <KPICard label="ARR"   value={`$${(latest.arr/1000).toFixed(0)}k`} change={comparison.arrChange}  accentColor="border-blue-500" />
        <KPICard label="ARPU"  value={`$${latest.arpu}`}                   change={comparison.arpuChange} accentColor="border-purple-500" />
        <KPICard label="Churn" value={`$${(latest.churnedMrr/1000).toFixed(1)}k`} change={comparison.churnChange} accentColor="border-red-500" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <MRRChart data={series} />
        <ChurnChart data={series} />
        <RevenueDonut latest={latest} />
      </div>
    </div>
  )
}
```

- [ ] **Step 8: Verify**

```bash
npm run dev
```
Navigate to `/revenue`. Expected: 4 KPI cards with period comparison, MRR line chart, new vs churned bar chart, plan tier donut.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: implement Revenue page with MRR/ARR/churn charts and period comparison"
```

---

## Task 9: Users page

**Files:**
- Create: `src/features/users/store.ts`
- Create: `src/features/users/hooks/useUsersData.ts`
- Create: `src/features/users/components/DAUChart.tsx`
- Create: `src/features/users/components/CohortHeatmap.tsx`
- Create: `src/features/users/components/FunnelChart.tsx`
- Modify: `src/features/users/UsersPage.tsx`

- [ ] **Step 1: Create Users store**

Create `src/features/users/store.ts`:
```ts
import { create } from 'zustand'
import type { UsersDataPoint, CohortRow, FunnelStep } from '@/data/types'

interface UsersStore {
  series: UsersDataPoint[]
  cohorts: CohortRow[]
  funnel: FunnelStep[]
  setSeries: (s: UsersDataPoint[]) => void
  setCohorts: (c: CohortRow[]) => void
  setFunnel: (f: FunnelStep[]) => void
}

export const useUsersStore = create<UsersStore>((set) => ({
  series: [], cohorts: [], funnel: [],
  setSeries: (series) => set({ series }),
  setCohorts: (cohorts) => set({ cohorts }),
  setFunnel: (funnel) => set({ funnel }),
}))
```

- [ ] **Step 2: Create useUsersData hook**

Create `src/features/users/hooks/useUsersData.ts`:
```ts
import { useEffect } from 'react'
import { isWithinInterval, parseISO } from 'date-fns'
import { useGlobalFilters } from '@/stores/globalFilters.store'
import { useUsersStore } from '@/features/users/store'
import { generateUsersSeries, generateCohorts, generateFunnel } from '@/data/generators/users'
import { COMPANY_CONFIGS } from '@/data/seeds/companies'

export function useUsersData() {
  const { preset, dateRange } = useGlobalFilters()
  const { series, cohorts, funnel, setSeries, setCohorts, setFunnel } = useUsersStore()

  useEffect(() => {
    const config = COMPANY_CONFIGS[preset]
    setSeries(generateUsersSeries(config, 24))
    setCohorts(generateCohorts(12))
    setFunnel(generateFunnel(config))
  }, [preset, setSeries, setCohorts, setFunnel])

  const filtered = series.filter(d =>
    isWithinInterval(parseISO(d.date), { start: dateRange.from, end: dateRange.to })
  )
  const latest = filtered[filtered.length - 1]

  return { series: filtered, cohorts, funnel, latest }
}
```

- [ ] **Step 3: Create DAUChart**

Create `src/features/users/components/DAUChart.tsx`:
```tsx
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { format, parseISO } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { UsersDataPoint } from '@/data/types'

export function DAUChart({ data }: { data: UsersDataPoint[] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">DAU / MAU</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data}>
            <XAxis dataKey="date" tickFormatter={(d) => format(parseISO(d), 'MMM')} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis yAxisId="left"  tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(0)}k` : String(v)} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={40} />
            <YAxis yAxisId="right" orientation="right" tickFormatter={(v) => v >= 1000 ? `${(v/1000).toFixed(0)}k` : String(v)} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={40} />
            <Tooltip contentStyle={{ background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
            <Legend />
            <Line yAxisId="left"  type="monotone" dataKey="dau" name="DAU" stroke="#06b6d4" strokeWidth={2} dot={false} />
            <Line yAxisId="right" type="monotone" dataKey="mau" name="MAU" stroke="#3b82f6" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 4: Create CohortHeatmap**

Create `src/features/users/components/CohortHeatmap.tsx`:
```tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { CohortRow } from '@/data/types'

function cellColor(pct: number) {
  if (pct >= 80) return 'bg-cyan-500'
  if (pct >= 60) return 'bg-cyan-600/70'
  if (pct >= 40) return 'bg-cyan-700/50'
  if (pct >= 20) return 'bg-cyan-800/40'
  return 'bg-[hsl(var(--border))]'
}

export function CohortHeatmap({ cohorts }: { cohorts: CohortRow[] }) {
  const maxCols = Math.max(...cohorts.map(c => c.retention.length))

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Retention Cohorts</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="text-xs border-separate border-spacing-0.5">
          <thead>
            <tr>
              <th className="text-left text-[hsl(var(--muted))] font-normal pr-3 pb-1 whitespace-nowrap">Cohort</th>
              {Array.from({ length: maxCols }, (_, i) => (
                <th key={i} className="text-[hsl(var(--muted))] font-normal w-8 text-center pb-1">M{i}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cohorts.map((row) => (
              <tr key={row.cohortMonth}>
                <td className="text-[hsl(var(--muted))] pr-3 whitespace-nowrap py-0.5">{row.cohortMonth}</td>
                {row.retention.map((pct, i) => (
                  <td key={i} className={cn('w-8 h-7 rounded text-center font-medium', cellColor(pct))} style={{ color: pct >= 40 ? 'white' : 'hsl(var(--muted))' }}>
                    {pct}%
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 5: Create FunnelChart**

Create `src/features/users/components/FunnelChart.tsx`:
```tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { FunnelStep } from '@/data/types'

export function FunnelChart({ steps }: { steps: FunnelStep[] }) {
  const max = steps[0]?.value ?? 1

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Conversion Funnel</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {steps.map((step, i) => {
          const pct = (step.value / max) * 100
          const conversion = i > 0 ? ((step.value / steps[i-1].value) * 100).toFixed(1) : null
          return (
            <div key={step.name}>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium">{step.name}</span>
                <span className="text-[hsl(var(--muted))]">
                  {step.value.toLocaleString()}
                  {conversion && <span className="ml-2 text-cyan-400">{conversion}%</span>}
                </span>
              </div>
              <div className="h-6 bg-[hsl(var(--border))] rounded overflow-hidden">
                <div className="h-full bg-cyan-500 rounded transition-all duration-500" style={{ width: `${pct}%` }} />
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 6: Wire up UsersPage**

Replace `src/features/users/UsersPage.tsx`:
```tsx
import { KPICard } from '@/components/shared/KPICard'
import { DAUChart } from './components/DAUChart'
import { CohortHeatmap } from './components/CohortHeatmap'
import { FunnelChart } from './components/FunnelChart'
import { useUsersData } from './hooks/useUsersData'

export function UsersPage() {
  const { series, cohorts, funnel, latest } = useUsersData()
  if (!latest) return <div className="p-6 text-[hsl(var(--muted))]">Loading…</div>

  const dauMauRatio = ((latest.dau / latest.mau) * 100).toFixed(1)

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Users</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label="DAU"         value={latest.dau.toLocaleString()} />
        <KPICard label="MAU"         value={latest.mau.toLocaleString()}      accentColor="border-blue-500" />
        <KPICard label="DAU/MAU"     value={`${dauMauRatio}%`}                accentColor="border-purple-500" />
        <KPICard label="New Users"   value={latest.newUsers.toLocaleString()}  accentColor="border-amber-500" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DAUChart data={series} />
        <FunnelChart steps={funnel} />
        <div className="lg:col-span-2"><CohortHeatmap cohorts={cohorts} /></div>
      </div>
    </div>
  )
}
```

- [ ] **Step 7: Verify**

```bash
npm run dev
```
Navigate to `/users`. Expected: DAU/MAU/ratio cards, dual-axis DAU/MAU chart, conversion funnel bars, cohort heatmap with color intensity.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: implement Users page with DAU/MAU chart, cohort heatmap, and funnel"
```

---

## Task 10: Geography page

**Files:**
- Create: `src/features/geography/store.ts`
- Create: `src/features/geography/hooks/useGeoData.ts`
- Create: `src/features/geography/components/WorldMap.tsx`
- Create: `src/features/geography/components/CountryTable.tsx`
- Create: `src/features/geography/components/DrillDownPanel.tsx`
- Modify: `src/features/geography/GeographyPage.tsx`

- [ ] **Step 1: Add Leaflet CSS to index.html**

In `index.html`, add inside `<head>`:
```html
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
```

- [ ] **Step 2: Create Geography store**

Create `src/features/geography/store.ts`:
```ts
import { create } from 'zustand'
import type { GeoDataPoint } from '@/data/types'

type GeoView = 'users' | 'revenue'

interface GeoStore {
  data: GeoDataPoint[]
  view: GeoView
  selected: GeoDataPoint | null
  setData: (d: GeoDataPoint[]) => void
  setView: (v: GeoView) => void
  setSelected: (d: GeoDataPoint | null) => void
}

export const useGeoStore = create<GeoStore>((set) => ({
  data: [], view: 'users', selected: null,
  setData: (data) => set({ data }),
  setView: (view) => set({ view }),
  setSelected: (selected) => set({ selected }),
}))
```

- [ ] **Step 3: Create useGeoData hook**

Create `src/features/geography/hooks/useGeoData.ts`:
```ts
import { useEffect } from 'react'
import { useGlobalFilters } from '@/stores/globalFilters.store'
import { useGeoStore } from '@/features/geography/store'
import { generateGeoData } from '@/data/generators/geography'
import { COMPANY_CONFIGS } from '@/data/seeds/companies'

export function useGeoData() {
  const { preset } = useGlobalFilters()
  const store = useGeoStore()

  useEffect(() => {
    store.setData(generateGeoData(COMPANY_CONFIGS[preset]))
  }, [preset])

  return store
}
```

- [ ] **Step 4: Create WorldMap**

Create `src/features/geography/components/WorldMap.tsx`:
```tsx
import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet'
import type { GeoDataPoint } from '@/data/types'

interface Props {
  data: GeoDataPoint[]
  view: 'users' | 'revenue'
  onCountryClick: (d: GeoDataPoint) => void
}

export function WorldMap({ data, view, onCountryClick }: Props) {
  const max = Math.max(...data.map(d => view === 'users' ? d.users : d.revenue), 1)

  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      minZoom={2}
      maxZoom={5}
      style={{ height: '400px', background: '#0c1a2e' }}
      className="rounded-lg"
      worldCopyJump
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com">CARTO</a>'
      />
      {data.map((d) => {
        const val = view === 'users' ? d.users : d.revenue
        const radius = 6 + (val / max) * 24
        return (
          <CircleMarker
            key={d.countryCode}
            center={[d.lat, d.lng]}
            radius={radius}
            pathOptions={{ color: '#06b6d4', fillColor: '#06b6d4', fillOpacity: 0.5, weight: 1 }}
            eventHandlers={{ click: () => onCountryClick(d) }}
          >
            <Tooltip>
              <strong>{d.country}</strong><br />
              {view === 'users'
                ? `${d.users.toLocaleString()} users`
                : `$${d.revenue.toLocaleString()} revenue`}
            </Tooltip>
          </CircleMarker>
        )
      })}
    </MapContainer>
  )
}
```

- [ ] **Step 5: Create CountryTable**

Create `src/features/geography/components/CountryTable.tsx`:
```tsx
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { GeoDataPoint } from '@/data/types'

type SortKey = 'users' | 'revenue'

export function CountryTable({ data, onRowClick }: { data: GeoDataPoint[], onRowClick: (d: GeoDataPoint) => void }) {
  const [sort, setSort] = useState<SortKey>('users')

  const sorted = [...data].sort((a, b) => b[sort] - a[sort]).slice(0, 15)

  return (
    <Card>
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-medium">Top Countries</CardTitle>
        <div className="flex gap-2 text-xs">
          {(['users', 'revenue'] as SortKey[]).map(k => (
            <button key={k} onClick={() => setSort(k)}
              className={`px-2 py-0.5 rounded ${sort === k ? 'bg-cyan-500 text-white' : 'text-[hsl(var(--muted))]'}`}>
              {k}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="overflow-auto max-h-64">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-[hsl(var(--muted))] border-b border-[hsl(var(--border))]">
              <th className="text-left pb-2">Country</th>
              <th className="text-right pb-2">Users</th>
              <th className="text-right pb-2">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(d => (
              <tr key={d.countryCode} onClick={() => onRowClick(d)}
                className="border-b border-[hsl(var(--border))]/50 hover:bg-[hsl(var(--border))]/30 cursor-pointer">
                <td className="py-1.5">{d.country}</td>
                <td className="py-1.5 text-right">{d.users.toLocaleString()}</td>
                <td className="py-1.5 text-right">${d.revenue.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 6: Create DrillDownPanel**

Create `src/features/geography/components/DrillDownPanel.tsx`:
```tsx
import { faker } from '@faker-js/faker'
import { X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { GeoDataPoint } from '@/data/types'

faker.seed(99)

function getCities(country: GeoDataPoint) {
  faker.seed(country.users)
  return Array.from({ length: 5 }, () => ({
    city: faker.location.city(),
    users: Math.round(country.users * faker.number.float({ min: 0.05, max: 0.3 })),
    revenue: Math.round(country.revenue * faker.number.float({ min: 0.05, max: 0.3 })),
  })).sort((a, b) => b.users - a.users)
}

export function DrillDownPanel({ country, onClose }: { country: GeoDataPoint, onClose: () => void }) {
  const cities = getCities(country)

  return (
    <Card>
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-medium">{country.country} — City Breakdown</CardTitle>
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onClose}><X size={14} /></Button>
      </CardHeader>
      <CardContent>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-[hsl(var(--muted))] border-b border-[hsl(var(--border))]">
              <th className="text-left pb-2">City</th>
              <th className="text-right pb-2">Users</th>
              <th className="text-right pb-2">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {cities.map(c => (
              <tr key={c.city} className="border-b border-[hsl(var(--border))]/50">
                <td className="py-1.5">{c.city}</td>
                <td className="py-1.5 text-right">{c.users.toLocaleString()}</td>
                <td className="py-1.5 text-right">${c.revenue.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 7: Wire up GeographyPage**

Replace `src/features/geography/GeographyPage.tsx`:
```tsx
import { WorldMap } from './components/WorldMap'
import { CountryTable } from './components/CountryTable'
import { DrillDownPanel } from './components/DrillDownPanel'
import { useGeoData } from './hooks/useGeoData'
import { Button } from '@/components/ui/button'

export function GeographyPage() {
  const { data, view, selected, setView, setSelected } = useGeoData()

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Geography</h1>
        <div className="flex gap-2">
          {(['users', 'revenue'] as const).map(v => (
            <Button key={v} size="sm" variant={view === v ? 'default' : 'outline'}
              onClick={() => setView(v)} className={view === v ? 'bg-cyan-500 hover:bg-cyan-600' : ''}>
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </Button>
          ))}
        </div>
      </div>
      <WorldMap data={data} view={view} onCountryClick={setSelected} />
      {selected
        ? <DrillDownPanel country={selected} onClose={() => setSelected(null)} />
        : <CountryTable data={data} onRowClick={setSelected} />
      }
    </div>
  )
}
```

- [ ] **Step 8: Verify**

```bash
npm run dev
```
Navigate to `/geography`. Expected: dark tile map renders with cyan circles sized by user count. Clicking a circle or table row shows the city drill-down panel. Toggle between users/revenue switches circle sizes.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: implement Geography page with Leaflet choropleth map and drill-down"
```

---

## Task 11: Forecast page

**Files:**
- Create: `src/features/forecast/store.ts`
- Create: `src/features/forecast/hooks/useForecast.ts`
- Create: `src/features/forecast/components/ForecastChart.tsx`
- Create: `src/features/forecast/components/InsightCard.tsx`
- Modify: `src/features/forecast/ForecastPage.tsx`

- [ ] **Step 1: Create Forecast store**

Create `src/features/forecast/store.ts`:
```ts
import { create } from 'zustand'
import type { DataPoint } from '@/data/types'

interface ForecastStore {
  actual: DataPoint[]
  projected: DataPoint[]
  upperBand: DataPoint[]
  lowerBand: DataPoint[]
  setAll: (actual: DataPoint[], projected: DataPoint[], upper: DataPoint[], lower: DataPoint[]) => void
}

export const useForecastStore = create<ForecastStore>((set) => ({
  actual: [], projected: [], upperBand: [], lowerBand: [],
  setAll: (actual, projected, upperBand, lowerBand) => set({ actual, projected, upperBand, lowerBand }),
}))
```

- [ ] **Step 2: Create useForecast hook with linear regression**

Create `src/features/forecast/hooks/useForecast.ts`:
```ts
import { useEffect } from 'react'
import { format, addDays } from 'date-fns'
import { useGlobalFilters } from '@/stores/globalFilters.store'
import { useForecastStore } from '@/features/forecast/store'
import { generateDailyRevenue } from '@/data/generators/revenue'
import { COMPANY_CONFIGS } from '@/data/seeds/companies'
import type { DataPoint } from '@/data/types'

function linearRegression(points: { x: number; y: number }[]) {
  const n = points.length
  const sumX  = points.reduce((s, p) => s + p.x, 0)
  const sumY  = points.reduce((s, p) => s + p.y, 0)
  const sumXY = points.reduce((s, p) => s + p.x * p.y, 0)
  const sumX2 = points.reduce((s, p) => s + p.x * p.x, 0)
  const slope     = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX)
  const intercept = (sumY - slope * sumX) / n
  return { slope, intercept }
}

function stdDev(values: number[]) {
  const mean = values.reduce((s, v) => s + v, 0) / values.length
  return Math.sqrt(values.reduce((s, v) => s + (v - mean) ** 2, 0) / values.length)
}

export function useForecast() {
  const { preset } = useGlobalFilters()
  const { actual, projected, upperBand, lowerBand, setAll } = useForecastStore()

  useEffect(() => {
    const config = COMPANY_CONFIGS[preset]
    const daily  = generateDailyRevenue(config, 90)

    const points = daily.map((d, i) => ({ x: i, y: d.mrr }))
    const { slope, intercept } = linearRegression(points)
    const residuals = points.map(p => p.y - (intercept + slope * p.x))
    const sigma = stdDev(residuals)

    const actualPoints: DataPoint[]  = daily.map(d => ({ date: d.date, value: d.mrr }))
    const projectedPoints: DataPoint[] = []
    const upperPoints: DataPoint[]   = []
    const lowerPoints: DataPoint[]   = []

    for (let i = 1; i <= 90; i++) {
      const date = format(addDays(new Date(), i), 'yyyy-MM-dd')
      const x    = daily.length + i
      const pred = Math.round(intercept + slope * x)
      projectedPoints.push({ date, value: pred })
      upperPoints.push({ date, value: Math.round(pred + sigma) })
      lowerPoints.push({ date, value: Math.max(0, Math.round(pred - sigma)) })
    }

    setAll(actualPoints, projectedPoints, upperPoints, lowerPoints)
  }, [preset, setAll])

  const p30 = projected[29]?.value  ?? 0
  const p60 = projected[59]?.value  ?? 0
  const p90 = projected[89]?.value  ?? 0

  return { actual, projected, upperBand, lowerBand, p30, p60, p90 }
}
```

- [ ] **Step 3: Create ForecastChart**

Create `src/features/forecast/components/ForecastChart.tsx`:
```tsx
import { ComposedChart, Line, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { format, parseISO } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { DataPoint } from '@/data/types'

interface Props {
  actual: DataPoint[]
  projected: DataPoint[]
  upperBand: DataPoint[]
  lowerBand: DataPoint[]
}

export function ForecastChart({ actual, projected, upperBand, lowerBand }: Props) {
  const combined = [
    ...actual.map(d => ({ date: d.date, actual: d.value, projected: undefined, upper: undefined, lower: undefined })),
    ...projected.map((d, i) => ({ date: d.date, actual: undefined, projected: d.value, upper: upperBand[i]?.value, lower: lowerBand[i]?.value })),
  ]

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">90-Day Revenue Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={combined}>
            <XAxis dataKey="date" tickFormatter={(d) => format(parseISO(d), 'MMM d')} tick={{ fontSize: 10 }} tickLine={false} axisLine={false} interval={14} />
            <YAxis tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={45} />
            <Tooltip
              formatter={(v: number, name: string) => v ? [`$${v.toLocaleString()}`, name] : [null, null]}
              labelFormatter={(l) => format(parseISO(l as string), 'MMM d, yyyy')}
              contentStyle={{ background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 8 }}
            />
            <ReferenceLine x={actual[actual.length - 1]?.date} stroke="hsl(var(--muted))" strokeDasharray="3 3" label={{ value: 'Today', fontSize: 10, fill: 'hsl(var(--muted))' }} />
            <Area dataKey="upper" fill="#06b6d4" fillOpacity={0.08} stroke="none" name="Upper band" />
            <Area dataKey="lower" fill="hsl(var(--background))" stroke="none" name="Lower band" />
            <Line type="monotone" dataKey="actual"    name="Actual"    stroke="#06b6d4" strokeWidth={2} dot={false} connectNulls={false} />
            <Line type="monotone" dataKey="projected" name="Projected" stroke="#06b6d4" strokeWidth={1.5} dot={false} strokeDasharray="5 3" connectNulls={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 4: Create InsightCard**

Create `src/features/forecast/components/InsightCard.tsx`:
```tsx
import { Card, CardContent } from '@/components/ui/card'

interface Props { label: string; value: number; days: number }

export function InsightCard({ label, value, days }: Props) {
  return (
    <Card className="border-l-4 border-cyan-500">
      <CardContent className="pt-4 pb-3 px-4">
        <p className="text-xs text-[hsl(var(--muted))] uppercase tracking-wide mb-1">{label}</p>
        <p className="text-2xl font-bold">${(value / 1000).toFixed(1)}k</p>
        <p className="text-xs text-[hsl(var(--muted))] mt-1">Projected MRR in {days} days</p>
      </CardContent>
    </Card>
  )
}
```

- [ ] **Step 5: Wire up ForecastPage**

Replace `src/features/forecast/ForecastPage.tsx`:
```tsx
import { ForecastChart } from './components/ForecastChart'
import { InsightCard } from './components/InsightCard'
import { useForecast } from './hooks/useForecast'

export function ForecastPage() {
  const { actual, projected, upperBand, lowerBand, p30, p60, p90 } = useForecast()

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Forecast</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <InsightCard label="30-Day Projection" value={p30} days={30} />
        <InsightCard label="60-Day Projection" value={p60} days={60} />
        <InsightCard label="90-Day Projection" value={p90} days={90} />
      </div>
      <ForecastChart actual={actual} projected={projected} upperBand={upperBand} lowerBand={lowerBand} />
    </div>
  )
}
```

- [ ] **Step 6: Verify**

```bash
npm run dev
```
Navigate to `/forecast`. Expected: 3 insight cards with projected MRR values. Chart shows 90 days of actual (solid cyan) + 90 days projected (dashed) with a subtle confidence band. "Today" reference line separates actual from forecast.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: implement Forecast page with linear regression and confidence band"
```

---

## Task 12: Export — Excel and PDF

**Files:**
- Create: `src/components/shared/ExportButton.tsx`
- Create: `src/lib/export.ts`
- Modify: `src/components/layout/TopBar.tsx`

- [ ] **Step 1: Create export utilities**

Create `src/lib/export.ts`:
```ts
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export function exportToExcel(data: Record<string, unknown>[], filename: string) {
  const ws = XLSX.utils.json_to_sheet(data)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Data')
  XLSX.writeFile(wb, `${filename}.xlsx`)
}

export async function exportToPDF(elementId: string, filename: string) {
  const el = document.getElementById(elementId)
  if (!el) return

  const canvas = await html2canvas(el, { backgroundColor: null, scale: 2 })
  const imgData = canvas.toDataURL('image/png')

  const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [canvas.width / 2, canvas.height / 2] })
  pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2)
  pdf.save(`${filename}.pdf`)
}
```

- [ ] **Step 2: Create ExportButton**

Create `src/components/shared/ExportButton.tsx`:
```tsx
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useRevenueStore } from '@/features/revenue/store'
import { exportToExcel, exportToPDF } from '@/lib/export'

export function ExportButton() {
  const { series } = useRevenueStore()

  const handleExcel = () => {
    const rows = series.map(d => ({
      Date:        d.date,
      MRR:         d.mrr,
      ARR:         d.arr,
      'New MRR':   d.newMrr,
      'Churned MRR': d.churnedMrr,
      ARPU:        d.arpu,
      Customers:   d.customers,
    }))
    exportToExcel(rows, `revenue-export-${new Date().toISOString().slice(0, 10)}`)
  }

  const handlePDF = () => {
    exportToPDF('main-content', `dashboard-export-${new Date().toISOString().slice(0, 10)}`)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs">
          <Download size={13} /> Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleExcel}>Export Excel (.xlsx)</DropdownMenuItem>
        <DropdownMenuItem onClick={handlePDF}>Export PDF (.pdf)</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

- [ ] **Step 3: Add `id="main-content"` to the main element**

In `src/components/layout/AppShell.tsx`, change:
```tsx
<main className="flex-1 overflow-auto pb-16 md:pb-0">
```
to:
```tsx
<main id="main-content" className="flex-1 overflow-auto pb-16 md:pb-0">
```

- [ ] **Step 4: Add ExportButton to TopBar**

In `src/components/layout/TopBar.tsx`:
```tsx
import { CompanyPresetSelector } from '@/components/shared/CompanyPreset'
import { LiveBadge } from '@/components/shared/LiveBadge'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { ExportButton } from '@/components/shared/ExportButton'

export function TopBar() {
  return (
    <header className="h-12 flex items-center px-4 border-b border-[hsl(var(--border))] bg-[hsl(var(--surface))] gap-3 shrink-0">
      <CompanyPresetSelector />
      <div className="flex-1" />
      <LiveBadge />
      <ExportButton />
      <ThemeToggle />
    </header>
  )
}
```

- [ ] **Step 5: Verify**

```bash
npm run dev
```
Expected: Export button appears in TopBar. Clicking "Export Excel" downloads a `.xlsx` with revenue data. Clicking "Export PDF" downloads a `.pdf` screenshot of the current page.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add Excel and PDF export via SheetJS and jsPDF"
```

---

## Task 13: Framer Motion animations

**Files:**
- Create: `src/components/shared/PageTransition.tsx`
- Modify: `src/components/layout/AppShell.tsx`
- Modify: `src/features/overview/OverviewPage.tsx` (pattern to follow for all pages)

- [ ] **Step 1: Create PageTransition wrapper**

Create `src/components/shared/PageTransition.tsx`:
```tsx
import { motion } from 'framer-motion'

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
```

- [ ] **Step 2: Wrap each page with PageTransition**

In each `*Page.tsx` file (`OverviewPage`, `RevenuePage`, `UsersPage`, `GeographyPage`, `ForecastPage`), wrap the outermost `<div>` with `<PageTransition>`:

```tsx
import { PageTransition } from '@/components/shared/PageTransition'

export function OverviewPage() {
  // ...
  return (
    <PageTransition>
      <div className="p-6 space-y-6">
        {/* existing content */}
      </div>
    </PageTransition>
  )
}
```

Apply the same pattern to all 5 page files.

- [ ] **Step 3: Animate KPI cards stagger**

In `src/features/overview/OverviewPage.tsx`, wrap the KPI grid:
```tsx
import { motion } from 'framer-motion'

// Inside return, replace the KPI grid div:
<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
  {[
    { label: 'MRR',       value: `$${(latest.mrr/1000).toFixed(1)}k`,  change: mrrChange },
    { label: 'ARR',       value: `$${(latest.arr/1000).toFixed(0)}k`,  accentColor: 'border-blue-500' },
    { label: 'Customers', value: latest.customers.toLocaleString(),     accentColor: 'border-amber-500' },
    { label: 'ARPU',      value: `$${latest.arpu}`,                    accentColor: 'border-purple-500' },
  ].map((props, i) => (
    <motion.div
      key={props.label}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.07, duration: 0.3 }}
    >
      <KPICard {...props} />
    </motion.div>
  ))}
</div>
```

- [ ] **Step 4: Verify**

```bash
npm run dev
```
Expected: pages fade in on navigation, KPI cards animate in with a stagger when Overview loads.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add Framer Motion page transitions and KPI card stagger animations"
```

---

## Task 14: README and Vercel deploy

**Files:**
- Create: `README.md`
- Create: `vercel.json`

- [ ] **Step 1: Create README**

Create `README.md`:
```markdown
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
| Build | Vite 5 + React 18 + TypeScript (strict) |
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
```

- [ ] **Step 2: Create vercel.json for SPA routing**

Create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

- [ ] **Step 3: Final type check and build**

```bash
npx tsc --noEmit && npm run build
```
Expected: no TypeScript errors, build succeeds and outputs to `dist/`.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: add README with dataset docs and vercel.json for SPA routing"
```

- [ ] **Step 5: Deploy to Vercel**

```bash
npm i -g vercel   # if not already installed
vercel --prod
```
Expected: deployment URL printed. Open it and verify all 5 pages load, charts render, and the LIVE badge pulses.

---

## Self-Review Checklist

- ✅ **Spec coverage:** All 5 pages implemented (Overview, Revenue, Users, Geography, Forecast). All MVP differentials covered (map, forecast, export). Real-time LIVE badge. Dark/light theme. Period comparison on Revenue KPIs. Responsive mobile layout.
- ✅ **No placeholders:** Every step contains actual code or exact commands.
- ✅ **Type consistency:** `DataPoint`, `RevenueDataPoint`, `UsersDataPoint`, `GeoDataPoint`, `ActivityEvent`, `CohortRow`, `FunnelStep`, `CompanyPreset`, `CompanyConfig` all defined in `src/data/types.ts` and referenced consistently across tasks.
- ✅ **24 months README note:** Documented in Task 14 README.
- ✅ **Simulator integration:** Started in Task 5 (`simulator.start()` in `main.tsx`), subscribed in Overview hook, pause/resume via LiveBadge.
- ✅ **Export:** SheetJS + jsPDF wired in Task 12, ExportButton in TopBar.
- ✅ **Geography drill-down:** WorldMap click + CountryTable row click both open DrillDownPanel.
- ✅ **Forecast confidence band:** `upperBand` / `lowerBand` computed at ±1σ in `useForecast.ts`.

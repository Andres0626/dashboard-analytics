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
  monthlyGrowthRate: number
  churnRate: number
  dau: number
  mau: number
}

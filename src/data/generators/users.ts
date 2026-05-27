import { faker } from '@faker-js/faker'
import { subMonths, format } from 'date-fns'
import type { UsersDataPoint, CohortRow, FunnelStep, CompanyConfig } from '@/data/types'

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

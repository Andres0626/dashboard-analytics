import { faker } from '@faker-js/faker'
import { subMonths, format, addDays } from 'date-fns'
import type { RevenueDataPoint, CompanyConfig } from '@/data/types'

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

import type { RevenueDataPoint } from '@/data/types'

export function usePeriodComparison(current: RevenueDataPoint[], previous: RevenueDataPoint[]) {
  const avg = (arr: RevenueDataPoint[], key: keyof RevenueDataPoint) =>
    arr.length ? arr.reduce((s, d) => s + (d[key] as number), 0) / arr.length : 0

  const pctChange = (curr: number, prev: number) =>
    prev === 0 ? 0 : ((curr - prev) / prev) * 100

  return {
    mrrChange:   pctChange(avg(current, 'mrr'),        avg(previous, 'mrr')),
    churnChange: pctChange(avg(current, 'churnedMrr'), avg(previous, 'churnedMrr')),
    arrChange:   pctChange(avg(current, 'arr'),        avg(previous, 'arr')),
    arpuChange:  pctChange(avg(current, 'arpu'),       avg(previous, 'arpu')),
  }
}

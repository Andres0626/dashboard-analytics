import { useEffect } from 'react'
import { isWithinInterval, parseISO } from 'date-fns'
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

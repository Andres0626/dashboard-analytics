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
    if (useOverviewStore.getState().events.length === 0) {
      generateEvents(15).forEach(e => pushEvent(e))
    }
  }, [preset, dateRange, setSeries, pushEvent])

  useEffect(() => {
    const unsubscribe = simulator.subscribe(() => pushEvent(generateLiveEvent()))
    return () => { unsubscribe() }
  }, [pushEvent])

  const latest = series[series.length - 1]
  const previous = series[series.length - 2]
  const mrrChange = latest && previous
    ? ((latest.mrr - previous.mrr) / previous.mrr) * 100
    : 0

  return { series, events, latest, mrrChange }
}

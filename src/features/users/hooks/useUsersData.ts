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

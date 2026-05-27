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
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset])

  return store
}

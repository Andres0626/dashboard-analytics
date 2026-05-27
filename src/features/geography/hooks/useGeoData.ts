import { useEffect } from 'react'
import { useGlobalFilters } from '@/stores/globalFilters.store'
import { useGeoStore } from '@/features/geography/store'
import { generateGeoData } from '@/data/generators/geography'
import { COMPANY_CONFIGS } from '@/data/seeds/companies'

export function useGeoData() {
  const { preset } = useGlobalFilters()
  const data = useGeoStore(s => s.data)
  const view = useGeoStore(s => s.view)
  const selected = useGeoStore(s => s.selected)
  const setData = useGeoStore(s => s.setData)
  const setView = useGeoStore(s => s.setView)
  const setSelected = useGeoStore(s => s.setSelected)

  useEffect(() => {
    setData(generateGeoData(COMPANY_CONFIGS[preset]))
  }, [preset, setData])

  return { data, view, selected, setData, setView, setSelected }
}

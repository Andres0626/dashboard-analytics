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

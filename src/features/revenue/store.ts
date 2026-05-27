import { create } from 'zustand'
import type { RevenueDataPoint } from '@/data/types'

interface RevenueStore {
  series: RevenueDataPoint[]
  setSeries: (s: RevenueDataPoint[]) => void
  pushPoint: (p: RevenueDataPoint) => void
}

export const useRevenueStore = create<RevenueStore>((set) => ({
  series: [],
  setSeries: (series) => set({ series }),
  pushPoint: (p) => set((state) => ({ series: [...state.series, p] })),
}))

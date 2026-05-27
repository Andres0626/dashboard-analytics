import { create } from 'zustand'
import type { RevenueDataPoint, ActivityEvent } from '@/data/types'

interface OverviewStore {
  series: RevenueDataPoint[]
  events: ActivityEvent[]
  setSeries: (s: RevenueDataPoint[]) => void
  pushEvent: (e: ActivityEvent) => void
}

export const useOverviewStore = create<OverviewStore>((set) => ({
  series: [],
  events: [],
  setSeries: (series) => set({ series }),
  pushEvent: (e) => set((state) => ({
    events: [e, ...state.events].slice(0, 20)
  })),
}))

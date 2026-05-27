import { create } from 'zustand'
import type { GeoDataPoint } from '@/data/types'

type GeoView = 'users' | 'revenue'

interface GeoStore {
  data: GeoDataPoint[]
  view: GeoView
  selected: GeoDataPoint | null
  setData: (d: GeoDataPoint[]) => void
  setView: (v: GeoView) => void
  setSelected: (d: GeoDataPoint | null) => void
}

export const useGeoStore = create<GeoStore>((set) => ({
  data: [], view: 'users', selected: null,
  setData: (data) => set({ data }),
  setView: (view) => set({ view }),
  setSelected: (selected) => set({ selected }),
}))

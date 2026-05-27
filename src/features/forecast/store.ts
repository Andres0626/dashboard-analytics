import { create } from 'zustand'
import type { DataPoint } from '@/data/types'

interface ForecastStore {
  actual: DataPoint[]
  projected: DataPoint[]
  upperBand: DataPoint[]
  lowerBand: DataPoint[]
  setAll: (actual: DataPoint[], projected: DataPoint[], upper: DataPoint[], lower: DataPoint[]) => void
}

export const useForecastStore = create<ForecastStore>((set) => ({
  actual: [], projected: [], upperBand: [], lowerBand: [],
  setAll: (actual, projected, upperBand, lowerBand) => set({ actual, projected, upperBand, lowerBand }),
}))

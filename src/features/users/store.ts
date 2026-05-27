import { create } from 'zustand'
import type { UsersDataPoint, CohortRow, FunnelStep } from '@/data/types'

interface UsersStore {
  series: UsersDataPoint[]
  cohorts: CohortRow[]
  funnel: FunnelStep[]
  setSeries: (s: UsersDataPoint[]) => void
  setCohorts: (c: CohortRow[]) => void
  setFunnel: (f: FunnelStep[]) => void
}

export const useUsersStore = create<UsersStore>((set) => ({
  series: [], cohorts: [], funnel: [],
  setSeries: (series) => set({ series }),
  setCohorts: (cohorts) => set({ cohorts }),
  setFunnel: (funnel) => set({ funnel }),
}))

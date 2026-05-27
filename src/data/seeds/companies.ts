import type { CompanyConfig, CompanyPreset } from '@/data/types'

export const COMPANY_CONFIGS: Record<CompanyPreset, CompanyConfig> = {
  startup: {
    name: 'Acme SaaS (Startup)',
    baseMrr: 15_000,
    monthlyGrowthRate: 0.12,
    churnRate: 0.035,
    dau: 420,
    mau: 2_800,
  },
  scaleup: {
    name: 'Acme SaaS (Scaleup)',
    baseMrr: 120_000,
    monthlyGrowthRate: 0.07,
    churnRate: 0.02,
    dau: 3_400,
    mau: 18_000,
  },
  enterprise: {
    name: 'Acme SaaS (Enterprise)',
    baseMrr: 800_000,
    monthlyGrowthRate: 0.03,
    churnRate: 0.008,
    dau: 22_000,
    mau: 95_000,
  },
}

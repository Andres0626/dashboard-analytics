import { KPICard } from '@/components/shared/KPICard'
import { MRRChart } from './components/MRRChart'
import { ChurnChart } from './components/ChurnChart'
import { RevenueDonut } from './components/RevenueDonut'
import { useRevenueData } from './hooks/useRevenueData'
import { PageTransition } from '@/components/shared/PageTransition'

export function RevenuePage() {
  const { series, latest, comparison } = useRevenueData()
  if (!latest) return <div className="p-6 text-[hsl(var(--muted))]">Loading…</div>

  return (
    <PageTransition>
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold">Revenue</h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard label="MRR"   value={`$${(latest.mrr/1000).toFixed(1)}k`}        change={comparison.mrrChange} />
          <KPICard label="ARR"   value={`$${(latest.arr/1000).toFixed(0)}k`}        change={comparison.arrChange}  accentColor="border-blue-500" />
          <KPICard label="ARPU"  value={`$${latest.arpu}`}                           change={comparison.arpuChange} accentColor="border-purple-500" />
          <KPICard label="Churn" value={`$${(latest.churnedMrr/1000).toFixed(1)}k`} change={comparison.churnChange} accentColor="border-red-500" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <MRRChart data={series} />
          <ChurnChart data={series} />
          <RevenueDonut latest={latest} />
        </div>
      </div>
    </PageTransition>
  )
}

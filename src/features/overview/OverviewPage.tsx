import { KPICard } from '@/components/shared/KPICard'
import { SummaryChart } from './components/SummaryChart'
import { ActivityFeed } from './components/ActivityFeed'
import { useOverviewData } from './hooks/useOverviewData'

export function OverviewPage() {
  const { series, events, latest, mrrChange } = useOverviewData()

  if (!latest) return <div className="p-6 text-[hsl(var(--muted))]">Loading…</div>

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Overview</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label="MRR"       value={`$${(latest.mrr / 1000).toFixed(1)}k`} change={mrrChange} />
        <KPICard label="ARR"       value={`$${(latest.arr / 1000).toFixed(0)}k`} accentColor="border-blue-500" />
        <KPICard label="Customers" value={latest.customers.toLocaleString()}      accentColor="border-amber-500" />
        <KPICard label="ARPU"      value={`$${latest.arpu}`}                      accentColor="border-purple-500" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SummaryChart data={series} />
        <ActivityFeed events={events} />
      </div>
    </div>
  )
}

import { KPICard } from '@/components/shared/KPICard'
import { DAUChart } from './components/DAUChart'
import { CohortHeatmap } from './components/CohortHeatmap'
import { FunnelChart } from './components/FunnelChart'
import { useUsersData } from './hooks/useUsersData'
import { PageTransition } from '@/components/shared/PageTransition'

export function UsersPage() {
  const { series, cohorts, funnel, latest } = useUsersData()
  if (!latest) return <div className="p-6 text-[hsl(var(--muted))]">Loading…</div>

  const dauMauRatio = ((latest.dau / latest.mau) * 100).toFixed(1)

  return (
    <PageTransition>
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold">Users</h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard label="DAU"       value={latest.dau.toLocaleString()} />
          <KPICard label="MAU"       value={latest.mau.toLocaleString()}        accentColor="border-blue-500" />
          <KPICard label="DAU/MAU"   value={`${dauMauRatio}%`}                  accentColor="border-purple-500" />
          <KPICard label="New Users" value={latest.newUsers.toLocaleString()}   accentColor="border-amber-500" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DAUChart data={series} />
          <FunnelChart steps={funnel} />
          <div className="lg:col-span-2"><CohortHeatmap cohorts={cohorts} /></div>
        </div>
      </div>
    </PageTransition>
  )
}

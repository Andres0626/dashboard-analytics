import { motion } from 'framer-motion'
import { KPICard } from '@/components/shared/KPICard'
import { SummaryChart } from './components/SummaryChart'
import { ActivityFeed } from './components/ActivityFeed'
import { useOverviewData } from './hooks/useOverviewData'
import { PageTransition } from '@/components/shared/PageTransition'

export function OverviewPage() {
  const { series, events, latest, mrrChange } = useOverviewData()

  if (!latest) return <div className="p-6 text-[hsl(var(--muted))]">Loading…</div>

  return (
    <PageTransition>
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold">Overview</h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'MRR',       value: `$${(latest.mrr / 1000).toFixed(1)}k`, change: mrrChange },
            { label: 'ARR',       value: `$${(latest.arr / 1000).toFixed(0)}k`, accentColor: 'border-blue-500' as const },
            { label: 'Customers', value: latest.customers.toLocaleString(),      accentColor: 'border-amber-500' as const },
            { label: 'ARPU',      value: `$${latest.arpu}`,                     accentColor: 'border-purple-500' as const },
          ].map((props, i) => (
            <motion.div
              key={props.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.3 }}
            >
              <KPICard {...props} />
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <SummaryChart data={series} />
          <ActivityFeed events={events} />
        </div>
      </div>
    </PageTransition>
  )
}

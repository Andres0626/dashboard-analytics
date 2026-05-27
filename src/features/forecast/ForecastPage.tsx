import { ForecastChart } from './components/ForecastChart'
import { InsightCard } from './components/InsightCard'
import { useForecast } from './hooks/useForecast'
import { PageTransition } from '@/components/shared/PageTransition'

export function ForecastPage() {
  const { actual, projected, upperBand, lowerBand, p30, p60, p90 } = useForecast()

  if (actual.length === 0) return <div className="p-6 text-[hsl(var(--muted))]">Loading…</div>

  return (
    <PageTransition>
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold">Forecast</h1>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <InsightCard label="30-Day Projection" value={p30} days={30} />
          <InsightCard label="60-Day Projection" value={p60} days={60} />
          <InsightCard label="90-Day Projection" value={p90} days={90} />
        </div>
        <ForecastChart actual={actual} projected={projected} upperBand={upperBand} lowerBand={lowerBand} />
      </div>
    </PageTransition>
  )
}

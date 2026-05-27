import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { CohortRow } from '@/data/types'

function cellColor(pct: number) {
  if (pct >= 80) return 'bg-cyan-500'
  if (pct >= 60) return 'bg-cyan-600/70'
  if (pct >= 40) return 'bg-cyan-700/50'
  if (pct >= 20) return 'bg-cyan-800/40'
  return 'bg-[hsl(var(--border))]'
}

export function CohortHeatmap({ cohorts }: { cohorts: CohortRow[] }) {
  const maxCols = Math.max(...cohorts.map(c => c.retention.length))

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Retention Cohorts</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="text-xs border-separate border-spacing-0.5">
          <thead>
            <tr>
              <th className="text-left text-[hsl(var(--muted))] font-normal pr-3 pb-1 whitespace-nowrap">Cohort</th>
              {Array.from({ length: maxCols }, (_, i) => (
                <th key={i} className="text-[hsl(var(--muted))] font-normal w-8 text-center pb-1">M{i}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cohorts.map((row) => (
              <tr key={row.cohortMonth}>
                <td className="text-[hsl(var(--muted))] pr-3 whitespace-nowrap py-0.5">{row.cohortMonth}</td>
                {row.retention.map((pct, i) => (
                  <td key={i} className={cn('w-8 h-7 rounded text-center font-medium', cellColor(pct))} style={{ color: pct >= 40 ? 'white' : 'hsl(var(--muted))' }}>
                    {pct}%
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}

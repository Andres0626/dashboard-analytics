import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { FunnelStep } from '@/data/types'

export function FunnelChart({ steps }: { steps: FunnelStep[] }) {
  const max = steps[0]?.value ?? 1

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Conversion Funnel</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {steps.map((step, i) => {
          const pct = (step.value / max) * 100
          const conversion = i > 0 ? ((step.value / steps[i-1].value) * 100).toFixed(1) : null
          return (
            <div key={step.name}>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium">{step.name}</span>
                <span className="text-[hsl(var(--muted))]">
                  {step.value.toLocaleString()}
                  {conversion && <span className="ml-2 text-cyan-400">{conversion}%</span>}
                </span>
              </div>
              <div className="h-6 bg-[hsl(var(--border))] rounded overflow-hidden">
                <div className="h-full bg-cyan-500 rounded transition-all duration-500" style={{ width: `${pct}%` }} />
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

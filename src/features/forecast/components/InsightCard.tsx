import { Card, CardContent } from '@/components/ui/card'

interface Props { label: string; value: number; days: number }

export function InsightCard({ label, value, days }: Props) {
  return (
    <Card className="border-l-4 border-cyan-500">
      <CardContent className="pt-4 pb-3 px-4">
        <p className="text-xs text-[hsl(var(--muted))] uppercase tracking-wide mb-1">{label}</p>
        <p className="text-2xl font-bold">${(value / 1000).toFixed(1)}k</p>
        <p className="text-xs text-[hsl(var(--muted))] mt-1">Projected MRR in {days} days</p>
      </CardContent>
    </Card>
  )
}

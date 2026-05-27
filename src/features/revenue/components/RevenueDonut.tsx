import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { RevenueDataPoint } from '@/data/types'

const TIERS = [
  { name: 'Starter',    share: 0.25, color: '#06b6d4' },
  { name: 'Pro',        share: 0.45, color: '#3b82f6' },
  { name: 'Enterprise', share: 0.30, color: '#6366f1' },
]

export function RevenueDonut({ latest }: { latest?: RevenueDataPoint }) {
  if (!latest) return null
  const data = TIERS.map(t => ({ name: t.name, value: Math.round(latest.mrr * t.share), color: t.color }))

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">MRR by Plan Tier</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={3}>
              {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
            </Pie>
            <Tooltip formatter={(v: unknown) => [`$${(v as number).toLocaleString()}`, '']} contentStyle={{ background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { format, parseISO } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { RevenueDataPoint } from '@/data/types'

export function ChurnChart({ data }: { data: RevenueDataPoint[] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">New vs Churned MRR</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data}>
            <XAxis dataKey="date" tickFormatter={(d) => format(parseISO(d as string), 'MMM')} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tickFormatter={(v) => `$${((v as number)/1000).toFixed(0)}k`} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={45} />
            <Tooltip
              formatter={(v: unknown, name: unknown) => [`$${(v as number).toLocaleString()}`, String(name ?? '')]}
              contentStyle={{ background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 8 }}
            />
            <Legend />
            <Bar dataKey="newMrr"     name="New MRR"     fill="#06b6d4" radius={[3,3,0,0]} />
            <Bar dataKey="churnedMrr" name="Churned MRR" fill="#ef4444" radius={[3,3,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

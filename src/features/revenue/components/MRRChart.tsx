import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { format, parseISO } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { RevenueDataPoint } from '@/data/types'

export function MRRChart({ data }: { data: RevenueDataPoint[] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">MRR & New MRR</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data}>
            <XAxis dataKey="date" tickFormatter={(d) => format(parseISO(d as string), 'MMM')} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tickFormatter={(v) => `$${((v as number)/1000).toFixed(0)}k`} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={45} />
            <Tooltip
              formatter={(v: unknown, name: unknown) => [`$${(v as number).toLocaleString()}`, String(name ?? '')]}
              labelFormatter={(l) => format(parseISO(l as string), 'MMM yyyy')}
              contentStyle={{ background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 8 }}
            />
            <Legend />
            <Line type="monotone" dataKey="mrr"    name="MRR"     stroke="#06b6d4" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="newMrr" name="New MRR" stroke="#3b82f6" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

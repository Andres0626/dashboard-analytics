import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { format, parseISO } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { UsersDataPoint } from '@/data/types'

export function DAUChart({ data }: { data: UsersDataPoint[] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">DAU / MAU</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data}>
            <XAxis dataKey="date" tickFormatter={(d) => format(parseISO(d as string), 'MMM')} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis yAxisId="left"  tickFormatter={(v) => (v as number) >= 1000 ? `${((v as number)/1000).toFixed(0)}k` : String(v)} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={40} />
            <YAxis yAxisId="right" orientation="right" tickFormatter={(v) => (v as number) >= 1000 ? `${((v as number)/1000).toFixed(0)}k` : String(v)} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={40} />
            <Tooltip contentStyle={{ background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
            <Legend />
            <Line yAxisId="left"  type="monotone" dataKey="dau" name="DAU" stroke="#06b6d4" strokeWidth={2} dot={false} />
            <Line yAxisId="right" type="monotone" dataKey="mau" name="MAU" stroke="#3b82f6" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

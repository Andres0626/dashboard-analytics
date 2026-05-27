import { ComposedChart, Line, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { format, parseISO } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { DataPoint } from '@/data/types'

interface CombinedPoint {
  date: string
  actual?: number
  projected?: number
  upper?: number
  lower?: number
}

interface Props {
  actual: DataPoint[]
  projected: DataPoint[]
  upperBand: DataPoint[]
  lowerBand: DataPoint[]
}

export function ForecastChart({ actual, projected, upperBand, lowerBand }: Props) {
  const combined: CombinedPoint[] = [
    ...actual.map(d => ({ date: d.date, actual: d.value })),
    ...projected.map((d, i) => ({
      date: d.date,
      projected: d.value,
      upper: upperBand[i]?.value,
      lower: lowerBand[i]?.value,
    })),
  ]

  const todayDate = actual[actual.length - 1]?.date

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">90-Day Revenue Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={combined}>
            <XAxis
              dataKey="date"
              tickFormatter={(d) => format(parseISO(d as string), 'MMM d')}
              tick={{ fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              interval={14}
            />
            <YAxis
              tickFormatter={(v) => `$${((v as number)/1000).toFixed(0)}k`}
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              width={45}
            />
            <Tooltip
              formatter={(v: unknown, name: string | number | undefined) =>
                v !== undefined && v !== null ? [`$${(v as number).toLocaleString()}`, String(name ?? '')] : [null, null]
              }
              labelFormatter={(l) => format(parseISO(l as string), 'MMM d, yyyy')}
              contentStyle={{ background: 'hsl(var(--surface))', border: '1px solid hsl(var(--border))', borderRadius: 8 }}
            />
            {todayDate && (
              <ReferenceLine
                x={todayDate}
                stroke="hsl(var(--muted))"
                strokeDasharray="3 3"
                label={{ value: 'Today', fontSize: 10, fill: 'hsl(var(--muted))' }}
              />
            )}
            <Area dataKey="upper" fill="#06b6d4" fillOpacity={0.08} stroke="none" name="Upper band" />
            <Area dataKey="lower" fill="hsl(var(--background))" stroke="none" name="Lower band" />
            <Line type="monotone" dataKey="actual"    name="Actual"    stroke="#06b6d4" strokeWidth={2} dot={false} connectNulls={false} />
            <Line type="monotone" dataKey="projected" name="Projected" stroke="#06b6d4" strokeWidth={1.5} dot={false} strokeDasharray="5 3" connectNulls={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

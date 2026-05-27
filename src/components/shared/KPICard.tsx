import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface KPICardProps {
  label: string
  value: string
  change?: number          // percentage, e.g. 12.4 means +12.4%
  subtitle?: string
  accentColor?: string     // Tailwind border color class
}

export function KPICard({ label, value, change, subtitle, accentColor = 'border-cyan-500' }: KPICardProps) {
  const isPositive = change !== undefined && change > 0
  const isNegative = change !== undefined && change < 0

  return (
    <Card className={cn('border-l-4', accentColor)}>
      <CardContent className="pt-4 pb-3 px-4">
        <p className="text-xs text-[hsl(var(--muted))] uppercase tracking-wide mb-1">{label}</p>
        <p className="text-2xl font-bold leading-none mb-2">{value}</p>
        {change !== undefined && (
          <div className={cn('flex items-center gap-1 text-xs font-medium',
            isPositive ? 'text-[hsl(var(--positive))]' :
            isNegative ? 'text-[hsl(var(--danger))]' :
            'text-[hsl(var(--muted))]')}>
            {isPositive ? <TrendingUp size={12} /> : isNegative ? <TrendingDown size={12} /> : <Minus size={12} />}
            <span>{change > 0 ? '+' : ''}{change.toFixed(1)}% vs prev period</span>
          </div>
        )}
        {subtitle && <p className="text-xs text-[hsl(var(--muted))] mt-1">{subtitle}</p>}
      </CardContent>
    </Card>
  )
}

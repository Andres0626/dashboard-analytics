import { formatDistanceToNow } from 'date-fns'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { ActivityEvent } from '@/data/types'

const TYPE_STYLES: Record<ActivityEvent['type'], string> = {
  signup:  'bg-[hsl(var(--positive))]/20 text-[hsl(var(--positive))]',
  upgrade: 'bg-cyan-500/20 text-cyan-400',
  churn:   'bg-[hsl(var(--danger))]/20 text-[hsl(var(--danger))]',
  payment: 'bg-[hsl(var(--warning))]/20 text-[hsl(var(--warning))]',
}

export function ActivityFeed({ events }: { events: ActivityEvent[] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Live Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 max-h-72 overflow-y-auto">
        {events.map((e) => (
          <div key={e.id} className="flex items-start gap-2 text-xs">
            <span className={cn('px-1.5 py-0.5 rounded text-[10px] font-medium uppercase shrink-0', TYPE_STYLES[e.type])}>
              {e.type}
            </span>
            <span className="flex-1 text-[hsl(var(--foreground))]">{e.detail}</span>
            <span className="text-[hsl(var(--muted))] shrink-0 text-[10px]">
              {formatDistanceToNow(e.timestamp, { addSuffix: true })}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

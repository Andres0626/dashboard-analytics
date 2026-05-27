import { useEffect, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { simulator } from '@/data/simulator'

export function LiveBadge() {
  const [isLive, setIsLive] = useState(simulator.isRunning)

  useEffect(() => {
    const id = setInterval(() => setIsLive(simulator.isRunning), 500)
    return () => clearInterval(id)
  }, [])

  const toggle = () => isLive ? simulator.pause() : simulator.start()

  return (
    <button onClick={toggle} className="flex items-center gap-1.5">
      <Badge
        variant={isLive ? 'default' : 'secondary'}
        className={`text-xs px-2 py-0.5 ${isLive ? 'bg-cyan-500 hover:bg-cyan-600' : ''}`}
      >
        {isLive && (
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse mr-1 inline-block" />
        )}
        {isLive ? 'LIVE' : 'PAUSED'}
      </Badge>
    </button>
  )
}

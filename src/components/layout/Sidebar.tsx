import { NavLink } from 'react-router-dom'
import { LayoutDashboard, TrendingUp, Users, Globe, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { to: '/overview',   icon: LayoutDashboard, label: 'Overview'   },
  { to: '/revenue',    icon: TrendingUp,      label: 'Revenue'    },
  { to: '/users',      icon: Users,           label: 'Users'      },
  { to: '/geography',  icon: Globe,           label: 'Geography'  },
  { to: '/forecast',   icon: Sparkles,        label: 'Forecast'   },
]

export function Sidebar() {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-12 min-h-screen bg-[hsl(var(--surface))] border-r border-[hsl(var(--border))] items-center py-4 gap-2 shrink-0">
        <div className="w-7 h-7 rounded-lg bg-cyan-500 mb-4" />
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            title={label}
            className={({ isActive }) =>
              cn('p-2 rounded-lg transition-colors', isActive
                ? 'bg-cyan-500/20 text-cyan-500'
                : 'text-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--border))]')
            }
          >
            <Icon size={18} />
          </NavLink>
        ))}
      </aside>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-around bg-[hsl(var(--surface))] border-t border-[hsl(var(--border))] py-2">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn('flex flex-col items-center gap-0.5 text-xs p-1', isActive
                ? 'text-cyan-500'
                : 'text-[hsl(var(--muted))]')
            }
          >
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  )
}

import { CompanyPresetSelector } from '@/components/shared/CompanyPreset'
import { DateRangePicker } from '@/components/shared/DateRangePicker'
import { LiveBadge } from '@/components/shared/LiveBadge'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { ExportButton } from '@/components/shared/ExportButton'

export function TopBar() {
  return (
    <header className="h-12 flex items-center px-4 border-b border-[hsl(var(--border))] bg-[hsl(var(--surface))] gap-3 shrink-0">
      <CompanyPresetSelector />
      <DateRangePicker />
      <div className="flex-1" />
      <LiveBadge />
      <ExportButton />
      <ThemeToggle />
    </header>
  )
}

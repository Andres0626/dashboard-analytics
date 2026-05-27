import { useState } from 'react'
import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import type { DateRange } from 'react-day-picker'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useGlobalFilters } from '@/stores/globalFilters.store'

export function DateRangePicker() {
  const { dateRange, setDateRange } = useGlobalFilters()
  const [open, setOpen] = useState(false)

  const selected: DateRange = { from: dateRange.from, to: dateRange.to }

  function handleSelect(range: DateRange | undefined) {
    if (range?.from && range?.to) {
      setDateRange({ from: range.from, to: range.to })
      setOpen(false)
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs font-normal hidden sm:flex">
            <CalendarIcon size={13} />
            {format(dateRange.from, 'MMM d, yyyy')} – {format(dateRange.to, 'MMM d, yyyy')}
          </Button>
        }
      />
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          selected={selected}
          onSelect={handleSelect}
          numberOfMonths={2}
          defaultMonth={dateRange.from}
        />
      </PopoverContent>
    </Popover>
  )
}

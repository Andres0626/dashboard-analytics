import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useGlobalFilters } from '@/stores/globalFilters.store'
import { generateRevenueSeries } from '@/data/generators/revenue'
import { COMPANY_CONFIGS } from '@/data/seeds/companies'
import { isWithinInterval, parseISO } from 'date-fns'
import { exportToExcel, exportToPDF } from '@/lib/export'

export function ExportButton() {
  const { preset, dateRange } = useGlobalFilters()

  const handleExcel = () => {
    const all = generateRevenueSeries(COMPANY_CONFIGS[preset], 24)
    const filtered = all.filter(d =>
      isWithinInterval(parseISO(d.date), { start: dateRange.from, end: dateRange.to })
    )
    const rows = filtered.map(d => ({
      Date:            d.date,
      MRR:             d.mrr,
      ARR:             d.arr,
      'New MRR':       d.newMrr,
      'Churned MRR':   d.churnedMrr,
      ARPU:            d.arpu,
      Customers:       d.customers,
    }))
    exportToExcel(rows, `revenue-export-${new Date().toISOString().slice(0, 10)}`)
  }

  const handlePDF = () => {
    void exportToPDF('main-content', `dashboard-export-${new Date().toISOString().slice(0, 10)}`)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs">
            <Download size={13} /> Export
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleExcel}>Export Excel (.xlsx)</DropdownMenuItem>
        <DropdownMenuItem onClick={handlePDF}>Export PDF (.pdf)</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

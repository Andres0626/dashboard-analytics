import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { useRevenueStore } from '@/features/revenue/store'
import { exportToExcel, exportToPDF } from '@/lib/export'

export function ExportButton() {
  const { series } = useRevenueStore()

  const handleExcel = () => {
    const rows = series.map(d => ({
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

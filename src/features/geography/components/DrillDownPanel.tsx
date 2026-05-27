import { faker } from '@faker-js/faker'
import { X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { GeoDataPoint } from '@/data/types'

function getCities(country: GeoDataPoint) {
  faker.seed(country.users)
  return Array.from({ length: 5 }, () => ({
    city: faker.location.city(),
    users: Math.round(country.users * faker.number.float({ min: 0.05, max: 0.3 })),
    revenue: Math.round(country.revenue * faker.number.float({ min: 0.05, max: 0.3 })),
  })).sort((a, b) => b.users - a.users)
}

export function DrillDownPanel({ country, onClose }: { country: GeoDataPoint, onClose: () => void }) {
  const cities = getCities(country)

  return (
    <Card>
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-medium">{country.country} — City Breakdown</CardTitle>
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onClose}><X size={14} /></Button>
      </CardHeader>
      <CardContent>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-[hsl(var(--muted))] border-b border-[hsl(var(--border))]">
              <th className="text-left pb-2">City</th>
              <th className="text-right pb-2">Users</th>
              <th className="text-right pb-2">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {cities.map((c, i) => (
              <tr key={`${c.city}-${i}`} className="border-b border-[hsl(var(--border))]/50">
                <td className="py-1.5">{c.city}</td>
                <td className="py-1.5 text-right">{c.users.toLocaleString()}</td>
                <td className="py-1.5 text-right">${c.revenue.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}

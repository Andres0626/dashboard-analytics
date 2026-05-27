import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { GeoDataPoint } from '@/data/types'

type SortKey = 'users' | 'revenue'

export function CountryTable({ data, onRowClick }: { data: GeoDataPoint[], onRowClick: (d: GeoDataPoint) => void }) {
  const [sort, setSort] = useState<SortKey>('users')
  const sorted = [...data].sort((a, b) => b[sort] - a[sort]).slice(0, 15)

  return (
    <Card>
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-medium">Top Countries</CardTitle>
        <div className="flex gap-2 text-xs">
          {(['users', 'revenue'] as SortKey[]).map(k => (
            <button key={k} onClick={() => setSort(k)}
              className={`px-2 py-0.5 rounded ${sort === k ? 'bg-cyan-500 text-white' : 'text-[hsl(var(--muted))]'}`}>
              {k}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="overflow-auto max-h-64">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-[hsl(var(--muted))] border-b border-[hsl(var(--border))]">
              <th className="text-left pb-2">Country</th>
              <th className="text-right pb-2">Users</th>
              <th className="text-right pb-2">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(d => (
              <tr key={d.countryCode} onClick={() => onRowClick(d)}
                className="border-b border-[hsl(var(--border))]/50 hover:bg-[hsl(var(--border))]/30 cursor-pointer">
                <td className="py-1.5">{d.country}</td>
                <td className="py-1.5 text-right">{d.users.toLocaleString()}</td>
                <td className="py-1.5 text-right">${d.revenue.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}

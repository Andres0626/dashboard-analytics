import { WorldMap } from './components/WorldMap'
import { CountryTable } from './components/CountryTable'
import { DrillDownPanel } from './components/DrillDownPanel'
import { useGeoData } from './hooks/useGeoData'
import { Button } from '@/components/ui/button'
import { PageTransition } from '@/components/shared/PageTransition'

export function GeographyPage() {
  const { data, view, selected, setView, setSelected } = useGeoData()

  return (
    <PageTransition>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Geography</h1>
          <div className="flex gap-2">
            {(['users', 'revenue'] as const).map(v => (
              <Button key={v} size="sm" variant={view === v ? 'default' : 'outline'}
                onClick={() => setView(v)} className={view === v ? 'bg-cyan-500 hover:bg-cyan-600' : ''}>
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </Button>
            ))}
          </div>
        </div>
        <WorldMap data={data} view={view} onCountryClick={setSelected} />
        {selected
          ? <DrillDownPanel country={selected} onClose={() => setSelected(null)} />
          : <CountryTable data={data} onRowClick={setSelected} />
        }
      </div>
    </PageTransition>
  )
}

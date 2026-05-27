import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useGlobalFilters } from '@/stores/globalFilters.store'
import { COMPANY_CONFIGS } from '@/data/seeds/companies'
import type { CompanyPreset } from '@/data/types'

export function CompanyPresetSelector() {
  const { preset, setPreset } = useGlobalFilters()
  return (
    <Select value={preset} onValueChange={(v) => setPreset(v as CompanyPreset)}>
      <SelectTrigger className="h-8 w-40 text-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {(Object.keys(COMPANY_CONFIGS) as CompanyPreset[]).map((key) => (
          <SelectItem key={key} value={key} className="text-xs">
            {COMPANY_CONFIGS[key].name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

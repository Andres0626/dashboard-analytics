import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet'
import type { GeoDataPoint } from '@/data/types'

interface Props {
  data: GeoDataPoint[]
  view: 'users' | 'revenue'
  onCountryClick: (d: GeoDataPoint) => void
}

export function WorldMap({ data, view, onCountryClick }: Props) {
  const max = Math.max(...data.map(d => view === 'users' ? d.users : d.revenue), 1)

  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      minZoom={2}
      maxZoom={5}
      style={{ height: '400px', background: '#0c1a2e' }}
      className="rounded-lg"
      worldCopyJump
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com">CARTO</a>'
      />
      {data.map((d) => {
        const val = view === 'users' ? d.users : d.revenue
        const radius = 6 + (val / max) * 24
        return (
          <CircleMarker
            key={d.countryCode}
            center={[d.lat, d.lng]}
            radius={radius}
            pathOptions={{ color: '#06b6d4', fillColor: '#06b6d4', fillOpacity: 0.5, weight: 1 }}
            eventHandlers={{ click: () => onCountryClick(d) }}
          >
            <Tooltip>
              <strong>{d.country}</strong><br />
              {view === 'users'
                ? `${d.users.toLocaleString()} users`
                : `$${d.revenue.toLocaleString()} revenue`}
            </Tooltip>
          </CircleMarker>
        )
      })}
    </MapContainer>
  )
}

import { faker } from '@faker-js/faker'
import type { GeoDataPoint, CompanyConfig } from '@/data/types'

faker.seed(45)

const COUNTRIES = [
  { country: 'United States',    countryCode: 'US', lat: 37.1,  lng: -95.7,  weight: 0.35 },
  { country: 'United Kingdom',   countryCode: 'GB', lat: 51.5,  lng: -0.1,   weight: 0.10 },
  { country: 'Germany',          countryCode: 'DE', lat: 51.2,  lng: 10.4,   weight: 0.08 },
  { country: 'Canada',           countryCode: 'CA', lat: 56.1,  lng: -106.3, weight: 0.06 },
  { country: 'France',           countryCode: 'FR', lat: 46.2,  lng: 2.2,    weight: 0.05 },
  { country: 'Australia',        countryCode: 'AU', lat: -25.3, lng: 133.8,  weight: 0.04 },
  { country: 'Netherlands',      countryCode: 'NL', lat: 52.1,  lng: 5.3,    weight: 0.04 },
  { country: 'India',            countryCode: 'IN', lat: 20.6,  lng: 79.0,   weight: 0.04 },
  { country: 'Brazil',           countryCode: 'BR', lat: -14.2, lng: -51.9,  weight: 0.03 },
  { country: 'Spain',            countryCode: 'ES', lat: 40.5,  lng: -3.7,   weight: 0.03 },
  { country: 'Sweden',           countryCode: 'SE', lat: 60.1,  lng: 18.6,   weight: 0.03 },
  { country: 'Japan',            countryCode: 'JP', lat: 36.2,  lng: 138.3,  weight: 0.02 },
  { country: 'Mexico',           countryCode: 'MX', lat: 23.6,  lng: -102.6, weight: 0.02 },
  { country: 'Singapore',        countryCode: 'SG', lat: 1.3,   lng: 103.8,  weight: 0.02 },
  { country: 'Poland',           countryCode: 'PL', lat: 51.9,  lng: 19.1,   weight: 0.02 },
  { country: 'Switzerland',      countryCode: 'CH', lat: 46.8,  lng: 8.2,    weight: 0.02 },
  { country: 'South Korea',      countryCode: 'KR', lat: 35.9,  lng: 127.8,  weight: 0.01 },
  { country: 'Argentina',        countryCode: 'AR', lat: -38.4, lng: -63.6,  weight: 0.01 },
  { country: 'Italy',            countryCode: 'IT', lat: 41.9,  lng: 12.6,   weight: 0.01 },
  { country: 'Portugal',         countryCode: 'PT', lat: 39.4,  lng: -8.2,   weight: 0.01 },
]

export function generateGeoData(config: CompanyConfig): GeoDataPoint[] {
  return COUNTRIES.map(({ country, countryCode, lat, lng, weight }) => ({
    country,
    countryCode,
    lat,
    lng,
    users:   Math.round(config.mau * weight * (1 + faker.number.float({ min: -0.1, max: 0.1 }))),
    revenue: Math.round(config.baseMrr * weight * (1 + faker.number.float({ min: -0.1, max: 0.1 }))),
  }))
}

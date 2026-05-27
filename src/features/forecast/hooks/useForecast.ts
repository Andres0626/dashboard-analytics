import { useEffect } from 'react'
import { format, addDays } from 'date-fns'
import { useGlobalFilters } from '@/stores/globalFilters.store'
import { useForecastStore } from '@/features/forecast/store'
import { generateDailyRevenue } from '@/data/generators/revenue'
import { COMPANY_CONFIGS } from '@/data/seeds/companies'
import type { DataPoint } from '@/data/types'

function linearRegression(points: { x: number; y: number }[]) {
  const n = points.length
  const sumX  = points.reduce((s, p) => s + p.x, 0)
  const sumY  = points.reduce((s, p) => s + p.y, 0)
  const sumXY = points.reduce((s, p) => s + p.x * p.y, 0)
  const sumX2 = points.reduce((s, p) => s + p.x * p.x, 0)
  const slope     = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX)
  const intercept = (sumY - slope * sumX) / n
  return { slope, intercept }
}

function stdDev(values: number[]) {
  const mean = values.reduce((s, v) => s + v, 0) / values.length
  return Math.sqrt(values.reduce((s, v) => s + (v - mean) ** 2, 0) / values.length)
}

export function useForecast() {
  const { preset } = useGlobalFilters()
  const { actual, projected, upperBand, lowerBand, setAll } = useForecastStore()

  useEffect(() => {
    const config = COMPANY_CONFIGS[preset]
    const daily  = generateDailyRevenue(config, 90)

    const points = daily.map((d, i) => ({ x: i, y: d.mrr }))
    const { slope, intercept } = linearRegression(points)
    const residuals = points.map(p => p.y - (intercept + slope * p.x))
    const sigma = stdDev(residuals)

    const actualPoints: DataPoint[]    = daily.map(d => ({ date: d.date, value: d.mrr }))
    const projectedPoints: DataPoint[] = []
    const upperPoints: DataPoint[]     = []
    const lowerPoints: DataPoint[]     = []

    for (let i = 1; i <= 90; i++) {
      const date = format(addDays(new Date(), i), 'yyyy-MM-dd')
      const x    = daily.length + i
      const pred = Math.round(intercept + slope * x)
      projectedPoints.push({ date, value: pred })
      upperPoints.push({ date, value: Math.round(pred + sigma) })
      lowerPoints.push({ date, value: Math.max(0, Math.round(pred - sigma)) })
    }

    setAll(actualPoints, projectedPoints, upperPoints, lowerPoints)
  }, [preset, setAll])

  const p30 = projected[29]?.value  ?? 0
  const p60 = projected[59]?.value  ?? 0
  const p90 = projected[89]?.value  ?? 0

  return { actual, projected, upperBand, lowerBand, p30, p60, p90 }
}

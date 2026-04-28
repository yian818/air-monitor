export type AQILevel = 'good' | 'moderate' | 'unhealthy-sensitive' | 'unhealthy' | 'very-unhealthy' | 'hazardous'

export type PollutantKey = 'aqi' | 'pm25' | 'pm10' | 'o3' | 'no2' | 'so2' | 'co'

export type LoadingStatus = 'idle' | 'loading' | 'success' | 'error'

export interface AQILevelInfo {
  level: AQILevel
  range: [number, number]
  label: string
  color: string
  bgColor: string
}

export interface Pollutant {
  name: string
  value: number
  unit: string
  description: string
}

export interface TrendDataPoint {
  time: string
  aqi: number
  pm25: number
  pm10: number
  o3: number
  no2: number
  so2: number
  co: number
}

export interface CityData {
  id: string
  name: string
  aqi: number
  level: AQILevel
  pollutants: Pollutant[]
  trend: TrendDataPoint[]
  updateTime: string
}

export interface City {
  id: string
  name: string
}

export interface PollutantConfig {
  label: string
  color: string
}

export interface TooltipPayload {
  name: string
  value: number | string
  color: string
}

export interface CustomTooltipProps {
  active?: boolean
  payload?: TooltipPayload[]
  label?: string
}

export interface HeaderProps {
  cities: City[]
  selectedCity: string
  onCityChange: (cityId: string) => void
}

export interface AQIDisplayProps {
  aqi: number
  cityName: string
  updateTime: string
}

export interface TrendChartProps {
  data: TrendDataPoint[]
}

export interface PollutantItemProps {
  pollutant: Pollutant
}

export interface LoadingProps {
  message?: string
}

export interface ErrorProps {
  message: string
  onRetry?: () => void
}

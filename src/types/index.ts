export type AQILevel = 'good' | 'moderate' | 'unhealthy-sensitive' | 'unhealthy' | 'very-unhealthy' | 'hazardous'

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

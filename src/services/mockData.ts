import { CityData, TrendDataPoint, Pollutant } from '@/types'
import { getAQILevel } from '@/constants'

const generateTrendData = (baseAQI: number): TrendDataPoint[] => {
  const hours = ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00']
  return hours.map((time) => {
    const variation = Math.floor(Math.random() * 40) - 20
    const aqi = Math.max(0, baseAQI + variation)
    return {
      time,
      aqi,
      pm25: Math.floor(aqi * 0.8 + Math.random() * 10),
      pm10: Math.floor(aqi * 1.2 + Math.random() * 15),
      o3: Math.floor(aqi * 0.6 + Math.random() * 20),
      no2: Math.floor(aqi * 0.4 + Math.random() * 10),
      so2: Math.floor(aqi * 0.1 + Math.random() * 5),
      co: parseFloat((aqi * 0.005 + Math.random() * 0.5).toFixed(1)),
    }
  })
}

const generatePollutants = (aqi: number): Pollutant[] => {
  return [
    {
      name: 'PM2.5',
      value: Math.floor(aqi * 0.8 + Math.random() * 10),
      unit: 'μg/m³',
      description: '细颗粒物',
    },
    {
      name: 'PM10',
      value: Math.floor(aqi * 1.2 + Math.random() * 15),
      unit: 'μg/m³',
      description: '可吸入颗粒物',
    },
    {
      name: 'O₃',
      value: Math.floor(aqi * 0.6 + Math.random() * 20),
      unit: 'μg/m³',
      description: '臭氧',
    },
    {
      name: 'NO₂',
      value: Math.floor(aqi * 0.4 + Math.random() * 10),
      unit: 'μg/m³',
      description: '二氧化氮',
    },
    {
      name: 'SO₂',
      value: Math.floor(aqi * 0.1 + Math.random() * 5),
      unit: 'μg/m³',
      description: '二氧化硫',
    },
    {
      name: 'CO',
      value: parseFloat((aqi * 0.005 + Math.random() * 0.5).toFixed(1)),
      unit: 'mg/m³',
      description: '一氧化碳',
    },
  ]
}

export const mockCityData: Record<string, CityData> = {
  beijing: {
    id: 'beijing',
    name: '北京',
    aqi: 125,
    level: getAQILevel(125),
    pollutants: generatePollutants(125),
    trend: generateTrendData(125),
    updateTime: '2024-01-15 14:00',
  },
  shanghai: {
    id: 'shanghai',
    name: '上海',
    aqi: 78,
    level: getAQILevel(78),
    pollutants: generatePollutants(78),
    trend: generateTrendData(78),
    updateTime: '2024-01-15 14:00',
  },
  guangzhou: {
    id: 'guangzhou',
    name: '广州',
    aqi: 95,
    level: getAQILevel(95),
    pollutants: generatePollutants(95),
    trend: generateTrendData(95),
    updateTime: '2024-01-15 14:00',
  },
  shenzhen: {
    id: 'shenzhen',
    name: '深圳',
    aqi: 68,
    level: getAQILevel(68),
    pollutants: generatePollutants(68),
    trend: generateTrendData(68),
    updateTime: '2024-01-15 14:00',
  },
  chengdu: {
    id: 'chengdu',
    name: '成都',
    aqi: 156,
    level: getAQILevel(156),
    pollutants: generatePollutants(156),
    trend: generateTrendData(156),
    updateTime: '2024-01-15 14:00',
  },
  hangzhou: {
    id: 'hangzhou',
    name: '杭州',
    aqi: 82,
    level: getAQILevel(82),
    pollutants: generatePollutants(82),
    trend: generateTrendData(82),
    updateTime: '2024-01-15 14:00',
  },
  wuhan: {
    id: 'wuhan',
    name: '武汉',
    aqi: 112,
    level: getAQILevel(112),
    pollutants: generatePollutants(112),
    trend: generateTrendData(112),
    updateTime: '2024-01-15 14:00',
  },
  xian: {
    id: 'xian',
    name: '西安',
    aqi: 189,
    level: getAQILevel(189),
    pollutants: generatePollutants(189),
    trend: generateTrendData(189),
    updateTime: '2024-01-15 14:00',
  },
}

export const getCityData = (cityId: string): CityData | undefined => {
  return mockCityData[cityId]
}

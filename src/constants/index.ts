import { AQILevelInfo, AQILevel, City } from '@/types'

export const AQI_LEVELS: AQILevelInfo[] = [
  {
    level: 'good',
    range: [0, 50],
    label: '优',
    color: '#00e400',
    bgColor: '#e8f5e9',
  },
  {
    level: 'moderate',
    range: [51, 100],
    label: '良',
    color: '#ffff00',
    bgColor: '#fff9c4',
  },
  {
    level: 'unhealthy-sensitive',
    range: [101, 150],
    label: '轻度污染',
    color: '#ff7e00',
    bgColor: '#ffe0b2',
  },
  {
    level: 'unhealthy',
    range: [151, 200],
    label: '中度污染',
    color: '#ff0000',
    bgColor: '#ffcdd2',
  },
  {
    level: 'very-unhealthy',
    range: [201, 300],
    label: '重度污染',
    color: '#8f3f97',
    bgColor: '#d1c4e9',
  },
  {
    level: 'hazardous',
    range: [301, 500],
    label: '严重污染',
    color: '#7e0023',
    bgColor: '#f8bbd0',
  },
]

export const CITIES: City[] = [
  { id: 'beijing', name: '北京' },
  { id: 'shanghai', name: '上海' },
  { id: 'guangzhou', name: '广州' },
  { id: 'shenzhen', name: '深圳' },
  { id: 'chengdu', name: '成都' },
  { id: 'hangzhou', name: '杭州' },
  { id: 'wuhan', name: '武汉' },
  { id: 'xian', name: '西安' },
]

export const getAQILevelInfo = (aqi: number): AQILevelInfo => {
  const level = AQI_LEVELS.find(
    (l) => aqi >= l.range[0] && aqi <= l.range[1]
  )
  return level || AQI_LEVELS[AQI_LEVELS.length - 1]
}

export const getAQILevel = (aqi: number): AQILevel => {
  return getAQILevelInfo(aqi).level
}

import { AQILevelInfo, AQILevel, City } from '@/types'

export const AQI_LEVEL_DESCRIPTIONS: Record<string, string> = {
  '优': '空气质量令人满意，基本无空气污染。各类人群可正常活动。',
  '良': '空气质量可接受，但某些污染物可能对极少数异常敏感人群健康有较弱影响。建议极少数异常敏感人群应减少户外活动。',
  '轻度污染': '易感人群症状有轻度加剧，健康人群出现刺激症状。建议儿童、老年人及心脏病、呼吸系统疾病患者应减少长时间、高强度的户外锻炼。',
  '中度污染': '进一步加剧易感人群症状，可能对健康人群心脏、呼吸系统有影响。建议疾病患者避免长时间、高强度的户外锻练，一般人群适量减少户外运动。',
  '重度污染': '心脏病和肺病患者症状显著加剧，运动耐受力降低，健康人群普遍出现症状。建议儿童、老年人和心脏病、肺病患者应停留在室内，停止户外运动，一般人群减少户外运动。',
  '严重污染': '健康人群运动耐受力降低，有明显强烈症状，提前出现某些疾病。建议儿童、老年人和病人应当留在室内，避免体力消耗，一般人群应避免户外活动。',
}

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

export const getLevelDescription = (label: string): string => {
  return AQI_LEVEL_DESCRIPTIONS[label] || ''
}

import React from 'react'
import { getAQILevelInfo } from '@/constants'
import './AQIDisplay.css'

interface AQIDisplayProps {
  aqi: number
  cityName: string
  updateTime: string
}

const AQIDisplay: React.FC<AQIDisplayProps> = ({ aqi, cityName, updateTime }) => {
  const levelInfo = getAQILevelInfo(aqi)

  return (
    <div className="aqi-display" style={{ backgroundColor: levelInfo.bgColor }}>
      <div className="aqi-header">
        <h2 className="city-name">{cityName}</h2>
        <span className="update-time">更新于 {updateTime}</span>
      </div>
      <div className="aqi-content">
        <div className="aqi-value-container">
          <span className="aqi-label">空气质量指数</span>
          <div className="aqi-value" style={{ color: levelInfo.color }}>
            {aqi}
          </div>
        </div>
        <div className="aqi-level-container">
          <span className="aqi-level-label">空气质量等级</span>
          <div className="aqi-level-badge" style={{ backgroundColor: levelInfo.color }}>
            {levelInfo.label}
          </div>
        </div>
      </div>
      <div className="aqi-range">
        <span>当前等级范围：{levelInfo.range[0]} - {levelInfo.range[1]}</span>
      </div>
    </div>
  )
}

export default AQIDisplay

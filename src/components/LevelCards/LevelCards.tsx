import React from 'react'
import { AQI_LEVELS } from '@/constants'
import './LevelCards.css'

const LevelCards: React.FC = () => {
  return (
    <div className="level-cards">
      <h3 className="section-title">空气质量等级说明</h3>
      <div className="cards-grid">
        {AQI_LEVELS.map((level) => (
          <div
            key={level.level}
            className="level-card"
            style={{
              backgroundColor: level.bgColor,
              borderLeftColor: level.color,
            }}
          >
            <div className="level-badge" style={{ backgroundColor: level.color }}>
              {level.label}
            </div>
            <div className="level-info">
              <div className="level-range">
                <span className="range-label">AQI 范围：</span>
                <span className="range-value">{level.range[0]} - {level.range[1]}</span>
              </div>
              <div className="level-description">
                {getLevelDescription(level.label)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const getLevelDescription = (label: string): string => {
  const descriptions: Record<string, string> = {
    '优': '空气质量令人满意，基本无空气污染。各类人群可正常活动。',
    '良': '空气质量可接受，但某些污染物可能对极少数异常敏感人群健康有较弱影响。建议极少数异常敏感人群应减少户外活动。',
    '轻度污染': '易感人群症状有轻度加剧，健康人群出现刺激症状。建议儿童、老年人及心脏病、呼吸系统疾病患者应减少长时间、高强度的户外锻炼。',
    '中度污染': '进一步加剧易感人群症状，可能对健康人群心脏、呼吸系统有影响。建议疾病患者避免长时间、高强度的户外锻练，一般人群适量减少户外运动。',
    '重度污染': '心脏病和肺病患者症状显著加剧，运动耐受力降低，健康人群普遍出现症状。建议儿童、老年人和心脏病、肺病患者应停留在室内，停止户外运动，一般人群减少户外运动。',
    '严重污染': '健康人群运动耐受力降低，有明显强烈症状，提前出现某些疾病。建议儿童、老年人和病人应当留在室内，避免体力消耗，一般人群应避免户外活动。',
  }
  return descriptions[label] || ''
}

export default LevelCards

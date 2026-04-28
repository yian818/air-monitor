import React from 'react'
import { AQI_LEVELS, getLevelDescription } from '@/constants'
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

export default LevelCards

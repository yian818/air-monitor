import React from 'react'
import { Pollutant } from '@/types'
import PollutantItem from './PollutantItem'
import './PollutantCard.css'

interface PollutantCardProps {
  pollutants: Pollutant[]
  title?: string
}

const PollutantCard: React.FC<PollutantCardProps> = ({
  pollutants,
  title = '当前污染物浓度',
}) => {
  if (!pollutants || pollutants.length === 0) {
    return (
      <div className="pollutants-card">
        <h3 className="section-title">{title}</h3>
        <div className="pollutants-empty">
          <p>暂无污染物数据</p>
        </div>
      </div>
    )
  }

  return (
    <div className="pollutants-card">
      <h3 className="section-title">{title}</h3>
      <div className="pollutants-grid">
        {pollutants.map((pollutant) => (
          <PollutantItem key={pollutant.name} pollutant={pollutant} />
        ))}
      </div>
    </div>
  )
}

export default PollutantCard

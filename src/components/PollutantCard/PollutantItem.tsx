import React from 'react'
import { Pollutant } from '@/types'
import './PollutantCard.css'

interface PollutantItemProps {
  pollutant: Pollutant
}

const PollutantItem: React.FC<PollutantItemProps> = ({ pollutant }) => {
  return (
    <div className="pollutant-item">
      <div className="pollutant-name">{pollutant.name}</div>
      <div className="pollutant-value">
        <span className="value">{pollutant.value}</span>
        <span className="unit">{pollutant.unit}</span>
      </div>
      <div className="pollutant-desc">{pollutant.description}</div>
    </div>
  )
}

export default PollutantItem

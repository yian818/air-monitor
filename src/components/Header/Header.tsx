import React from 'react'
import { City } from '@/types'
import './Header.css'

interface HeaderProps {
  cities: City[]
  selectedCity: string
  onCityChange: (cityId: string) => void
}

const Header: React.FC<HeaderProps> = ({ cities, selectedCity, onCityChange }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-title">
          <h1>空气质量监测看板</h1>
          <p className="subtitle">实时监测，守护呼吸健康</p>
        </div>
        <div className="header-controls">
          <div className="city-selector">
            <label htmlFor="city-select">选择城市：</label>
            <select
              id="city-select"
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="city-select"
            >
              {cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

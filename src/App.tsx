import { useState } from 'react'
import Header from '@/components/Header/Header'
import Layout from '@/components/Layout/Layout'
import AQIDisplay from '@/components/AQIDisplay/AQIDisplay'
import LevelCards from '@/components/LevelCards/LevelCards'
import TrendChart from '@/components/TrendChart/TrendChart'
import { CITIES } from '@/constants'
import { getCityData } from '@/services/mockData'
import './App.css'

function App() {
  const [selectedCity, setSelectedCity] = useState<string>('beijing')
  const cityData = getCityData(selectedCity)

  const handleCityChange = (cityId: string) => {
    setSelectedCity(cityId)
  }

  if (!cityData) {
    return (
      <Layout>
        <div className="loading">
          <p>加载中...</p>
        </div>
      </Layout>
    )
  }

  return (
    <div className="app">
      <Header
        cities={CITIES}
        selectedCity={selectedCity}
        onCityChange={handleCityChange}
      />
      <Layout>
        <div className="dashboard-grid">
          <div className="main-section">
            <AQIDisplay
              aqi={cityData.aqi}
              cityName={cityData.name}
              updateTime={cityData.updateTime}
            />
          </div>

          <div className="pollutants-section">
            <div className="pollutants-card">
              <h3 className="section-title">当前污染物浓度</h3>
              <div className="pollutants-grid">
                {cityData.pollutants.map((pollutant) => (
                  <div key={pollutant.name} className="pollutant-item">
                    <div className="pollutant-name">{pollutant.name}</div>
                    <div className="pollutant-value">
                      <span className="value">{pollutant.value}</span>
                      <span className="unit">{pollutant.unit}</span>
                    </div>
                    <div className="pollutant-desc">{pollutant.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="chart-section">
            <TrendChart data={cityData.trend} />
          </div>

          <div className="levels-section">
            <LevelCards />
          </div>
        </div>
      </Layout>
    </div>
  )
}

export default App

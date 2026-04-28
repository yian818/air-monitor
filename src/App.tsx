import { useState, useEffect, useCallback } from 'react'
import Header from '@/components/Header/Header'
import Layout from '@/components/Layout/Layout'
import AQIDisplay from '@/components/AQIDisplay/AQIDisplay'
import LevelCards from '@/components/LevelCards/LevelCards'
import TrendChart from '@/components/TrendChart/TrendChart'
import PollutantCard from '@/components/PollutantCard/PollutantCard'
import Loading from '@/components/common/Loading/Loading'
import Error from '@/components/common/Error/Error'
import { CITIES } from '@/constants'
import { getCityData } from '@/services/mockData'
import { LoadingStatus } from '@/types'
import './App.css'

function App() {
  const [selectedCity, setSelectedCity] = useState<string>('beijing')
  const [loadingStatus, setLoadingStatus] = useState<LoadingStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const loadCityData = useCallback((cityId: string) => {
    setLoadingStatus('loading')
    setErrorMessage('')

    setTimeout(() => {
      try {
        const data = getCityData(cityId)
        if (data) {
          setLoadingStatus('success')
        } else {
          setLoadingStatus('error')
          setErrorMessage('未找到该城市数据')
        }
      } catch {
        setLoadingStatus('error')
        setErrorMessage('加载数据时发生错误')
      }
    }, 500)
  }, [])

  useEffect(() => {
    loadCityData(selectedCity)
  }, [selectedCity, loadCityData])

  const handleCityChange = (cityId: string) => {
    setSelectedCity(cityId)
  }

  const handleRetry = () => {
    loadCityData(selectedCity)
  }

  const cityData = getCityData(selectedCity)

  const renderContent = () => {
    if (loadingStatus === 'loading') {
      return <Loading message="正在加载空气质量数据..." />
    }

    if (loadingStatus === 'error') {
      return <Error message={errorMessage || '加载失败'} onRetry={handleRetry} />
    }

    if (!cityData) {
      return (
        <div className="empty-state">
          <p>暂无数据</p>
        </div>
      )
    }

    return (
      <div className="dashboard-grid">
        <div className="main-section">
          <AQIDisplay
            aqi={cityData.aqi}
            cityName={cityData.name}
            updateTime={cityData.updateTime}
          />
        </div>

        <div className="pollutants-section">
          <PollutantCard pollutants={cityData.pollutants} />
        </div>

        <div className="chart-section">
          <TrendChart data={cityData.trend} />
        </div>

        <div className="levels-section">
          <LevelCards />
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <Header
        cities={CITIES}
        selectedCity={selectedCity}
        onCityChange={handleCityChange}
      />
      <Layout>{renderContent()}</Layout>
    </div>
  )
}

export default App

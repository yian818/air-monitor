import { useState, useEffect, useRef, useCallback } from 'react'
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
import { useDebounce } from '@/utils'
import { LoadingStatus, CityData } from '@/types'
import './App.css'

const DEBOUNCE_DELAY = 300
const REQUEST_DELAY = 500

function App() {
  const [selectedCity, setSelectedCity] = useState<string>('beijing')
  const [loadingStatus, setLoadingStatus] = useState<LoadingStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')
  const [retryCount, setRetryCount] = useState<number>(0)
  const [cityData, setCityData] = useState<CityData | null>(null)

  const requestTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isMountedRef = useRef<boolean>(true)
  const currentCityRef = useRef<string>(selectedCity)

  const debouncedCity = useDebounce(selectedCity, DEBOUNCE_DELAY)

  const clearRequestTimer = useCallback(() => {
    if (requestTimerRef.current) {
      clearTimeout(requestTimerRef.current)
      requestTimerRef.current = null
    }
  }, [])

  const fetchCityData = useCallback((cityId: string, isRetry: boolean = false) => {
    if (!isMountedRef.current) return

    clearRequestTimer()

    if (!isRetry) {
      setLoadingStatus('loading')
      setErrorMessage('')
    }

    currentCityRef.current = cityId

    requestTimerRef.current = setTimeout(() => {
      if (!isMountedRef.current) return

      if (currentCityRef.current !== cityId) {
        return
      }

      try {
        const data = getCityData(cityId)

        if (!isMountedRef.current) return

        if (currentCityRef.current !== cityId) {
          return
        }

        if (data) {
          setCityData(data)
          setLoadingStatus('success')
          setRetryCount(0)
        } else {
          setLoadingStatus('error')
          setErrorMessage(`未找到城市「${cityId}」的数据`)
          setCityData(null)
        }
      } catch (error) {
        if (!isMountedRef.current) return

        setLoadingStatus('error')
        setErrorMessage(
          error instanceof Error
            ? error.message
            : '加载数据时发生未知错误'
        )
        setCityData(null)
      }
    }, REQUEST_DELAY)
  }, [clearRequestTimer])

  const handleCityChange = useCallback((cityId: string) => {
    if (cityId === selectedCity) return
    setSelectedCity(cityId)
    setRetryCount(0)
  }, [selectedCity])

  const handleRetry = useCallback(() => {
    const newRetryCount = retryCount + 1
    setRetryCount(newRetryCount)
    fetchCityData(selectedCity, true)
  }, [retryCount, selectedCity, fetchCityData])

  useEffect(() => {
    isMountedRef.current = true

    return () => {
      isMountedRef.current = false
      clearRequestTimer()
    }
  }, [clearRequestTimer])

  useEffect(() => {
    fetchCityData(debouncedCity)
  }, [debouncedCity, fetchCityData])

  const renderContent = () => {
    if (loadingStatus === 'loading') {
      return (
        <Loading
          message={
            retryCount > 0
              ? `正在重试... (第 ${retryCount} 次)`
              : '正在加载空气质量数据...'
          }
        />
      )
    }

    if (loadingStatus === 'error') {
      return (
        <Error
          message={errorMessage || '加载失败'}
          onRetry={retryCount < 3 ? handleRetry : undefined}
        />
      )
    }

    if (!cityData) {
      return (
        <div className="empty-state">
          <p>暂无数据</p>
          {retryCount < 3 && (
            <button
              type="button"
              className="empty-retry-button"
              onClick={handleRetry}
            >
              重新加载
            </button>
          )}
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
    <div className={`app ${loadingStatus === 'loading' ? 'is-loading' : ''}`}>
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

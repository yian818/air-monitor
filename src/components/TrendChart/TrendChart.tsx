import React, { useState, useMemo } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { TrendDataPoint, PollutantKey, CustomTooltipProps, PollutantConfig } from '@/types'
import './TrendChart.css'

export const POLLUTANT_CONFIG: Record<PollutantKey, PollutantConfig> = {
  aqi: { label: 'AQI', color: '#667eea' },
  pm25: { label: 'PM2.5', color: '#ff6b6b' },
  pm10: { label: 'PM10', color: '#ffd93d' },
  o3: { label: 'O₃', color: '#6bcb77' },
  no2: { label: 'NO₂', color: '#4d96ff' },
  so2: { label: 'SO₂', color: '#9b59b6' },
  co: { label: 'CO', color: '#e67e22' },
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length > 0) {
    return (
      <div className="custom-tooltip">
        <p className="tooltip-time">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="tooltip-item">
            <span
              className="tooltip-color"
              style={{ backgroundColor: entry.color }}
            ></span>
            <span className="tooltip-label">{entry.name}:</span>
            <span className="tooltip-value">{entry.value}</span>
          </p>
        ))}
      </div>
    )
  }
  return null
}

interface TrendChartProps {
  data: TrendDataPoint[]
}

const TrendChart: React.FC<TrendChartProps> = ({ data }) => {
  const [visibleLines, setVisibleLines] = useState<Set<PollutantKey>>(new Set(['aqi', 'pm25']))

  const toggleLine = (lineKey: PollutantKey) => {
    setVisibleLines((prev) => {
      const next = new Set(prev)
      if (next.has(lineKey)) {
        next.delete(lineKey)
      } else {
        next.add(lineKey)
      }
      return next
    })
  }

  const visiblePollutantKeys = useMemo(() => {
    return (Object.keys(POLLUTANT_CONFIG) as PollutantKey[]).filter((key) =>
      visibleLines.has(key)
    )
  }, [visibleLines])

  const chartData = useMemo(() => {
    if (!data || data.length === 0) {
      return []
    }
    return data
  }, [data])

  if (!chartData || chartData.length === 0) {
    return (
      <div className="trend-chart">
        <h3 className="section-title">24小时污染物趋势</h3>
        <div className="chart-empty">
          <p>暂无数据</p>
        </div>
      </div>
    )
  }

  return (
    <div className="trend-chart">
      <h3 className="section-title">24小时污染物趋势</h3>
      <div className="chart-controls">
        <div className="toggle-buttons">
          {(Object.keys(POLLUTANT_CONFIG) as PollutantKey[]).map((key) => {
            const config = POLLUTANT_CONFIG[key]
            const isActive = visibleLines.has(key)
            return (
              <button
                key={key}
                type="button"
                className={`toggle-button ${isActive ? 'active' : ''}`}
                style={{
                  borderColor: config.color,
                  backgroundColor: isActive ? config.color : 'transparent',
                  color: isActive ? 'white' : config.color,
                }}
                onClick={() => toggleLine(key)}
              >
                {config.label}
              </button>
            )
          })}
        </div>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 12, fill: '#666' }}
              axisLine={{ stroke: '#e0e0e0' }}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#666' }}
              axisLine={{ stroke: '#e0e0e0' }}
              tickLine={{ stroke: '#e0e0e0' }}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: '#999', strokeDasharray: '3 3' }}
            />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="line"
              formatter={(value) => <span style={{ color: '#666' }}>{value}</span>}
            />
            {visiblePollutantKeys.map((key) => {
              const config = POLLUTANT_CONFIG[key]
              return (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={config.label}
                  stroke={config.color}
                  strokeWidth={2.5}
                  dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                  activeDot={{ r: 6, strokeWidth: 2 }}
                />
              )
            })}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default TrendChart

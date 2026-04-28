import React, { useState } from 'react'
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
import { TrendDataPoint } from '@/types'
import './TrendChart.css'

interface TrendChartProps {
  data: TrendDataPoint[]
}

const pollutantConfig = {
  aqi: { label: 'AQI', color: '#667eea' },
  pm25: { label: 'PM2.5', color: '#ff6b6b' },
  pm10: { label: 'PM10', color: '#ffd93d' },
  o3: { label: 'O₃', color: '#6bcb77' },
  no2: { label: 'NO₂', color: '#4d96ff' },
  so2: { label: 'SO₂', color: '#9b59b6' },
  co: { label: 'CO', color: '#e67e22' },
}

const TrendChart: React.FC<TrendChartProps> = ({ data }) => {
  const [visibleLines, setVisibleLines] = useState<Set<string>>(new Set(['aqi', 'pm25']))

  const toggleLine = (lineKey: string) => {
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

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-time">{label}</p>
          {payload.map((entry: any, index: number) => (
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

  return (
    <div className="trend-chart">
      <h3 className="section-title">24小时污染物趋势</h3>
      <div className="chart-controls">
        <div className="toggle-buttons">
          {Object.entries(pollutantConfig).map(([key, config]) => (
            <button
              key={key}
              className={`toggle-button ${visibleLines.has(key) ? 'active' : ''}`}
              style={{
                borderColor: config.color,
                backgroundColor: visibleLines.has(key) ? config.color : 'transparent',
                color: visibleLines.has(key) ? 'white' : config.color,
              }}
              onClick={() => toggleLine(key)}
            >
              {config.label}
            </button>
          ))}
        </div>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 12, fill: '#666' }}
              axisLine={{ stroke: '#e0e0e0' }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#666' }}
              axisLine={{ stroke: '#e0e0e0' }}
              tickLine={{ stroke: '#e0e0e0' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="line"
            />
            {Object.entries(pollutantConfig).map(([key, config]) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                name={config.label}
                stroke={config.color}
                strokeWidth={visibleLines.has(key) ? 2.5 : 0}
                dot={visibleLines.has(key) ? { r: 4, strokeWidth: 2 } : false}
                activeDot={visibleLines.has(key) ? { r: 6 } : false}
                hide={!visibleLines.has(key)}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default TrendChart

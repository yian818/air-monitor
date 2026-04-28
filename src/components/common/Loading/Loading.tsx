import React from 'react'
import './Loading.css'

interface LoadingProps {
  message?: string
}

const Loading: React.FC<LoadingProps> = ({ message = '加载中...' }) => {
  return (
    <div className="loading-overlay">
      <div className="loading-content">
        <div className="loading-spinner">
          <div className="spinner-circle"></div>
          <div className="spinner-circle spinner-circle-2"></div>
        </div>
        <p className="loading-message">{message}</p>
      </div>
    </div>
  )
}

export default Loading

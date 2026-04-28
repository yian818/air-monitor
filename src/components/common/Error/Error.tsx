import React from 'react'
import './Error.css'

interface ErrorProps {
  message: string
  onRetry?: () => void
}

const Error: React.FC<ErrorProps> = ({ message, onRetry }) => {
  return (
    <div className="error-overlay">
      <div className="error-content">
        <div className="error-icon">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" stroke="#ff6b6b" strokeWidth="2" />
            <path
              d="M15 9L9 15M9 9L15 15"
              stroke="#ff6b6b"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <p className="error-message">{message}</p>
        {onRetry && (
          <button type="button" className="error-retry" onClick={onRetry}>
            重试
          </button>
        )}
      </div>
    </div>
  )
}

export default Error

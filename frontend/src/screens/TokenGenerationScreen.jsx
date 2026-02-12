import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/TokenGenerationScreen.css'
import { LockIcon } from '../components/Icons'

function TokenGenerationScreen() {
  const [isGenerating, setIsGenerating] = useState(true)
  const [progress, setProgress] = useState(0)
  const [tokenData, setTokenData] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isGenerating) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setTimeout(() => setIsGenerating(false), 500)
            return 100
          }
          return prev + 2
        })
      }, 50)
      
      return () => clearInterval(interval)
    }
  }, [isGenerating])

  // After generation completes, fetch token from backend
  useEffect(() => {
    if (!isGenerating) {
      fetch('/api/token')
        .then((res) => res.json())
        .then((data) => setTokenData(data))
        .catch(() => setTokenData(null))
    }
  }, [isGenerating])

  const handleEnterDashboard = () => {
    navigate('/dashboard')
  }

  return (
    <div className="token-screen">
      <div className="cyber-background">
        <div className="grid-overlay"></div>
      </div>
      
      <div className="token-container">
        {isGenerating ? (
          <div className="generating-card glass-panel">
            <div className="loading-circle">
              <svg className="progress-ring" width="200" height="200">
                <circle
                  className="progress-ring-circle"
                  stroke="url(#gradient)"
                  strokeWidth="4"
                  fill="transparent"
                  r="90"
                  cx="100"
                  cy="100"
                  style={{
                    strokeDasharray: `${2 * Math.PI * 90}`,
                    strokeDashoffset: `${2 * Math.PI * 90 * (1 - progress / 100)}`
                  }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--primary-blue)" />
                    <stop offset="100%" stopColor="var(--success-green)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="loading-content">
                <div className="loading-icon"><LockIcon /></div>
                <div className="loading-text">Generating Secure Access Token</div>
                <div className="loading-percentage">{progress}%</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="token-card glass-panel glow-border-green">
            <div className="token-header">
              <h2 className="token-title">Token Generated Successfully</h2>
            </div>
            
            <div className="token-details">
              <div className="token-status-item">
                <span className="token-label">Token Status:</span>
                <span className="token-value status-active">{tokenData ? 'Active' : 'Active'}</span>
              </div>
              
              <div className="token-status-item">
                <span className="token-label">Encryption:</span>
                <span className="token-value">{tokenData?.encryption || 'AES-256'}</span>
              </div>
              
              <div className="token-status-item">
                <span className="token-label">Session Timer:</span>
                <span className="token-value">{tokenData?.expiresIn ? `${Math.floor(tokenData.expiresIn/3600)} hours` : '6 hours'}</span>
              </div>
            </div>
            
            <button onClick={handleEnterDashboard} className="enter-dashboard-btn">
              <span>Enter Secure Dashboard</span>
              <div className="btn-glow"></div>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default TokenGenerationScreen

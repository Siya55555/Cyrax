import { useNavigate } from 'react-router-dom'
import '../styles/BreachDetectedScreen.css'
import { WarningIcon } from '../components/Icons'

function BreachDetectedScreen() {
  const navigate = useNavigate()

  const handleActivateCipherKill = () => {
    navigate('/cipherkill-activation')
  }

  return (
    <div className="breach-screen">
      <div className="breach-background">
        <div className="alert-pattern"></div>
        <div className="pulse-overlay"></div>
      </div>
      
      <div className="breach-container">
        <div className="breach-card glass-panel glow-border-red">
          <div className="breach-header">
            <div className="breach-icon-container">
              <div className="breach-icon"><WarningIcon /></div>
              <div className="breach-icon-ring"></div>
            </div>
            <h1 className="breach-title">Security Breach Detected</h1>
            <p className="breach-subtitle">Unauthorized access attempt identified</p>
          </div>
          
          <div className="breach-details">
            <div className="breach-detail-item">
              <span className="detail-label">Threat Type:</span>
              <span className="detail-value danger">Token Misuse</span>
            </div>
            <div className="breach-detail-item">
              <span className="detail-label">Source:</span>
              <span className="detail-value danger">Unknown Device</span>
            </div>
            <div className="breach-detail-item">
              <span className="detail-label">Location:</span>
              <span className="detail-value">192.168.1.XXX</span>
            </div>
            <div className="breach-detail-item">
              <span className="detail-label">Time:</span>
              <span className="detail-value">{new Date().toLocaleTimeString()}</span>
            </div>
          </div>
          
          <div className="breach-warning">
            <p className="warning-text">
              Immediate action required. Activate CipherKill emergency protocol to neutralize threat and secure system.
            </p>
          </div>
          
          <button onClick={handleActivateCipherKill} className="activate-cipherkill-btn">
            <span className="btn-text">Activate CipherKill</span>
            <div className="btn-pulse"></div>
            <div className="btn-glow-red"></div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default BreachDetectedScreen

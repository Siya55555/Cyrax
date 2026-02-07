import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/MFAVerificationScreen.css'
import { LockIcon, DeviceIcon, UserIcon } from '../components/Icons'

function MFAVerificationScreen() {
  const [selectedMethod, setSelectedMethod] = useState('otp')
  const [otp, setOtp] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)
  const navigate = useNavigate()

  const handleVerify = async (e) => {
    e.preventDefault()
    setIsVerifying(true)
    
    // Simulate verification process
    setTimeout(() => {
      setIsVerifying(false)
      navigate('/token-generation')
    }, 2000)
  }

  return (
    <div className="mfa-screen">
      <div className="cyber-background">
        <div className="grid-overlay"></div>
      </div>
      
      <div className="mfa-container">
        <div className="mfa-card glass-panel">
          <div className="mfa-header">
            <h2 className="mfa-title">Identity Verification</h2>
            <div className="security-level">
              <span className="security-badge">Security Level: Maximum</span>
            </div>
          </div>
          
          <div className="verification-methods">
            <div 
              className={`method-option ${selectedMethod === 'otp' ? 'active' : ''}`}
              onClick={() => setSelectedMethod('otp')}
            >
              <div className="method-icon"><LockIcon /></div>
              <div className="method-info">
                <h3>OTP Verification</h3>
                <p>One-time password sent to registered device</p>
              </div>
            </div>
            
            <div 
              className={`method-option ${selectedMethod === 'device' ? 'active' : ''}`}
              onClick={() => setSelectedMethod('device')}
            >
              <div className="method-icon"><DeviceIcon /></div>
              <div className="method-info">
                <h3>Device Authentication</h3>
                <p>Verify using trusted device fingerprint</p>
              </div>
            </div>
            
            <div 
              className={`method-option ${selectedMethod === 'admin' ? 'active' : ''}`}
              onClick={() => setSelectedMethod('admin')}
            >
              <div className="method-icon"><UserIcon /></div>
              <div className="method-info">
                <h3>Second Admin Approval</h3>
                <p>Require approval from secondary administrator</p>
              </div>
            </div>
          </div>
          
          {selectedMethod === 'otp' && (
            <form onSubmit={handleVerify} className="otp-form">
              <div className="input-group">
                <label htmlFor="otp">Enter OTP</label>
                <input
                  type="text"
                  id="otp"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="000000"
                  className="cyber-input otp-input"
                  maxLength="6"
                  required
                />
              </div>
            </form>
          )}
          
          <button 
            onClick={handleVerify}
            className="verify-btn"
            disabled={isVerifying}
          >
            {isVerifying ? (
              <>
                <div className="loading-spinner"></div>
                <span>Verifying...</span>
              </>
            ) : (
              <span>Verify & Continue</span>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default MFAVerificationScreen

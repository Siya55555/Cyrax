import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/CipherKillActivationScreen.css'
import { LockIcon, ShieldIcon, CheckIcon } from '../components/Icons'

function CipherKillActivationScreen() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const navigate = useNavigate()

  const steps = [
    { icon: <LockIcon />, text: 'Revoking Stolen Token', color: 'var(--danger-red)' },
    { icon: <ShieldIcon />, text: 'Blocking Attacker', color: 'var(--warning-orange)' },
    { icon: <CheckIcon />, text: 'System Secured', color: 'var(--success-green)' }
  ]

  useEffect(() => {
    if (isComplete) return

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(stepInterval)
          setTimeout(() => setIsComplete(true), 1000)
          return prev
        }
        return prev + 1
      })
    }, 2000)

    return () => clearInterval(stepInterval)
  }, [isComplete, steps.length])

  const handleReturnToLogin = () => {
    navigate('/')
  }

  if (isComplete) {
    return (
      <div className="activation-screen">
        <div className="cyber-background">
          <div className="grid-overlay"></div>
        </div>
        
        <div className="activation-container">
          <div className="success-card glass-panel glow-border-green">
            <div className="success-icon-container">
              <div className="success-icon"><CheckIcon /></div>
              <div className="success-ring"></div>
            </div>
            <h1 className="success-title">Threat Neutralized</h1>
            <h2 className="success-subtitle">System Secure</h2>
            <p className="success-message">
              All security protocols have been successfully executed. 
              The threat has been neutralized and the system is now secure.
              A new token will be issued upon next login.
            </p>
            <button onClick={handleReturnToLogin} className="return-btn">
              <span>Return to Login</span>
              <div className="btn-glow"></div>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="activation-screen">
      <div className="cyber-background">
        <div className="grid-overlay"></div>
      </div>
      
      <div className="activation-container">
        <div className="activation-card glass-panel">
          <div className="activation-header">
            <h1 className="activation-title">CipherKill Protocol Activated</h1>
            <p className="activation-subtitle">Executing security response sequence</p>
          </div>
          
          <div className="activation-steps">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`activation-step ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
              >
                <div className="step-indicator">
                  {index < currentStep ? (
                    <div className="step-check">✓</div>
                  ) : index === currentStep ? (
                    <div className="step-loader"></div>
                  ) : (
                    <div className="step-number">{index + 1}</div>
                  )}
                </div>
                <div className="step-content">
                  <div className="step-icon" style={{ color: step.color }}>
                    {step.icon}
                  </div>
                  <div className="step-text">{step.text}</div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`step-connector ${index < currentStep ? 'completed' : ''}`}></div>
                )}
              </div>
            ))}
          </div>
          
          <div className="activation-progress">
            <div 
              className="progress-bar"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CipherKillActivationScreen

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/LoginScreen.css'

function LoginScreen() {
  const [adminId, setAdminId] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    if (adminId && password) {
      navigate('/mfa')
    }
  }

  return (
    <div className="login-screen">
      <div className="cyber-background">
        <div className="grid-overlay"></div>
        <div className="tech-lines"></div>
      </div>
      
      <div className="login-container">
        <div className="login-card glass-panel">
          <div className="login-header">
            <h1 className="cipherkill-logo">
              <span className="logo-text">Cipher</span>
              <span className="logo-kill">Kill</span>
            </h1>
            <p className="tagline">Real-time Token Breach Protection System</p>
          </div>
          
          <form onSubmit={handleLogin} className="login-form">
            <div className="input-group">
              <label htmlFor="adminId">Admin ID</label>
              <input
                type="text"
                id="adminId"
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                placeholder="Enter Admin ID"
                className="cyber-input"
                required
              />
            </div>
            
            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                className="cyber-input"
                required
              />
            </div>
            
            <button type="submit" className="secure-login-btn">
              <span>Secure Login</span>
              <div className="btn-glow"></div>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginScreen

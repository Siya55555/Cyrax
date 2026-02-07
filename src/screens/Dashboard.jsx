import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/Dashboard.css'
import { DashboardIcon, TokenIcon, ShieldIcon, EmergencyIcon, ActivityIcon, LockIcon, WarningIcon, CheckIcon, InfoIcon, BlockchainIcon, AIIcon, AlertIcon } from '../components/Icons'

function Dashboard() {
  const [timeRemaining, setTimeRemaining] = useState(21600) // 6 hours in seconds
  const [threatLevel, setThreatLevel] = useState('normal')
  const [securityScore, setSecurityScore] = useState(98)
  const [showIntrusion, setShowIntrusion] = useState(false)
  const [aiRiskScore, setAiRiskScore] = useState('LOW')
  const [threatData, setThreatData] = useState([10, 15, 12, 18, 20, 15, 22])
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) return 0
        return prev - 1
      })
    }, 1000)

    return () => {
      clearInterval(timer)
    }
  }, [])

  const handleManualBreachTest = () => {
    setThreatLevel('breach')
    setSecurityScore(43)
    setShowIntrusion(true)
    setAiRiskScore('HIGH')
    // Update threat prediction graph with spike
    setThreatData([10, 15, 12, 18, 20, 15, 22, 35, 45, 65, 78, 85])
    setTimeout(() => {
      navigate('/breach-detected')
    }, 2000)
  }

  const handleActivateCipherKill = () => {
    navigate('/cipherkill-activation')
  }

  // Check if returning from CipherKill activation
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('secured') === 'true') {
      setThreatLevel('normal')
      setSecurityScore(100)
      setShowIntrusion(false)
      setAiRiskScore('LOW')
      setThreatData([10, 15, 12, 18, 20, 15, 22, 10, 8, 12, 10, 8])
      // Clean URL
      window.history.replaceState({}, '', '/dashboard')
    }
  }, [])

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleLogout = () => {
    navigate('/')
  }

  return (
    <div className="dashboard-screen">
      <div className="dashboard-header">
        <div className="header-left">
          <h1 className="dashboard-logo">
            <span className="logo-text">Cipher</span>
            <span className="logo-kill">Kill</span>
          </h1>
          <div>
            <span className="dashboard-subtitle">Security Command Center</span>
            <div style={{ height: 6 }} />
            <div className="top-badge">AI + Blockchain Protected</div>
          </div>
        </div>
        <div className="header-right">
          <div className={`system-status ${threatLevel === 'breach' ? 'under-attack' : 'secure'}`}>
            <span className="status-label">SYSTEM STATUS:</span>
            <span className="status-value">
              {threatLevel === 'breach' ? 'UNDER ATTACK' : 'SECURE'}
            </span>
            <div className="status-dot"></div>
          </div>
          <div className="admin-info">
            <span className="admin-name">Admin: John Doe</span>
          </div>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-sidebar">
          <nav className="sidebar-nav">
            <div className="nav-item active">
              <span className="nav-icon"><DashboardIcon /></span>
              <span className="nav-text">Dashboard</span>
            </div>
            <div className="nav-item">
              <span className="nav-icon"><TokenIcon /></span>
              <span className="nav-text">Token Status</span>
            </div>
            <div className="nav-item">
              <span className="nav-icon"><ShieldIcon /></span>
              <span className="nav-text">Threat Monitor</span>
            </div>
            <div className="nav-item">
              <span className="nav-icon"><EmergencyIcon /></span>
              <span className="nav-text">CipherKill Emergency</span>
            </div>
            <div className="nav-item">
              <span className="nav-icon"><ActivityIcon /></span>
              <span className="nav-text">Activity Logs</span>
            </div>
          </nav>
        </div>

        <div className="dashboard-main">
          {/* Security status hero (mission control) */}
          <div className="status-hero">
            <div className="status-hero-card">
              <div className="status-hero-row">
                <div>
                  <div className="status-hero-title">System Integrity</div>
                  <div className="status-hero-sub">{securityScore}%</div>
                </div>
                <div className="status-badges">
                  <div className={`status-pill ${threatLevel === 'breach' ? 'red' : 'green'}`}>Threat Level: {threatLevel === 'breach' ? 'High' : 'Low'}</div>
                  <div className="status-pill">Network: Protected</div>
                  <div className="status-pill">Blockchain: Active</div>
                </div>
              </div>
              <div className="status-hero-sub">Mission control overview — quick system indicators</div>
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="dashboard-card glass-panel token-status-card">
              <div className="card-header">
                <h3 className="card-title">Token Status</h3>
                <div className="status-indicator active"></div>
              </div>
              <div className="card-content">
                <div className="token-info">
                  <div className="info-item">
                    <span className="info-label">Status</span>
                    <span className="info-value status-active">Active</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Expiry Timer</span>
                    <span className="info-value timer-value">{formatTime(timeRemaining)}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Device</span>
                    <span className="info-value device-secure">Secure ✓</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={`dashboard-card glass-panel threat-monitor-card ${threatLevel === 'breach' ? 'breach-detected' : ''}`}>
              <div className="card-header">
                <h3 className="card-title">Live Threat Monitor</h3>
                <div className={`threat-indicator ${threatLevel === 'breach' ? 'breach' : 'normal'}`}></div>
              </div>
              <div className="card-content">
                <div className="threat-status">
                  {threatLevel === 'normal' ? (
                    <>
                      <div className="threat-icon normal"><CheckIcon /></div>
                      <div className="threat-text">All Systems Normal</div>
                      <div className="threat-subtext">No threats detected</div>
                    </>
                  ) : (
                    <>
                      <div className="threat-icon breach"><WarningIcon /></div>
                      <div className="threat-text breach-text">Security Breach Detected</div>
                      <div className="threat-subtext">Unauthorized access attempt</div>
                    </>
                  )}
                </div>
                <div className="threat-metrics">
                  <div className="metric">
                    <span className="metric-label">Active Threats</span>
                    <span className={`metric-value ${threatLevel === 'breach' ? 'breach' : ''}`}>
                      {threatLevel === 'breach' ? '1' : '0'}
                    </span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Blocked Today</span>
                    <span className="metric-value">12</span>
                  </div>
                </div>
              </div>
            </div>

            {showIntrusion && (
              <div className="dashboard-card glass-panel intrusion-card">
                <div className="card-header">
                  <h3 className="card-title">Intrusion Detection</h3>
                  <div className="intrusion-alert"><AlertIcon /></div>
                </div>
                <div className="card-content">
                  <div className="intrusion-details">
                    <div className="intrusion-item">
                      <span className="intrusion-label">Suspicious Location:</span>
                      <span className="intrusion-value danger">Russia</span>
                    </div>
                    <div className="intrusion-item">
                      <span className="intrusion-label">Device:</span>
                      <span className="intrusion-value danger">Unknown Device</span>
                    </div>
                    <div className="intrusion-item">
                      <span className="intrusion-label">Activity:</span>
                      <span className="intrusion-value danger">Token Copied Attempt</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="dashboard-card glass-panel security-score-card">
              <div className="card-header">
                <h3 className="card-title">Security Score</h3>
              </div>
              <div className="card-content">
                <div className="score-meter-container">
                  <svg className="score-meter" width="180" height="180">
                    <circle
                      className="score-meter-bg"
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth="12"
                      fill="transparent"
                      r="75"
                      cx="90"
                      cy="90"
                    />
                    <circle
                      className="score-meter-fill"
                      stroke={securityScore >= 80 ? 'url(#scoreGradient)' : securityScore >= 50 ? 'url(#scoreWarning)' : 'url(#scoreDanger)'}
                      strokeWidth="12"
                      fill="transparent"
                      r="75"
                      cx="90"
                      cy="90"
                      strokeDasharray={`${2 * Math.PI * 75}`}
                      strokeDashoffset={`${2 * Math.PI * 75 * (1 - securityScore / 100)}`}
                      transform="rotate(-90 90 90)"
                    />
                    <defs>
                      <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="var(--primary-blue)" />
                        <stop offset="100%" stopColor="var(--success-green)" />
                      </linearGradient>
                      <linearGradient id="scoreWarning" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="var(--warning-orange)" />
                        <stop offset="100%" stopColor="#ffaa00" />
                      </linearGradient>
                      <linearGradient id="scoreDanger" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="var(--danger-red)" />
                        <stop offset="100%" stopColor="#ff3366" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="score-value">
                    <span 
                      className="score-number"
                      style={{
                        color: securityScore >= 80 
                          ? 'var(--success-green)' 
                          : securityScore >= 50 
                          ? 'var(--warning-orange)' 
                          : 'var(--danger-red)',
                        textShadow: securityScore >= 80
                          ? '0 0 12px rgba(5,150,105,0.32)'
                          : securityScore >= 50
                          ? '0 0 15px rgba(255, 107, 0, 0.6)'
                          : '0 0 15px rgba(255, 0, 64, 0.6)'
                      }}
                    >
                      {securityScore}%
                    </span>
                    <span className="score-label">Security</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-card glass-panel world-map-card">
              <div className="card-header">
                <h3 className="card-title">Global Threat Map</h3>
              </div>
              <div className="card-content">
                <div className="map-container">
                  <svg viewBox="0 0 1000 500" className="world-map">
                      {/* Simplified world map paths */}
                      <path d="M100,200 L150,180 L200,200 L250,190 L300,200 L350,210 L400,200 L450,190 L500,200 L550,210 L600,200 L650,190 L700,200 L750,210 L800,200 L850,190 L900,200" 
                            fill="rgba(224,242,254,0.06)" stroke="rgba(224,242,254,0.12)" strokeWidth="2"/>
                      <path d="M100,300 L150,280 L200,300 L250,290 L300,300 L350,310 L400,300 L450,290 L500,300 L550,310 L600,300 L650,290 L700,300 L750,310 L800,300 L850,290 L900,300" 
                            fill="rgba(224,242,254,0.06)" stroke="rgba(224,242,254,0.12)" strokeWidth="2"/>

                      {/* Sample nodes and trajectories for visual interest */}
                      <path className="map-trajectory" d="M120,80 C220,70 340,110 460,90" />
                      <path className="map-trajectory" d="M700,300 C760,250 820,200 900,180" />

                      {/* Map nodes */}
                      <g className="map-nodes">
                        <g>
                          <circle className="map-node" cx="120" cy="80" r="4" />
                          <circle className="map-node-pulse" cx="120" cy="80" r="8" />
                        </g>
                        <g>
                          <circle className="map-node" cx="460" cy="90" r="4" />
                          <circle className="map-node-pulse" cx="460" cy="90" r="8" />
                        </g>
                        <g>
                          <circle className="map-node" cx="700" cy="300" r="4" />
                          <circle className="map-node-pulse" cx="700" cy="300" r="8" />
                        </g>
                      </g>

                      {/* Russia location marker (intrusion) */}
                      {showIntrusion && (
                        <g className="threat-marker">
                          <circle cx="650" cy="120" r="8" fill="var(--danger-red)" className="threat-pulse">
                            <animate attributeName="r" values="8;14;8" dur="1s" repeatCount="indefinite"/>
                            <animate attributeName="opacity" values="1;0.5;1" dur="1s" repeatCount="indefinite"/>
                          </circle>
                          <circle cx="650" cy="120" r="4" fill="var(--danger-red)"/>
                          <text x="650" y="140" textAnchor="middle" fill="var(--danger-red)" fontSize="12" fontWeight="700">
                            THREAT
                          </text>
                        </g>
                      )}
                  </svg>
                </div>
              </div>
            </div>

            <div className="dashboard-card glass-panel security-level-card">
              <div className="card-header">
                <h3 className="card-title">System Security Level</h3>
              </div>
              <div className="card-content">
                <div className="security-meter">
                  <div className="meter-fill" style={{ width: '95%' }}></div>
                </div>
                <div className="security-info">
                  <div className="security-status">
                    <span className="security-label">Level</span>
                    <span className="security-value">High Security</span>
                  </div>
                  <div className="encryption-status">
                    <span className="encryption-icon"><LockIcon /></span>
                    <span className="encryption-text">AES-256 Encryption Active</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-card glass-panel blockchain-ledger-card">
              <div className="card-header">
                <h3 className="card-title">Blockchain Security Ledger</h3>
                <div className="blockchain-icon"><BlockchainIcon /></div>
              </div>
              <div className="card-content">
                <div className="ledger-entries">
                  <div className="ledger-entry">
                    <div className="ledger-icon success">✓</div>
                    <div className="ledger-text">Token issued → recorded</div>
                  </div>
                  <div className="ledger-entry">
                    <div className="ledger-icon success">✓</div>
                    <div className="ledger-text">Login attempt → recorded</div>
                  </div>
                  {showIntrusion && (
                    <div className="ledger-entry">
                      <div className="ledger-icon danger"><WarningIcon /></div>
                      <div className="ledger-text">Breach detected → recorded</div>
                    </div>
                  )}
                  {threatLevel === 'normal' && !showIntrusion && (
                    <div className="ledger-entry">
                      <div className="ledger-icon info"><InfoIcon /></div>
                      <div className="ledger-text">System check → recorded</div>
                    </div>
                  )}
                </div>
                <div className="blockchain-status">
                  <div className="blockchain-status-item">
                    <span className="status-label">Blockchain:</span>
                    <span className="status-value active">ACTIVE</span>
                  </div>
                  <div className="blockchain-status-item">
                    <span className="status-label">Ledger:</span>
                    <span className="status-value immutable">Immutable</span>
                  </div>
                  <div className="blockchain-status-item">
                    <span className="status-label">Nodes synced:</span>
                    <span className="status-value">12</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-card glass-panel ai-insights-card">
              <div className="card-header">
                  <h3 className="card-title">AI Security Insights</h3>
                  <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                    <div className="ai-icon"><AIIcon /></div>
                    <span className="ai-pulse" aria-hidden="true"></span>
                  </div>
                </div>
              <div className="card-content">
                <div className="ai-risk-score">
                  <span className="risk-label">Risk Score:</span>
                  <span className={`risk-value ${aiRiskScore === 'HIGH' ? 'high' : 'low'}`}>
                    {aiRiskScore}
                  </span>
                </div>
                
                <div className="ai-suggestions">
                  <h4 className="suggestions-title">AI Suggestions:</h4>
                  <div className="suggestions-list">
                    {aiRiskScore === 'HIGH' ? (
                      <>
                        <div className="suggestion-item warning">
                          <span className="suggestion-icon"><WarningIcon /></span>
                          <span className="suggestion-text">Unusual device detected</span>
                        </div>
                        <div className="suggestion-item warning">
                          <span className="suggestion-icon"><WarningIcon /></span>
                          <span className="suggestion-text">Recommend token rotation</span>
                        </div>
                        <div className="suggestion-item danger">
                          <span className="suggestion-icon"><AlertIcon /></span>
                          <span className="suggestion-text">Possible breach attempt</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="suggestion-item success">
                          <span className="suggestion-icon"><CheckIcon /></span>
                          <span className="suggestion-text">All patterns normal</span>
                        </div>
                        <div className="suggestion-item success">
                          <span className="suggestion-icon"><CheckIcon /></span>
                          <span className="suggestion-text">No suspicious activity</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="threat-prediction-graph">
                  <h4 className="graph-title">Threat Prediction Graph</h4>
                  <div className="graph-container">
                    <svg viewBox="0 0 300 120" className="threat-graph">
                      <defs>
                        <linearGradient id="graphGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="var(--primary-blue)" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="var(--primary-blue)" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {/* Grid lines */}
                      {[0, 25, 50, 75, 100].map((y) => (
                        <line
                          key={y}
                          x1="0"
                          y1={y}
                          x2="300"
                          y2={y}
                          stroke="rgba(255, 255, 255, 0.1)"
                          strokeWidth="1"
                        />
                      ))}
                      {/* Graph area */}
                      <path
                        d={`M 0 ${100 - threatData[0]} ${threatData.map((value, index) => 
                          `L ${(index * 300) / (threatData.length - 1)} ${100 - value}`
                        ).join(' ')} L 300 ${100 - threatData[threatData.length - 1]} L 300 100 L 0 100 Z`}
                        fill="url(#graphGradient)"
                        className="graph-area"
                      />
                      {/* Graph line */}
                      <polyline
                        points={threatData.map((value, index) => 
                          `${(index * 300) / (threatData.length - 1)},${100 - value}`
                        ).join(' ')}
                        fill="none"
                        stroke={aiRiskScore === 'HIGH' ? 'var(--danger-red)' : 'var(--primary-blue)'}
                        strokeWidth="2"
                        className="graph-line"
                      />
                      {/* Data points */}
                      {threatData.map((value, index) => (
                        <circle
                          key={index}
                          cx={(index * 300) / (threatData.length - 1)}
                          cy={100 - value}
                          r="3"
                            fill={aiRiskScore === 'HIGH' ? 'var(--danger-red)' : 'var(--primary-blue)'}
                          className="graph-point"
                        />
                      ))}
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-card glass-panel activity-card">
              <div className="card-header">
                <h3 className="card-title">Recent Activity</h3>
              </div>
              <div className="card-content">
                <div className="activity-list">
                  <div className="activity-item">
                    <div className="activity-icon success"><CheckIcon /></div>
                    <div className="activity-details">
                      <div className="activity-title">Token Generated</div>
                      <div className="activity-time">2 minutes ago</div>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon success"><CheckIcon /></div>
                    <div className="activity-details">
                      <div className="activity-title">MFA Verified</div>
                      <div className="activity-time">5 minutes ago</div>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon info"><InfoIcon /></div>
                    <div className="activity-details">
                      <div className="activity-title">System Check Complete</div>
                      <div className="activity-time">10 minutes ago</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-card glass-panel cipherkill-emergency-card">
              <div className="card-header">
                <h3 className="card-title">Emergency Protocol</h3>
              </div>
              <div className="card-content">
                <button onClick={handleActivateCipherKill} className="cipherkill-emergency-btn">
                  <span className="emergency-icon"><AlertIcon /></span>
                  <span className="emergency-text">ACTIVATE CIPHERKILL</span>
                  <div className="btn-pulse-ring"></div>
                </button>
                <p className="emergency-note">Execute immediate security response protocol</p>
              </div>
            </div>

            <div className="dashboard-card glass-panel test-card">
              <div className="card-header">
                <h3 className="card-title">Demo Controls</h3>
              </div>
              <div className="card-content">
                <button onClick={handleManualBreachTest} className="test-breach-btn">
                  <span>Simulate Security Breach</span>
                </button>
                <p className="test-note">Test the breach detection and CipherKill activation flow</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

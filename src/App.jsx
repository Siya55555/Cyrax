import { Routes, Route } from 'react-router-dom'
import LoginScreen from './screens/LoginScreen'
import MFAVerificationScreen from './screens/MFAVerificationScreen'
import TokenGenerationScreen from './screens/TokenGenerationScreen'
import Dashboard from './screens/Dashboard'
import BreachDetectedScreen from './screens/BreachDetectedScreen'
import CipherKillActivationScreen from './screens/CipherKillActivationScreen'
import ErrorBoundary from './components/ErrorBoundary'
import { useKeyboardNavigation, SkipToMainLink } from './components/KeyboardNavigation'
import './styles/KeyboardNavigation.css'

function AppContent() {
  useKeyboardNavigation()

  return (
    <>
      <SkipToMainLink />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<LoginScreen />} />
          <Route path="/mfa" element={<MFAVerificationScreen />} />
          <Route path="/token-generation" element={<TokenGenerationScreen />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/breach-detected" element={<BreachDetectedScreen />} />
          <Route path="/cipherkill-activation" element={<CipherKillActivationScreen />} />
        </Routes>
      </main>
    </>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  )
}

export default App

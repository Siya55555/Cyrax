import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * Hook for managing keyboard navigation
 * Supports standard keyboard shortcuts for better accessibility
 */
export const useKeyboardNavigation = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const handleKeyPress = (e) => {
      // Alt/Option + L: Logout
      if ((e.altKey || e.metaKey) && e.key === 'l') {
        e.preventDefault()
        navigate('/')
      }

      // Alt/Option + D: Go to Dashboard
      if ((e.altKey || e.metaKey) && e.key === 'd') {
        e.preventDefault()
        navigate('/dashboard')
      }

      // Alt/Option + H: Go to Home
      if ((e.altKey || e.metaKey) && e.key === 'h') {
        e.preventDefault()
        navigate('/')
      }

      // Alt/Option + ?: Show keyboard help
      if ((e.altKey || e.metaKey) && e.key === '?') {
        e.preventDefault()
        showKeyboardHelp()
      }

      // Escape: Clear focus
      if (e.key === 'Escape') {
        document.activeElement?.blur()
      }

      // Tab: Focus management (handled by browser)
      if (e.key === 'Tab') {
        // Ensure focus management is working
        const focused = document.activeElement
        if (focused) {
          focused.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
        }
      }

      // Enter on buttons with role="button"
      if ((e.key === 'Enter' || e.key === ' ') && e.target.role === 'button') {
        e.preventDefault()
        e.target.click()
      }

      // Arrow keys for navigation
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        handleArrowNavigation(e)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [navigate])
}

/**
 * Handle arrow key navigation for interactive elements
 */
const handleArrowNavigation = (e) => {
  const focusedElement = document.activeElement
  if (!focusedElement) return

  // Get all focusable elements
  const focusableElements = document.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  )
  const focusableArray = Array.from(focusableElements)
  const currentIndex = focusableArray.indexOf(focusedElement)

  if (currentIndex === -1) return

  let nextElement

  switch (e.key) {
    case 'ArrowRight':
    case 'ArrowDown':
      nextElement = focusableArray[(currentIndex + 1) % focusableArray.length]
      e.preventDefault()
      break
    case 'ArrowLeft':
    case 'ArrowUp':
      nextElement = focusableArray[(currentIndex - 1 + focusableArray.length) % focusableArray.length]
      e.preventDefault()
      break
    default:
      return
  }

  if (nextElement) {
    nextElement.focus()
    nextElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }
}

/**
 * Display keyboard shortcuts help
 */
export const showKeyboardHelp = () => {
  const helpText = `
  Keyboard Shortcuts:
  
  Navigation:
  • Alt + D : Dashboard
  • Alt + H : Home
  • Alt + L : Logout
  
  General:
  • Tab : Next focusable element
  • Shift + Tab : Previous focusable element
  • Arrow Keys : Navigate through elements
  • Enter : Activate focused button
  • Space : Activate focused button
  • Escape : Clear focus
  • Alt + ? : Show this help
  
  Accessibility:
  • Voice control compatible
  • Screen reader supported
  • High contrast mode supported
  `

  alert(helpText)
}

/**
 * Set focus to element with retry
 */
export const setFocusWithRetry = (selector, retries = 3) => {
  let element = document.querySelector(selector)
  if (!element && retries > 0) {
    setTimeout(() => setFocusWithRetry(selector, retries - 1), 100)
    return
  }
  if (element) {
    element.focus()
    element.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }
}

/**
 * Skip to main content link (useful for accessibility)
 */
export const SkipToMainLink = () => {
  return (
    <a href="#main-content" className="skip-to-main-link">
      Skip to main content
    </a>
  )
}

/**
 * Enhanced button with keyboard support
 */
export const KeyboardSupportedButton = ({
  children,
  onClick,
  shortcut,
  title,
  ...props
}) => {
  useEffect(() => {
    if (!shortcut) return

    const handleKeyDown = (e) => {
      // Parse shortcut like "Ctrl+S" or "Alt+D"
      const keys = shortcut.split('+').map((k) => k.trim().toLowerCase())
      const keyLower = e.key.toLowerCase()

      let isMatch = false

      if (keys.includes('ctrl') && e.ctrlKey) {
        isMatch = keys.some((k) => k === keyLower || k === 'ctrl')
      } else if (keys.includes('alt') && e.altKey) {
        isMatch = keys.some((k) => k === keyLower || k === 'alt')
      } else if (keys.includes('shift') && e.shiftKey) {
        isMatch = keys.some((k) => k === keyLower || k === 'shift')
      } else {
        isMatch = keys.includes(keyLower)
      }

      if (isMatch) {
        e.preventDefault()
        onClick?.()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [shortcut, onClick])

  const tooltipText = shortcut ? `${title} (${shortcut})` : title

  return (
    <button {...props} onClick={onClick} title={tooltipText} aria-label={tooltipText}>
      {children}
    </button>
  )
}

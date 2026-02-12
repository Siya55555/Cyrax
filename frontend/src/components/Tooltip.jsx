import { useState, useRef } from 'react'
import '../styles/Tooltip.css'

export const Tooltip = ({ children, content, position = 'top', delay = 0 }) => {
  const [visible, setVisible] = useState(false)
  const timeoutRef = useRef(null)

  const handleMouseEnter = () => {
    timeoutRef.current = setTimeout(() => {
      setVisible(true)
    }, delay)
  }

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setVisible(false)
  }

  const handleFocus = () => {
    setVisible(true)
  }

  const handleBlur = () => {
    setVisible(false)
  }

  return (
    <div
      className="tooltip-wrapper"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      tabIndex="0"
    >
      {children}
      {visible && (
        <div className={`tooltip tooltip-${position}`} role="tooltip">
          {content}
          <div className="tooltip-arrow"></div>
        </div>
      )}
    </div>
  )
}

export const TooltipIcon = ({ content, position = 'top', icon = '?' }) => {
  return (
    <Tooltip content={content} position={position}>
      <span className="tooltip-icon">{icon}</span>
    </Tooltip>
  )
}

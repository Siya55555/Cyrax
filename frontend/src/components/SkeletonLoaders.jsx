import '../styles/SkeletonLoaders.css'

export const SkeletonCard = ({ count = 1, height = 200 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card" style={{ minHeight: height }}>
          <div className="skeleton-header">
            <div className="skeleton-title"></div>
            <div className="skeleton-subtitle"></div>
          </div>
          <div className="skeleton-body">
            <div className="skeleton-line"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line short"></div>
          </div>
        </div>
      ))}
    </>
  )
}

export const SkeletonAvatar = ({ count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-avatar"></div>
      ))}
    </>
  )
}

export const SkeletonText = ({ lines = 3, width = '100%' }) => {
  return (
    <div className="skeleton-text">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="skeleton-line" style={{ width: i === lines - 1 ? '80%' : width }}></div>
      ))}
    </div>
  )
}

export const SkeletonTable = ({ rows = 5, columns = 4 }) => {
  return (
    <div className="skeleton-table">
      <div className="skeleton-table-header">
        {Array.from({ length: columns }).map((_, i) => (
          <div key={i} className="skeleton-table-cell"></div>
        ))}
      </div>
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <div key={rowIdx} className="skeleton-table-row">
          {Array.from({ length: columns }).map((_, colIdx) => (
            <div key={colIdx} className="skeleton-table-cell"></div>
          ))}
        </div>
      ))}
    </div>
  )
}

export const SkeletonChart = () => {
  return (
    <div className="skeleton-chart">
      <div className="skeleton-chart-bars">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="skeleton-chart-bar"></div>
        ))}
      </div>
    </div>
  )
}

export const SkeletonDashboard = () => {
  return (
    <div className="skeleton-dashboard">
      <div className="skeleton-header-bar"></div>
      <div className="skeleton-content">
        <div className="skeleton-sidebar">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton-nav-item"></div>
          ))}
        </div>
        <div className="skeleton-main">
          <SkeletonCard count={3} height={150} />
        </div>
      </div>
    </div>
  )
}

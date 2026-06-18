import { useEffect } from 'react'
import './MobileFilter.css'

const filterConfig = {
  sortBy: {
    label: 'Sort by',
    options: ['Recommended', 'Most Interacted', 'Most Liked', 'Most Favorited', 'Latest'],
  },
  gender: {
    label: 'Gender',
    options: ['All', 'Female', 'Male', 'Non-binary'],
  },
  contentRating: {
    label: 'Content Rating',
    options: ['All', 'SFW', 'NSFW'],
  },
}

const defaultFilters = {
  sortBy: 'Recommended',
  gender: 'All',
  contentRating: 'All',
}

function MobileFilter({ filters, setFilters, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  const handleClear = () => {
    setFilters({ ...defaultFilters })
  }

  return (
    <div className="m-filter-backdrop" onClick={handleBackdrop}>
      <div className="m-filter-sheet">
        <div className="m-filter-handle" />
        <div className="m-filter-header">
          <h3 className="m-filter-title">Filter</h3>
          <div className="m-filter-actions">
            <button className="m-filter-clear" onClick={handleClear}>Clear</button>
            <button className="m-filter-close" onClick={onClose}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>
        <div className="m-filter-body">
          {Object.entries(filterConfig).map(([key, config]) => (
            <div key={key} className="m-filter-group">
              <div className="m-filter-label">{config.label}</div>
              <div className="m-filter-opts">
                {config.options.map(opt => (
                  <button
                    key={opt}
                    className={`m-filter-opt ${filters[key] === opt ? 'selected' : ''}`}
                    onClick={() => setFilters(prev => ({ ...prev, [key]: opt }))}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MobileFilter

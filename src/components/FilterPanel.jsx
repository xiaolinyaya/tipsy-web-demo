import { useEffect } from 'react'
import './FilterPanel.css'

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

function FilterPanel({ filters, setFilters, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  const handleClear = () => {
    setFilters({ ...defaultFilters })
  }

  const handleOptionClick = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="filter-backdrop" onClick={handleBackdropClick}>
      <div className="filter-panel">
        <div className="filter-panel-header">
          <h3 className="filter-panel-title">Filter</h3>
          <div className="filter-panel-actions">
            <button className="filter-clear-btn" onClick={handleClear}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18"/>
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              </svg>
              Clear
            </button>
            <button className="filter-close-btn" onClick={onClose}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>
        <div className="filter-panel-body">
          {Object.entries(filterConfig).map(([key, config]) => (
            <div key={key} className="filter-group">
              <div className="filter-group-label">{config.label}</div>
              <div className="filter-options">
                {config.options.map(opt => (
                  <button
                    key={opt}
                    className={`filter-option ${filters[key] === opt ? 'selected' : ''}`}
                    onClick={() => handleOptionClick(key, opt)}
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

export default FilterPanel

import { useState } from 'react'
import './TabNav.css'

const tabs = ['For You', 'Trending', 'Worlds', 'Latest', 'Popular', 'Following']

function TabNav() {
  const [active, setActive] = useState('For You')

  return (
    <div className="tab-nav">
      <div className="tab-nav-left">
        {tabs.map(tab => (
          <button
            key={tab}
            className={`tab-item ${active === tab ? 'active' : ''}`}
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="tab-nav-right">
        <label className="limitless-toggle">
          <span className="limitless-label">Limitless</span>
          <div className="toggle-switch on">
            <div className="toggle-knob" />
          </div>
        </label>
        <button className="filter-btn">
          All
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>
        <button className="icon-btn shield-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

export default TabNav

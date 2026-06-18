import { useState, useRef, useEffect } from 'react'
import SearchDropdown from './SearchDropdown'
import './Header.css'

const recentSearches = ['vampire romance', 'school bully', 'yandere']
const popularSearches = ['RPG adventure', 'CEO romance', 'fantasy world', 'detective mystery', 'demon king', 'childhood friend']

function Header({ onSearch, onBackToHome, isSearching }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [inputVal, setInputVal] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const searchRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowDropdown(false)
        if (!isSearching && !inputVal) {
          setSearchOpen(false)
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isSearching, inputVal])

  const handleSearchClick = () => {
    setSearchOpen(true)
    setShowDropdown(true)
    setTimeout(() => inputRef.current?.focus(), 100)
  }

  const handleInputChange = (e) => {
    setInputVal(e.target.value)
    setShowDropdown(true)
  }

  const handleSubmit = (query) => {
    const q = query || inputVal
    if (!q.trim()) return
    setShowDropdown(false)
    onSearch(q.trim())
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit()
    if (e.key === 'Escape') {
      setShowDropdown(false)
      if (!isSearching) setSearchOpen(false)
    }
  }

  const handleBack = () => {
    setSearchOpen(false)
    setInputVal('')
    setShowDropdown(false)
    onBackToHome()
  }

  return (
    <header className="header">
      <div className="header-left">
        <span className="logo" onClick={handleBack} style={{ cursor: 'pointer' }}>Tipsy</span>
        <div className="header-icons">
          <button className="icon-btn discord-btn">
            <svg width="20" height="16" viewBox="0 0 24 18" fill="currentColor">
              <path d="M20.317 1.492a19.7 19.7 0 0 0-4.885-1.492.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.7 19.7 0 0 0 3.677 1.492.07.07 0 0 0 3.644 1.52C.533 6.093-.32 10.555.099 14.961a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.02z"/>
            </svg>
          </button>
          <button className="icon-btn more-btn">
            <svg width="16" height="4" viewBox="0 0 16 4" fill="currentColor">
              <circle cx="2" cy="2" r="2"/>
              <circle cx="8" cy="2" r="2"/>
              <circle cx="14" cy="2" r="2"/>
            </svg>
          </button>
        </div>
        <button className="download-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Download
        </button>
        <div className="sale-banner">
          <span className="sale-icon">🎃</span>
          <span className="sale-text">Annual Plan Sale! Ends in</span>
          <span className="countdown">21d : 14h : 34m : 12s</span>
          <span className="sale-arrow">»</span>
        </div>
      </div>
      <div className="header-right">
        <div className="search-area" ref={searchRef}>
          {searchOpen || isSearching ? (
            <div className="search-expanded">
              <svg className="search-icon-inside" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                ref={inputRef}
                className="search-input"
                type="text"
                placeholder="Search characters or creators..."
                value={inputVal}
                onChange={handleInputChange}
                onFocus={() => setShowDropdown(true)}
                onKeyDown={handleKeyDown}
              />
              {inputVal && (
                <button className="search-clear" onClick={() => { setInputVal(''); inputRef.current?.focus() }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              )}
            </div>
          ) : (
            <button className="icon-btn search-btn" onClick={handleSearchClick}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>
          )}
          {showDropdown && (searchOpen || isSearching) && (
            <SearchDropdown
              inputVal={inputVal}
              recentSearches={recentSearches}
              popularSearches={popularSearches}
              onSelect={(q) => { setInputVal(q); handleSubmit(q) }}
            />
          )}
        </div>
        <div className="currency-group">
          <div className="currency-item">
            <span className="currency-icon gem">💎</span>
            <span className="currency-val">0</span>
            <button className="currency-add">+</button>
          </div>
          <div className="currency-item highlight">
            <span className="currency-icon coin">🪙</span>
            <span className="currency-val">10,306.8</span>
          </div>
          <div className="currency-item">
            <span className="currency-icon paw">🐾</span>
            <span className="currency-val">0</span>
            <button className="currency-add">+</button>
          </div>
        </div>
        <button className="header-action-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
          Studio
        </button>
        <button className="create-btn">Create</button>
        <button className="icon-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="2" y1="12" x2="22" y2="12"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
        </button>
        <button className="icon-btn notification-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </button>
        <div className="user-avatar">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=tipsy-user" alt="user" />
        </div>
      </div>
    </header>
  )
}

export default Header

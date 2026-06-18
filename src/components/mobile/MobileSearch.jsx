import { useState, useRef, useEffect } from 'react'
import './MobileSearch.css'

const recentSearches = ['vampire romance', 'school bully', 'yandere']
const popularSearches = ['RPG adventure', 'CEO romance', 'fantasy world', 'detective mystery', 'demon king', 'childhood friend']
const allSuggestions = [
  'vampire romance', 'school bully', 'yandere', 'RPG adventure',
  'CEO romance', 'fantasy world', 'detective mystery', 'demon king',
  'childhood friend', 'mafia boss', 'enemies to lovers', 'royal prince',
]

function MobileSearch({ onBack, onSearch, initialQuery }) {
  const [inputVal, setInputVal] = useState(initialQuery || '')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const hasInput = inputVal.trim().length > 0
  const suggestions = hasInput
    ? allSuggestions.filter(s => s.toLowerCase().includes(inputVal.toLowerCase()))
    : []

  const handleSubmit = (q) => {
    const query = q || inputVal
    if (!query.trim()) return
    onSearch(query.trim())
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="m-search">
      <div className="m-search-header">
        <button className="m-back-btn" onClick={onBack}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <div className="m-search-input-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            ref={inputRef}
            className="m-search-input"
            type="text"
            placeholder="Search characters or creators..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          {inputVal && (
            <button className="m-search-clear" onClick={() => { setInputVal(''); inputRef.current?.focus() }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          )}
        </div>
        <button className="m-search-go" onClick={() => handleSubmit()}>
          Search
        </button>
      </div>

      <div className="m-search-body">
        {hasInput ? (
          <div className="m-section">
            <div className="m-section-title">Suggestions</div>
            {suggestions.length > 0 ? suggestions.map(s => (
              <button key={s} className="m-suggestion-item" onClick={() => handleSubmit(s)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <span dangerouslySetInnerHTML={{
                  __html: s.replace(
                    new RegExp(`(${inputVal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'),
                    '<strong>$1</strong>'
                  )
                }} />
              </button>
            )) : (
              <div className="m-empty-text">No suggestions found</div>
            )}
          </div>
        ) : (
          <>
            {recentSearches.length > 0 && (
              <div className="m-section">
                <div className="m-section-title">Recent Search</div>
                {recentSearches.map(s => (
                  <button key={s} className="m-suggestion-item" onClick={() => handleSubmit(s)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div className="m-section">
              <div className="m-section-title">Popular Search</div>
              <div className="m-popular-tags">
                {popularSearches.map(s => (
                  <button key={s} className="m-popular-tag" onClick={() => handleSubmit(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default MobileSearch

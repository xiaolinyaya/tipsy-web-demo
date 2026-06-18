import './SearchDropdown.css'

const allSuggestions = [
  'vampire romance', 'school bully', 'yandere', 'RPG adventure',
  'CEO romance', 'fantasy world', 'detective mystery', 'demon king',
  'childhood friend', 'mafia boss', 'enemies to lovers', 'royal prince',
  'zombie apocalypse', 'dragon rider', 'space pirate', 'witch academy'
]

function SearchDropdown({ inputVal, recentSearches, popularSearches, onSelect }) {
  const hasInput = inputVal.trim().length > 0

  const suggestions = hasInput
    ? allSuggestions.filter(s => s.toLowerCase().includes(inputVal.toLowerCase()))
    : []

  return (
    <div className="search-dropdown">
      {hasInput ? (
        <div className="dropdown-section">
          <div className="dropdown-section-title">Suggestions</div>
          {suggestions.length > 0 ? (
            suggestions.map(s => (
              <button key={s} className="dropdown-item suggestion" onClick={() => onSelect(s)}>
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
            ))
          ) : (
            <div className="dropdown-empty">No suggestions found</div>
          )}
        </div>
      ) : (
        <>
          {recentSearches.length > 0 && (
            <div className="dropdown-section">
              <div className="dropdown-section-title">Recent Search</div>
              {recentSearches.map(s => (
                <button key={s} className="dropdown-item recent" onClick={() => onSelect(s)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  {s}
                </button>
              ))}
            </div>
          )}
          <div className="dropdown-section">
            <div className="dropdown-section-title">Popular Search</div>
            <div className="popular-tags">
              {popularSearches.map(s => (
                <button key={s} className="popular-tag" onClick={() => onSelect(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default SearchDropdown

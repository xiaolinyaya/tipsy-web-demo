import { useState } from 'react'
import MobileFilter from './MobileFilter'
import './MobileSearchResults.css'

const primaryTabs = ['Characters', 'Creators']

const tagsByTab = {
  Characters: [
    'Romance', 'Fantasy', 'Horror', 'Sci-fi', 'Slice of Life', 'Action',
    'Mystery', 'Comedy', 'Drama', 'Adventure', 'Supernatural', 'Historical',
    'Thriller', 'Isekai', 'Vampire', 'Werewolf', 'Zombie', 'Cyberpunk',
    'Steampunk', 'Mafia', 'Royalty', 'School', 'College', 'Office',
    'Military', 'Pirate', 'Ninja', 'Demon', 'Angel', 'Dragon',
    'Alien', 'Robot', 'Witch', 'Yandere', 'Tsundere', 'Enemies to Lovers',
    'Friends to Lovers', 'Forbidden Love', 'Revenge', 'Survival',
  ],
  Creators: [],
}

const mockCards = [
  { id: 1, title: 'RPG | Food Seller in a ...', image: 'https://picsum.photos/seed/rpg-food/400/533', creator: '@Zeonarthion', chats: '21.4K', nsfw: true },
  { id: 2, title: "The Streamer's Girlfri...", image: 'https://picsum.photos/seed/streamer-gf/400/533', creator: '@Remi82', chats: '17.8K', nsfw: true },
  { id: 3, title: 'Harrow Program: ...', image: 'https://picsum.photos/seed/harrow/400/533', creator: '@Valanadesu', chats: '48.3K', nsfw: false },
  { id: 4, title: 'Breaking The Bra...', image: 'https://picsum.photos/seed/breaking/400/533', creator: '@Noir', chats: '40.8K', nsfw: true },
  { id: 5, title: 'Your Lazyass Tomboy ...', image: 'https://picsum.photos/seed/tomboy/400/533', creator: '@Noir', chats: '7,629', nsfw: false },
  { id: 6, title: "ZAREK ./' SERIAL KILLER", image: 'https://picsum.photos/seed/zarek/400/533', creator: '@DarkWriter', chats: '15.2K', nsfw: false },
]

const mockCreators = [
  { id: 'c1', name: 'Zeonarthion', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zeon', characters: 24, followers: '12.5K' },
  { id: 'c2', name: 'Remi82', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=remi', characters: 18, followers: '9.8K' },
  { id: 'c3', name: 'Valanadesu', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vala', characters: 31, followers: '22.1K' },
  { id: 'c4', name: 'Noir', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=noir', characters: 45, followers: '38.7K' },
]

function MobileSearchResults({ query, onBack, onSearchClick }) {
  const [activeTab, setActiveTab] = useState('Characters')
  const [selectedTags, setSelectedTags] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const [tagsExpanded, setTagsExpanded] = useState(false)
  const [filters, setFilters] = useState({
    sortBy: 'Recommended',
    gender: 'All',
    contentRating: 'All',
  })

  const tags = tagsByTab[activeTab] || []

  const handleTagClick = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  const sortedTags = [
    ...tags.filter(t => selectedTags.includes(t)),
    ...tags.filter(t => !selectedTags.includes(t)),
  ]

  const hasActiveFilters = filters.sortBy !== 'Recommended' ||
    filters.gender !== 'All' ||
    filters.contentRating !== 'All'

  return (
    <div className="m-results">
      <div className="m-results-header">
        <div className="m-results-top">
          <button className="m-back-btn" onClick={onBack}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <div className="m-results-search-bar" onClick={onSearchClick}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <span>{query}</span>
          </div>
        </div>

        <div className="m-results-tabs">
          <div className="m-tabs-scroll">
            {primaryTabs.map(tab => (
              <button
                key={tab}
                className={`m-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => { setActiveTab(tab); setSelectedTags([]) }}
              >
                {tab}
              </button>
            ))}
          </div>
          {activeTab === 'Characters' && (
            <button
              className={`m-filter-trigger ${hasActiveFilters ? 'has-filters' : ''}`}
              onClick={() => setShowFilter(true)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6"/>
                <line x1="8" y1="12" x2="20" y2="12"/>
                <line x1="12" y1="18" x2="20" y2="18"/>
                <circle cx="6" cy="12" r="2" fill="currentColor"/>
                <circle cx="10" cy="18" r="2" fill="currentColor"/>
              </svg>
              {hasActiveFilters && <span className="m-filter-dot" />}
            </button>
          )}
        </div>

        {sortedTags.length > 0 && (
          <div className={`m-tags-row ${tagsExpanded ? 'expanded' : ''}`}>
            <div className="m-tags-scroll">
              {sortedTags.map(tag => (
                <button
                  key={tag}
                  className={`m-tag ${selectedTags.includes(tag) ? 'selected' : ''}`}
                  onClick={() => handleTagClick(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <button
              className="m-tags-expand"
              onClick={() => setTagsExpanded(prev => !prev)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points={tagsExpanded ? '18 15 12 9 6 15' : '6 9 12 15 18 9'}/>
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="m-results-body">
        {activeTab === 'Characters' && (
          <div className="m-results-grid">
            {mockCards.map(card => (
              <div key={card.id} className="m-result-card">
                <div className="m-result-img" style={{ backgroundImage: `url(${card.image})` }}>
                  {card.nsfw && <span className="m-nsfw">18+</span>}
                  <div className="m-result-overlay">
                    <div className="m-result-title">{card.title}</div>
                    <div className="m-result-meta">
                      <span>{card.creator}</span>
                      <span className="m-result-chats">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                        </svg>
                        {card.chats}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Creators' && (
          <div className="m-creators-list">
            {mockCreators.map(c => (
              <div key={c.id} className="m-creator-item">
                <img src={c.avatar} alt={c.name} className="m-creator-avatar" />
                <div className="m-creator-info">
                  <span className="m-creator-name">{c.name}</span>
                  <span className="m-creator-stats">{c.characters} characters · {c.followers} followers</span>
                </div>
                <button className="m-follow-btn">Follow</button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showFilter && (
        <MobileFilter
          filters={filters}
          setFilters={setFilters}
          onClose={() => setShowFilter(false)}
        />
      )}
    </div>
  )
}

export default MobileSearchResults

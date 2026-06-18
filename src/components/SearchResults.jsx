import { useState, useRef } from 'react'
import FilterPanel from './FilterPanel'
import CharacterCard from './CharacterCard'
import './SearchResults.css'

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
  Creators: ['Top Rated', 'Most Followed', 'New Creators', 'Active'],
}

const mockCharacters = [
  { id: 1, title: 'RPG | Food Seller in a ...', description: 'You start to work as a food seller in a truck in the Brothel District!!', image: 'https://picsum.photos/seed/rpg-food/400/533', creator: 'Zeonarthion', creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zeon', chats: '21.4K', nsfw: true },
  { id: 2, title: "The Streamer's Girlfri...", description: 'Mila is the cute, bubbly girlfriend of a famous streamer.', image: 'https://picsum.photos/seed/streamer-gf/400/533', creator: 'Remi82', creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=remi', chats: '17.8K', nsfw: true },
  { id: 3, title: 'Harrow Program: ...', description: 'TW: Genetic Experimentation ... Your voice is distracting me.', image: 'https://picsum.photos/seed/harrow/400/533', creator: 'Valanadesu', creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vala', chats: '48.3K', nsfw: false },
  { id: 4, title: 'Breaking The Bra...', description: "She's the untouchable school queen and star running captain.", image: 'https://picsum.photos/seed/breaking/400/533', creator: 'Noir', creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=noir', chats: '40.8K', nsfw: true },
  { id: 5, title: 'Your Lazyass Tomboy ...', description: "She's your lifelong best friend turned roommate.", image: 'https://picsum.photos/seed/tomboy/400/533', creator: 'Noir', creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=noir2', chats: '7,629', nsfw: false },
  { id: 6, title: "ZAREK ./' SERIAL KILLER", description: "YOU DIDN'T KNOW THE CABIN IN THE WOODS WAS HIS HUNTING GROUND.", image: 'https://picsum.photos/seed/zarek/400/533', creator: 'DarkWriter', creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dark', chats: '15.2K', nsfw: false },
  { id: 7, title: '18+ Jae-min Park | In-...', description: 'You discovered that your cruel boss, the married CEO Jae-min Park...', image: 'https://picsum.photos/seed/jaemin/400/533', creator: 'KDrama', creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kdrama', chats: '32.1K', nsfw: true },
  { id: 8, title: 'kaito | class clown and...', description: 'Welcome to Viremont Academy! An elite boarding school...', image: 'https://picsum.photos/seed/kaito/400/533', creator: 'Academy', creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=academy', chats: '28.5K', nsfw: true },
  { id: 9, title: 'LEONIDAS "LEO" - ...', description: '"You won\'t escape my gun. Try running."', image: 'https://picsum.photos/seed/leonidas/400/533', creator: 'ActionHero', creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=action', chats: '19.7K', nsfw: true },
  { id: 10, title: "Lockdown With Mom'...", description: "Valeria, your mother's strict, wealthy best friend...", image: 'https://picsum.photos/seed/lockdown/400/533', creator: 'StoryMaker', creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=story', chats: '22.3K', nsfw: false },
]

const mockCreators = [
  { id: 'c1', name: 'Zeonarthion', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zeon', characters: 24, followers: '12.5K' },
  { id: 'c2', name: 'Remi82', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=remi', characters: 18, followers: '9.8K' },
  { id: 'c3', name: 'Valanadesu', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vala', characters: 31, followers: '22.1K' },
  { id: 'c4', name: 'Noir', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=noir', characters: 45, followers: '38.7K' },
  { id: 'c5', name: 'DarkWriter', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dark', characters: 12, followers: '6.3K' },
  { id: 'c6', name: 'KDrama', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kdrama', characters: 8, followers: '4.1K' },
]

function SearchResults({ query }) {
  const [activeTab, setActiveTab] = useState('Characters')
  const [selectedTags, setSelectedTags] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const [tagsExpanded, setTagsExpanded] = useState(false)
  const [filters, setFilters] = useState({
    sortBy: 'Recommended',
    gender: 'All',
    contentRating: 'All',
  })
  const tagsRef = useRef(null)

  const tags = tagsByTab[activeTab] || []

  const handleTagClick = (tag) => {
    setSelectedTags(prev => {
      if (prev.includes(tag)) {
        return prev.filter(t => t !== tag)
      }
      return [...prev, tag]
    })
  }

  const sortedTags = [
    ...tags.filter(t => selectedTags.includes(t)),
    ...tags.filter(t => !selectedTags.includes(t)),
  ]

  const hasActiveFilters = filters.sortBy !== 'Recommended' ||
    filters.gender !== 'All' ||
    filters.contentRating !== 'All'

  return (
    <div className="search-results">
      <div className="search-results-header">
        <div className="sr-tabs-row">
          <div className="sr-primary-tabs">
            {primaryTabs.map(tab => (
              <button
                key={tab}
                className={`sr-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => { setActiveTab(tab); setSelectedTags([]) }}
              >
                {tab}
              </button>
            ))}
          </div>
          {activeTab === 'Characters' && (
            <button
              className={`sr-filter-btn ${hasActiveFilters ? 'has-filters' : ''}`}
              onClick={() => setShowFilter(true)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6"/>
                <line x1="8" y1="12" x2="20" y2="12"/>
                <line x1="12" y1="18" x2="20" y2="18"/>
                <circle cx="6" cy="12" r="2" fill="currentColor"/>
                <circle cx="10" cy="18" r="2" fill="currentColor"/>
              </svg>
              Filter
              {hasActiveFilters && <span className="filter-dot" />}
            </button>
          )}
        </div>
        {activeTab !== 'Creators' && (
          <div className={`sr-tags-row ${tagsExpanded ? 'expanded' : ''}`} ref={tagsRef}>
            <div className="sr-tags-scroll">
              {sortedTags.map(tag => (
                <button
                  key={tag}
                  className={`sr-tag ${selectedTags.includes(tag) ? 'selected' : ''}`}
                  onClick={() => handleTagClick(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <button
              className={`sr-tags-expand ${tagsExpanded ? 'expanded' : ''}`}
              onClick={() => setTagsExpanded(prev => !prev)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points={tagsExpanded ? '18 15 12 9 6 15' : '6 9 12 15 18 9'}/>
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="sr-query-info">
        <span className="sr-query-label">Results for</span>
        <span className="sr-query-text">"{query}"</span>
      </div>

      <div className="sr-content">
        {activeTab === 'Characters' && (
          <div className="sr-card-grid">
            {mockCharacters.map(card => (
              <CharacterCard key={card.id} card={card} />
            ))}
          </div>
        )}
        {activeTab === 'Creators' && (
          <div className="sr-creators-grid">
            {mockCreators.map(c => (
              <div key={c.id} className="creator-card">
                <img src={c.avatar} alt={c.name} className="creator-card-avatar" />
                <div className="creator-card-info">
                  <span className="creator-card-name">{c.name}</span>
                  <span className="creator-card-stats">{c.characters} characters · {c.followers} followers</span>
                </div>
                <button className="creator-follow-btn">Follow</button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showFilter && (
        <FilterPanel
          filters={filters}
          setFilters={setFilters}
          onClose={() => setShowFilter(false)}
        />
      )}
    </div>
  )
}

export default SearchResults

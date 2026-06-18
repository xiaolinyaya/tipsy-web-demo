import './MobileHome.css'

const cards = [
  { id: 1, title: 'RPG | Food Seller in a ...', image: 'https://picsum.photos/seed/rpg-food/400/533', creator: '@Zeonarthion', chats: '21.4K', nsfw: true },
  { id: 2, title: "The Streamer's Girlfri...", image: 'https://picsum.photos/seed/streamer-gf/400/533', creator: '@Remi82', chats: '17.8K', nsfw: true },
  { id: 3, title: 'Harrow Program: ...', image: 'https://picsum.photos/seed/harrow/400/533', creator: '@Valanadesu', chats: '48.3K', nsfw: false },
  { id: 4, title: 'Breaking The Bra...', image: 'https://picsum.photos/seed/breaking/400/533', creator: '@Noir', chats: '40.8K', nsfw: true },
  { id: 5, title: 'Your Lazyass Tomboy ...', image: 'https://picsum.photos/seed/tomboy/400/533', creator: '@Noir', chats: '7,629', nsfw: false },
  { id: 6, title: "ZAREK ./' SERIAL KILLER", image: 'https://picsum.photos/seed/zarek/400/533', creator: '@DarkWriter', chats: '15.2K', nsfw: false },
]

function MobileHome({ onSearchClick }) {
  return (
    <div className="m-home">
      <div className="m-home-header">
        <span className="m-logo">Tipsy</span>
        <div className="m-home-header-right">
          <button className="m-icon-btn" onClick={onSearchClick}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
          <button className="m-icon-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </button>
          <div className="m-user-avatar">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=tipsy-user" alt="user" />
          </div>
        </div>
      </div>

      <div className="m-search-bar-fake" onClick={onSearchClick}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <span>Search characters or creators...</span>
      </div>

      <div className="m-home-cards">
        {cards.map(card => (
          <div key={card.id} className="m-card">
            <div className="m-card-img" style={{ backgroundImage: `url(${card.image})` }}>
              {card.nsfw && <span className="m-nsfw">18+</span>}
              <div className="m-card-overlay">
                <div className="m-card-title">{card.title}</div>
                <div className="m-card-meta">
                  <span className="m-card-creator">{card.creator}</span>
                  <span className="m-card-chats">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
    </div>
  )
}

export default MobileHome

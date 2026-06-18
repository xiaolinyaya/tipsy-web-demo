import './CharacterCard.css'

function CharacterCard({ card }) {
  return (
    <div className="character-card">
      <div className="card-image" style={{ backgroundImage: `url(${card.image})` }}>
        {card.nsfw && <span className="nsfw-badge">18+</span>}
        <div className="card-overlay">
          <div className="card-info">
            <h3 className="card-title">{card.title}</h3>
            <p className="card-desc">{card.description}</p>
            <div className="card-meta">
              <div className="card-creator">
                <img
                  src={card.creatorAvatar}
                  alt={card.creator}
                  className="creator-avatar"
                />
                <span className="creator-name">@{card.creator}</span>
              </div>
              <div className="card-chats">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                <span>{card.chats}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CharacterCard

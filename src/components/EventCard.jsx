import './EventCard.css'

function EventCard() {
  return (
    <div className="event-card">
      <div className="event-card-inner">
        <div className="event-bg" />
        <div className="event-content">
          <h2 className="event-title">Moonlight<br />Rendezvous</h2>
          <p className="event-tagline">Send Flowers. Take Polaroids. Claim the Crown.</p>
          <p className="event-date">Ends: 06/10/2026</p>
          <button className="event-cta">View Details</button>
        </div>
      </div>
    </div>
  )
}

export default EventCard

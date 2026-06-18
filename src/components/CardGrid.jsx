import CharacterCard from './CharacterCard'
import EventCard from './EventCard'
import './CardGrid.css'

const cards = [
  {
    id: 1,
    title: 'RPG | Food Seller in a ...',
    description: 'You start to work as a food seller in a truck in the Brothel District!!',
    image: 'https://picsum.photos/seed/rpg-food/400/533',
    creator: 'Zeonarthion',
    creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zeon',
    chats: '21.4K',
    nsfw: true,
  },
  {
    id: 2,
    title: "The Streamer's Girlfri...",
    description: 'Mila is the cute, bubbly girlfriend of a famous streamer. On camera they look like the...',
    image: 'https://picsum.photos/seed/streamer-gf/400/533',
    creator: 'Remi82',
    creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=remi',
    chats: '17.8K',
    nsfw: true,
  },
  {
    id: 'event',
    type: 'event',
  },
  {
    id: 4,
    title: 'Harrow Program: ...',
    description: 'TW: Genetic Experimentation ...\nYour voice is distracting me.',
    image: 'https://picsum.photos/seed/harrow/400/533',
    creator: 'Valanadesu',
    creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vala',
    chats: '48.3K',
    nsfw: false,
  },
  {
    id: 5,
    title: 'Breaking The Bra...',
    description: "She's the untouchable school queen and star running captain who rules the track with...",
    image: 'https://picsum.photos/seed/breaking/400/533',
    creator: 'Noir',
    creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=noir',
    chats: '40.8K',
    nsfw: true,
  },
  {
    id: 6,
    title: 'Your Lazyass Tomboy ...',
    description: "She's your lifelong best friend turned roommate who has elevated laziness to an Olymp...",
    image: 'https://picsum.photos/seed/tomboy/400/533',
    creator: 'Noir',
    creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=noir2',
    chats: '7,629',
    nsfw: false,
  },
  {
    id: 7,
    title: "ZAREK ./' SERIAL KILLER",
    description: "YOU DIDN'T KNOW THE CABIN IN THE WOODS WAS HIS HUNTING GROUND.",
    image: 'https://picsum.photos/seed/zarek/400/533',
    creator: 'DarkWriter',
    creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dark',
    chats: '15.2K',
    nsfw: false,
  },
  {
    id: 8,
    title: '18+ Jae-min Park | In-...',
    description: 'You discovered that your cruel boss, the married CEO Jae-min Park, is your obsessively filth...',
    image: 'https://picsum.photos/seed/jaemin/400/533',
    creator: 'KDrama',
    creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kdrama',
    chats: '32.1K',
    nsfw: true,
  },
  {
    id: 9,
    title: 'kaito | class clown and...',
    description: 'Welcome to Viremont Academy! An elite boarding school hidden in the Swiss...',
    image: 'https://picsum.photos/seed/kaito/400/533',
    creator: 'Academy',
    creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=academy',
    chats: '28.5K',
    nsfw: true,
  },
  {
    id: 10,
    title: 'LEONIDAS "LEO" - ...',
    description: '"You won\'t escape my gun. Try running."',
    image: 'https://picsum.photos/seed/leonidas/400/533',
    creator: 'ActionHero',
    creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=action',
    chats: '19.7K',
    nsfw: true,
  },
  {
    id: 11,
    title: "Lockdown With Mom'...",
    description: "Valeria, your mother's strict, wealthy best friend, was visiting your apartment when ...",
    image: 'https://picsum.photos/seed/lockdown/400/533',
    creator: 'StoryMaker',
    creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=story',
    chats: '22.3K',
    nsfw: false,
  },
  {
    id: 12,
    title: "Zyraeth Vevr'Naa - th...",
    description: 'Before you begin — this is the song that started it all. Listen to it. If you really want t...',
    image: 'https://picsum.photos/seed/zyraeth/400/533',
    creator: 'FantasyPen',
    creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=fantasy',
    chats: '11.8K',
    nsfw: false,
  },
]

function CardGrid() {
  return (
    <div className="card-grid">
      {cards.map(card =>
        card.type === 'event' ? (
          <EventCard key={card.id} />
        ) : (
          <CharacterCard key={card.id} card={card} />
        )
      )}
    </div>
  )
}

export default CardGrid

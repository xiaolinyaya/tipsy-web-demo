import './Sidebar.css'

const avatarSeeds = [
  'felix', 'luna', 'aria', 'kai', 'nova', 'zara', 'milo', 'iris',
  'raven', 'storm', 'ember', 'jade', 'wolf', 'sage', 'blaze', 'echo'
]

function Sidebar() {
  return (
    <div className="sidebar">
      {avatarSeeds.map((seed, i) => (
        <div key={i} className="sidebar-avatar">
          <img
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`}
            alt={seed}
          />
          {i < 3 && <div className="online-dot" />}
        </div>
      ))}
    </div>
  )
}

export default Sidebar

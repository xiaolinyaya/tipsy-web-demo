import './Footer.css'

const links = [
  'Supported Cards', 'Privacy Policy', 'Terms of Service',
  'Subscription FAQ', 'Community Guidelines', "Beginner's Guide",
  'About Us', 'Blog'
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        {links.map((link, i) => (
          <span key={link}>
            <a href="#" className="footer-link">{link}</a>
            {i < links.length - 1 && <span className="footer-sep">|</span>}
          </span>
        ))}
      </div>
      <div className="footer-copyright">
        &copy; 2026 LIGHTSPEED INTELLIGENCE PTE. LTD. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer

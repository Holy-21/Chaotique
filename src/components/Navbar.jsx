
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { label: 'The Menu', href: '#menu' },
    { label: 'Our Story', href: '#story' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Find Your Bliss', href: '#order' },
  ]

  return (
    <header
      className={`site-header ${scrolled ? 'scrolled' : ''}`}
    >
      <div className="nav-inner container">

        <a
          href="#home"
          className="brand-name"
          onClick={() => setMenuOpen(false)}
        >
          chaotique<span>.</span>
        </a>

        <nav className={`main-nav ${menuOpen ? 'open' : ''}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#order" className="nav-cta">
          Order something lovely <span>↗</span>
        </a>

        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

      </div>
    </header>
  )
}

import { useState } from 'react'
import { portfolio } from '../data/portfolio.js'
import ArrowIcon from './ArrowIcon.jsx'

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const initials = portfolio.name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label={`${portfolio.name}, home`}>
        <span className="brand-mark">{initials}</span>
        <span>{portfolio.name}</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>

      <nav
        className={`site-nav${menuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label="Primary navigation"
      >
        {navigation.map((item) => (
          <a
            href={item.href}
            key={item.label}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a
          className="nav-cta"
          href={portfolio.email ? `mailto:${portfolio.email}` : `tel:${portfolio.phone}`}
          onClick={() => setMenuOpen(false)}
        >
          Let&apos;s talk <ArrowIcon diagonal />
        </a>
      </nav>
    </header>
  )
}

export default Header

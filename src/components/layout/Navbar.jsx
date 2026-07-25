import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { ThemeToggle } from '../ui/ThemeToggle.jsx'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const MenuIcon = isMenuOpen ? X : Menu

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <nav className="nav container" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Zakaria Amchich home">
          <span>Z</span>
          <span>A</span>
        </a>
        <div
          className={`nav__links ${isMenuOpen ? 'nav__links--open' : ''}`}
          id="primary-navigation"
          aria-label="Portfolio sections"
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </div>
        <div className="nav__actions">
          <ThemeToggle />
          <button
            className="icon-button nav__menu"
            type="button"
            aria-controls="primary-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            <MenuIcon aria-hidden="true" size={20} />
          </button>
        </div>
      </nav>
    </header>
  )
}

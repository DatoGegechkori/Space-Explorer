import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme, useLanguage } from '../hooks/useAppContext'
import './Navbar.scss'

function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { language, toggleLanguage, t } = useLanguage()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/gallery', label: t('nav.gallery') },
    { to: '/launches', label: t('nav.launches') },
    { to: '/favorites', label: t('nav.favorites') },
  ]

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand" onClick={() => setOpen(false)}>
          <span className="navbar__brand-dot" />
          Space Explorer
        </NavLink>

        <button
          className="navbar__toggle"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
          <ul>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => (isActive ? 'is-active' : '')}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <button className="navbar__pill" onClick={toggleLanguage} type="button">
              {language === 'en' ? 'KA' : 'EN'}
            </button>
            <button
              className="navbar__pill navbar__pill--icon"
              onClick={toggleTheme}
              type="button"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar

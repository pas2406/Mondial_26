import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Emblem from './Emblem.jsx'

const links = [
  { to: '/', label: 'Équipes', end: true },
  { to: '/groupes', label: 'Groupes' },
  { to: '/palmares', label: 'Palmarès' },
  { to: '/buteurs', label: 'Buteurs' },
  { to: '/recompenses', label: 'Récompenses' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <Emblem size={42} />
          <span className="brand__text">
            Mondial <span className="brand__accent">26</span>
          </span>
        </NavLink>

        <button
          className="navbar__toggle"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

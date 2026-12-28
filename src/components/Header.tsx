import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { site } from '../site'

const links = [
  { to: '/decors', label: 'Décors' },
  { to: '/#deroule', label: 'Déroulé' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location])

  return (
    <header
      className="repaint sticky top-0 z-30"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Link to="/" className="flex min-h-11 items-center font-serif text-xl leading-tight">
          {site.name}
        </Link>
        <nav aria-label="Navigation principale" className="hidden items-center gap-8 font-medium md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className="flex min-h-11 items-center underline-offset-8 hover:underline">
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn min-h-11! py-2!">
            Demander un devis
          </Link>
        </nav>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen(!open)}
          className="-mr-2.5 grid size-11 place-items-center md:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav
        id="menu"
        aria-label="Menu mobile"
        hidden={!open}
        className="repaint wrap absolute inset-x-0 top-full border-t border-ink pb-6 md:hidden"
      >
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="block py-3 font-serif text-3xl">
            {l.label}
          </Link>
        ))}
        <Link to="/contact" className="btn mt-4 w-full">
          Demander un devis
        </Link>
      </nav>
    </header>
  )
}

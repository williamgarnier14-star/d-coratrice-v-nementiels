import { Link } from 'react-router-dom'
import { events, site } from '../site'

export default function Footer() {
  return (
    <footer className="bg-ink py-12 text-white">
      <div className="wrap flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="font-serif text-2xl">{site.name}</p>
          <p className="mt-1 text-white/80">Décoratrice événementielle</p>
          <p className="mt-6 text-sm text-white/80">© {new Date().getFullYear()}. Mentions légales à compléter.</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-10 sm:grid-cols-3">
          {events.map((e) => (
            <li key={e.slug}>
              <Link to={`/decors/${e.slug}`} className="flex min-h-11 items-center underline-offset-4 hover:underline focus-visible:outline-white">
                {e.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

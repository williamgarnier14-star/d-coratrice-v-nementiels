import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { events, photo } from '../site'
import type { HomeState } from './Home'

export default function EventPage() {
  const { slug, position = '1' } = useParams()
  const navigate = useNavigate()
  const touchX = useRef<number | null>(null)
  const event = events.find((e) => e.slug === slug)
  const count = event?.decors.length ?? 0
  const index = Number(position) - 1
  const decor = event?.decors[index]

  const show = (i: number) =>
    // Remplacer l'adresse : « Précédent » ramène à l'accueil, pas à la photo d'avant.
    navigate(`/decors/${slug}/${((i + count) % count) + 1}`, { replace: true })

  useEffect(() => {
    scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  useEffect(() => {
    if (event) document.title = `Décoration ${event.name.toLowerCase()} : ${decor?.title ?? ''}`
  }, [event, decor])

  useEffect(() => {
    if (!event) return
    // La photo suivante est prête avant le clic.
    new Image().src = photo(event.slug, (index + 1) % count)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') show(index + 1)
      if (e.key === 'ArrowLeft') show(index - 1)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  if (!event) return <Navigate to="/" replace />
  if (!decor) return <Navigate to={`/decors/${event.slug}`} replace />

  const quote: HomeState = { target: 'contact', occasion: event.name, decor: decor.title }
  const arrow =
    'grid size-14 place-items-center rounded-full bg-blush text-forest transition-colors hover:bg-white'

  return (
    <main className="min-h-svh transition-colors duration-500" style={{ backgroundColor: event.color }}>
      <div className="lg:grid lg:min-h-svh lg:grid-cols-[5fr_7fr]">
        <div
          className="relative h-[56svh] min-h-72 touch-pan-y overflow-hidden lg:sticky lg:top-0 lg:order-2 lg:h-svh"
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX
          }}
          onTouchEnd={(e) => {
            const delta = e.changedTouches[0].clientX - (touchX.current ?? 0)
            if (Math.abs(delta) > 50) show(index + (delta < 0 ? 1 : -1))
          }}
        >
          <img
            key={`${slug}-${index}`}
            src={photo(event.slug, index)}
            alt={decor.alt}
            fetchPriority="high"
            className="animate-reveal h-full w-full object-cover motion-reduce:animate-none"
          />
          <div className="absolute right-4 bottom-4 flex gap-2 md:right-8 md:bottom-8">
            <button type="button" aria-label="Décor précédent" onClick={() => show(index - 1)} className={arrow}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" aria-label="Décor suivant" onClick={() => show(index + 1)} className={arrow}>
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
          <p className="absolute bottom-4 left-4 rounded-full bg-forest/85 px-4 py-2 text-sm md:bottom-8 md:left-8">
            Photo d’inspiration
          </p>
        </div>

        <div className="flex min-w-0 flex-col justify-end gap-8 px-4 py-10 md:px-8 lg:pt-28 lg:pb-8">
          <div>
            <h1 className="font-serif text-5xl leading-none tracking-tight text-blush xl:text-7xl">{event.name}</h1>
            <p className="mt-4 max-w-[42ch] text-lg leading-relaxed text-white/90">{event.intro}</p>
          </div>
          <div aria-live="polite" className="lg:min-h-36">
            <h2 className="font-serif text-3xl leading-tight">{decor.title}</h2>
            <p className="mt-2 max-w-[42ch] leading-relaxed text-white/90">{decor.text}</p>
          </div>
          <ul className="grid max-w-md grid-cols-4 gap-2" aria-label="Décors">
            {event.decors.map((d, i) => (
              <li key={d.title}>
                <button
                  type="button"
                  aria-label={d.title}
                  aria-current={i === index}
                  onClick={() => show(i)}
                  className={`block aspect-3/4 w-full overflow-hidden rounded-t-full rounded-b-xl border-3 transition-colors ${
                    i === index ? 'border-blush' : 'border-transparent hover:border-white/60'
                  }`}
                >
                  <img src={photo(event.slug, i, true)} alt="" className="h-full w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
          <Link
            to="/"
            state={quote}
            className="inline-flex min-h-12 items-center justify-center self-start rounded-full bg-blush px-8 py-3 text-center font-semibold text-forest transition-colors hover:bg-white"
          >
            Demander un devis pour ce décor
          </Link>
        </div>
      </div>

      <nav aria-label="Autres événements" className="relative bg-forest px-4 py-12 md:px-8">
        <h2 className="font-serif text-3xl text-blush">Voir un autre événement</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {events
            .filter((e) => e.slug !== slug)
            .map((e) => (
              <li key={e.slug}>
                <Link
                  to={`/decors/${e.slug}`}
                  className="flex h-full min-h-20 items-center gap-4 overflow-hidden rounded-2xl pr-3 transition-[filter] hover:brightness-125"
                  style={{ backgroundColor: e.color }}
                >
                  <img src={photo(e.slug, 0, true)} alt="" className="hidden h-24 w-24 shrink-0 object-cover sm:block" />
                  <span className="p-4 font-serif text-xl leading-tight sm:p-0 md:text-2xl">{e.name}</span>
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </main>
  )
}

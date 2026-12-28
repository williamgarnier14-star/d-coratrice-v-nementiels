import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import DecorDialog from '../components/DecorDialog'
import type { GalleryItem } from '../components/DecorDialog'
import Photo from '../components/Photo'
import { events } from '../site'

export default function Decors() {
  const { slug } = useParams()
  const [open, setOpen] = useState<number | null>(null)
  const event = events.find((e) => e.slug === slug)

  useEffect(() => {
    setOpen(null)
    document.title = event ? `Décoration ${event.name.toLowerCase()}` : 'Tous les décors : mariage, anniversaire, baptême, entreprise'
  }, [event])

  if (slug && !event) return <Navigate to="/decors" replace />

  const items: GalleryItem[] = (event ? [event] : events).flatMap((e) =>
    e.decors.map((decor) => ({ decor, event: e.name })),
  )
  const tabs = [{ slug: '', name: 'Tous' }, ...events]

  return (
    <>
      <div className="repaint pt-8 lg:pt-14">
        <div className="wrap lg:min-h-52">
          <h1 className="text-5xl lg:text-8xl">{event?.name ?? 'Tous les décors'}</h1>
          <p className="mt-4 max-w-[52ch] text-lg">
            {event?.intro ?? 'Des idées pour chaque événement. Touchez une photo pour la voir en grand.'}
          </p>
        </div>
        <nav aria-label="Choisir un événement" className="wrap mt-8 overflow-x-auto [scrollbar-width:none]">
          <ul className="flex w-max gap-1">
            {tabs.map((t) => {
              const current = t.slug === (slug ?? '')
              return (
                <li key={t.slug}>
                  <Link
                    to={t.slug ? `/decors/${t.slug}` : '/decors'}
                    aria-current={current ? 'page' : undefined}
                    className={`flex min-h-12 items-center px-4 font-semibold whitespace-nowrap focus-visible:outline-offset-[-4px] ${current ? 'bg-white' : 'hover:bg-white/45'}`}
                  >
                    {t.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <div className="wrap pt-10 pb-20 lg:pb-28">
        <ul className={`gap-x-6 sm:columns-2 lg:gap-x-10 ${event ? '' : 'lg:columns-3'}`}>
          {items.map(({ decor, event: name }, i) => (
            <li key={decor.photo} className="mb-10 break-inside-avoid">
              <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left">
                <span className="block overflow-hidden">
                  <Photo
                    decor={decor}
                    sizes={event ? '(min-width: 640px) 48vw, 94vw' : '(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 94vw'}
                    className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-3 block font-serif text-2xl leading-tight underline-offset-4 group-hover:underline">
                  {decor.title}
                </span>
                {!event && <span className="mt-0.5 block text-ink/80">{name}</span>}
              </button>
            </li>
          ))}
        </ul>
        <p className="max-w-[60ch] text-ink/80">
          Ces photos sont des inspirations : votre décor est composé pour votre lieu, votre date et votre budget.
        </p>
      </div>

      {open !== null && items[open] && (
        <DecorDialog items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </>
  )
}

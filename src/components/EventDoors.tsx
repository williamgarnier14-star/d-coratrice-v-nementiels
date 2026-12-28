import { Link } from 'react-router-dom'
import { events, photo } from '../site'

export default function EventDoors() {
  return (
    <section
      id="decors"
      tabIndex={-1}
      aria-labelledby="titre-decors"
      className="relative z-20 bg-forest px-4 pt-28 pb-24 outline-none md:px-8 md:pt-32 md:pb-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <h2 id="titre-decors" className="font-serif text-5xl leading-none tracking-tight text-blush lg:text-7xl">
          Quel événement préparez-vous ?
        </h2>
        <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/85">
          Choisissez une porte pour découvrir les décors.
        </p>
        <ul className="mt-12 flex flex-col gap-3 lg:mt-16 lg:h-[min(620px,75svh)] lg:flex-row">
          {events.map((event) => (
            <li
              key={event.slug}
              className="min-w-0 transition-[flex-grow] duration-500 ease-out focus-within:grow-[2.2] hover:grow-[2.2] motion-reduce:transition-none lg:flex-[1_1_0%]"
            >
              <Link
                to={`/decors/${event.slug}`}
                className="group relative flex h-44 items-end overflow-hidden rounded-3xl sm:h-56 lg:h-full lg:rounded-t-[999px]"
                style={{ backgroundColor: event.color }}
              >
                <img
                  src={photo(event.slug, 0)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span
                  className="absolute inset-0"
                  style={{ backgroundImage: `linear-gradient(to top, ${event.color} 12%, transparent 62%)` }}
                />
                <span className="relative p-5 lg:p-6">
                  <span className="block font-serif text-3xl leading-none lg:text-4xl">{event.name}</span>
                  <span className="mt-2 block text-base text-white/90 underline underline-offset-4">
                    Voir les {event.decors.length} décors
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

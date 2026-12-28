import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, reducedMotion } from '../lib/gsap'
import { events, photo } from '../site'

type Props = { children: string; intro: string; onPreview: (slug: string | null) => void }

export default function ScrollFloat({ children, intro, onPreview }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTrigger = { trigger: document.body, start: 'top top', end: '+=600', scrub: 1.5 }
      if (reducedMotion()) {
        gsap.to(rootRef.current, { autoAlpha: 0, ease: 'none', scrollTrigger: { ...scrollTrigger, scrub: true } })
        return
      }
      gsap
        .timeline({ scrollTrigger })
        .to('.intro', { autoAlpha: 0, duration: 0.5, ease: 'none' }, 0)
        .fromTo(
          '.char',
          { opacity: 1, yPercent: 0, scaleY: 1, scaleX: 1, transformOrigin: '50% 0%' },
          { opacity: 0, yPercent: 250, scaleY: 1.2, scaleX: 0.9, stagger: 0.05, ease: 'power2.inOut', duration: 1 },
          0,
        )
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-0 z-10 flex h-svh flex-col justify-end overflow-hidden p-4 md:p-8"
    >
      <div className="intro absolute inset-0 -z-10 bg-[linear-gradient(to_top_right,rgb(8_30_22/0.85),rgb(8_30_22/0.5)_40%,transparent_75%)]" />
      <p className="intro mb-4 max-w-[26ch] text-lg leading-snug font-medium [text-shadow:0_1px_16px_rgb(0_0_0/0.7)] md:mb-6 md:text-2xl">
        {intro}
      </p>
      <h1
        aria-label={children.replace('\n', ' ')}
        className="hero-title font-dirtyline font-black"
        style={{ lineHeight: 0.85, letterSpacing: '0%' }}
      >
        {children.split('\n').map((line) => (
          <span key={line} aria-hidden="true" className="block">
            {line.split(' ').map((word, w) => (
              <span key={w}>
                {w > 0 && ' '}
                <span className="inline-block whitespace-nowrap">
                  {[...word].map((char, i) => (
                    <span key={i} className="char inline-block">
                      {char}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </span>
        ))}
      </h1>
      <nav aria-label="Décors par événement" className="intro hero-doors mt-6">
        <ul className="pointer-events-auto -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 lg:overflow-visible">
          {events.map((event) => (
            <li key={event.slug} className="w-24 shrink-0 snap-start scroll-ml-4 xl:w-28">
              <Link
                to={`/decors/${event.slug}`}
                onMouseEnter={() => onPreview(event.slug)}
                onMouseLeave={() => onPreview(null)}
                onFocus={() => onPreview(event.slug)}
                onBlur={() => onPreview(null)}
                className="group block text-center text-sm leading-tight font-semibold"
              >
                <img
                  src={photo(event.slug, 0, true)}
                  alt=""
                  className="mb-2 h-28 w-full rounded-t-full rounded-b-xl border-3 border-blush object-cover transition-colors group-hover:border-white xl:h-36"
                />
                <span className="block min-h-9">{event.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

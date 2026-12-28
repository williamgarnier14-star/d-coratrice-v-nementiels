import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap, onMouse, reducedMotion } from '../lib/gsap'
import { events, photo } from '../site'

const scenes = ['accueil', 'lustres', 'fleurs']

/** Décor de fond : trois scènes qui se fondent au scroll, plus l'aperçu de la porte survolée. */
export default function Backdrop({ preview }: { preview: string | null }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const still = reducedMotion()
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: still ? true : 1 },
      })
      if (!still) tl.fromTo('.scene', { scale: 1 }, { scale: 1.35, duration: 1 }, 0)
      tl.fromTo('.scene-1', { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.2)
      tl.fromTo('.scene-2', { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.6)
    }, rootRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const el = mouseRef.current!
    const stop = onMouse((x, y) =>
      gsap.to(el, { x: x * 30, y: y * 30, duration: 1.5, ease: 'power2.out', overwrite: 'auto' }),
    )
    return () => {
      stop()
      gsap.killTweensOf(el)
    }
  }, [])

  return (
    <div ref={rootRef} className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div ref={mouseRef} className="absolute -inset-8">
        {scenes.map((name, i) => (
          <img
            key={name}
            src={`/images/scenes/${name}.webp`}
            alt=""
            fetchPriority={i === 0 ? 'high' : 'low'}
            className={`scene scene-${i} absolute inset-0 h-full w-full object-cover ${i ? 'opacity-0' : ''}`}
          />
        ))}
        {events.map(({ slug }) => (
          <div
            key={slug}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${preview === slug ? 'opacity-100' : 'opacity-0'}`}
            style={preview === slug ? { backgroundImage: `url(${photo(slug, 0)})` } : undefined}
          />
        ))}
      </div>
    </div>
  )
}

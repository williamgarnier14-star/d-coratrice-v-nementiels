import { useLayoutEffect, useRef } from 'react'
import { gsap, onMouse, reducedMotion } from '../lib/gsap'
import { events } from '../site'

const occasions = events.map((e) => e.name)

export default function GlassPanel() {
  const sectionRef = useRef<HTMLElement>(null)
  const slideRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const panel = panelRef.current!
    const ctx = gsap.context(() => {
      if (reducedMotion()) return
      gsap.fromTo(
        slideRef.current,
        { y: '100%' },
        {
          y: '0%',
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom bottom', scrub: 1.5 },
        },
      )
    })
    const stop = onMouse((x, y) =>
      gsap.to(panel, {
        x: x * 20,
        y: y * 20,
        rotationY: x * 4,
        rotationX: -y * 4,
        duration: 1,
        ease: 'power3.out',
        overwrite: 'auto',
      }),
    )
    return () => {
      stop()
      gsap.killTweensOf(panel)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="a-propos"
      tabIndex={-1}
      aria-labelledby="titre-a-propos"
      className="absolute bottom-0 z-20 flex h-svh w-full items-end justify-center px-4 outline-none md:px-8"
    >
      <div
        ref={slideRef}
        className="mb-8 h-[900px] max-h-[min(85svh,calc(100svh-7.5rem))] w-full max-w-[1250px]"
        style={{ perspective: 1000 }}
      >
        <div
          ref={panelRef}
          className="glass flex h-full flex-col overflow-hidden"
          style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
        >
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-5 text-center md:gap-6 md:px-8">
            <h2 id="titre-a-propos" className="font-serif text-base text-white/70 italic md:text-lg">
              À propos
            </h2>
            <p className="panel-heading max-w-[1000px] font-serif tracking-tight text-balance">
              Je transforme des salles vides en décors <span className="italic">vivants</span>. Fleurs, lumières et
              matières donnent à votre <span className="italic">fête</span> une allure qui n’est{' '}
              <span className="italic">qu’à vous</span>.
            </p>
          </div>
          <div className="shrink-0 overflow-hidden border-t border-white/10 py-6 opacity-40 transition-opacity hover:opacity-100">
            <p className="sr-only">{occasions.join(', ')}</p>
            <div aria-hidden="true" className="marquee-track animate-marquee flex w-max">
              {Array.from({ length: 4 }, () => occasions)
                .flat()
                .map((name, i) => (
                  <span key={i} className="px-8 text-sm font-semibold tracking-widest uppercase">
                    {name}
                  </span>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useLayoutEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../lib/gsap'

export default function ScrollFloat({ children, intro }: { children: string; intro: string }) {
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
        .to('.intro', { opacity: 0, duration: 0.5, ease: 'none' }, 0)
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
      <div className="intro absolute inset-0 -z-10 bg-[linear-gradient(to_top_right,rgb(0_0_0/0.75),rgb(0_0_0/0.45)_35%,transparent_65%)]" />
      <p className="intro mb-4 max-w-[26ch] text-lg leading-snug font-medium [text-shadow:0_1px_16px_rgb(0_0_0/0.7)] md:mb-6 md:text-2xl">
        {intro}
      </p>
      <h1
        aria-label={children.replace('\n', ' ')}
        className="font-dirtyline font-black"
        style={{ fontSize: 'clamp(4rem, 15vw, 317px)', lineHeight: 0.85, letterSpacing: '0%' }}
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
    </div>
  )
}

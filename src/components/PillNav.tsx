import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { gsap, reducedMotion } from '../lib/gsap'

const items = [
  { label: 'Accueil', target: 'accueil' },
  { label: 'À propos', target: 'a-propos' },
  { label: 'Décors', target: 'decors' },
  { label: 'Contact', target: 'contact' },
]

type GoTo = (e: MouseEvent, target: string) => void

function scrollToSection(target: string) {
  const y = target === 'accueil' ? 0 : `#${target}`
  gsap.to(window, {
    scrollTo: { y, autoKill: true },
    duration: reducedMotion() ? 0 : 3,
    ease: 'power3.inOut',
    overwrite: true,
  })
  // Le focus suit le défilement pour les visiteurs au clavier.
  document.getElementById(target)?.focus({ preventScroll: true })
}

function Pill({ label, target, goTo }: (typeof items)[number] & { goTo: GoTo }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const timeline = useRef<gsap.core.Timeline>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const d = reducedMotion() ? 0.01 : 0.4
      timeline.current = gsap
        .timeline({ paused: true, defaults: { duration: d, ease: 'power2.out' } })
        .fromTo('.circle', { xPercent: -50, yPercent: 50, scale: 0 }, { scale: 3 }, 0)
        .fromTo('.label', { yPercent: 0 }, { yPercent: -100 }, 0)
        .fromTo('.label-hover', { yPercent: 100 }, { yPercent: 0 }, 0)
    }, ref)
    return () => ctx.revert()
  }, [])

  const enter = () => timeline.current?.play()
  const leave = () => timeline.current?.reverse()

  return (
    <a
      ref={ref}
      href={`#${target}`}
      onClick={(e) => goTo(e, target)}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={leave}
      className="relative isolate flex h-10 shrink-0 items-center overflow-hidden rounded-[50px] bg-blush px-6 py-2 text-forest"
    >
      <span className="circle absolute bottom-0 left-1/2 -z-10 aspect-square w-full rounded-full bg-forest" />
      <span className="relative block overflow-hidden whitespace-nowrap">
        <span className="label block">{label}</span>
        <span className="label-hover absolute inset-0 text-white" aria-hidden="true">
          {label}
        </span>
      </span>
    </a>
  )
}

export default function PillNav() {
  const navRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const flowerRef = useRef<SVGSVGElement>(null)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const goTo: GoTo = (e, target) => {
    e.preventDefault()
    if (pathname === '/') scrollToSection(target)
    else navigate('/', { state: { target } })
  }

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from(logoRef.current, { scale: 0, duration: 0.6, ease: 'back.out(1.7)' })
      gsap.from('.nav-items', { width: 0, duration: 0.6, delay: 0.2, ease: 'power2.out', clearProps: 'width' })
    }, navRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      navRef.current?.querySelector('button')?.focus()
    }
    const onOutside = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(false)
    }
    addEventListener('keydown', onKey)
    addEventListener('pointerdown', onOutside)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('pointerdown', onOutside)
    }
  }, [open])

  const spin = () => {
    if (!reducedMotion()) gsap.to(flowerRef.current, { rotation: '+=360', duration: 0.2, overwrite: true })
  }
  const line = 'absolute left-3 h-0.5 w-6 bg-white transition-transform duration-300 motion-reduce:transition-none'

  return (
    <nav
      ref={navRef}
      aria-label="Navigation principale"
      className="fixed inset-x-4 top-6 z-100 mx-auto flex items-center justify-between gap-2 text-sm font-semibold tracking-[0.05em] uppercase md:inset-x-0 md:w-fit"
    >
      <a
        ref={logoRef}
        href="#accueil"
        aria-label="Retour à l'accueil"
        onClick={(e) => {
          setOpen(false)
          goTo(e, 'accueil')
        }}
        onMouseEnter={spin}
        className="grid size-12 shrink-0 place-items-center rounded-full bg-forest"
      >
        <svg ref={flowerRef} viewBox="8 8 32 32" className="size-7 fill-white" aria-hidden="true">
          <path d="M24 24c-7-3-8-14 0-14s7 11 0 14Zm0 0c3-7 14-8 14 0s-11 7-14 0Zm0 0c7 3 8 14 0 14s-7-11 0-14Zm0 0c-3 7-14 8-14 0s11-7 14 0Z" />
        </svg>
      </a>

      <div className="nav-items hidden h-12 items-center gap-1 overflow-hidden rounded-[50px] bg-forest p-1 md:flex">
        {items.map((item) => (
          <Pill key={item.target} {...item} goTo={goTo} />
        ))}
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        onClick={() => setOpen(!open)}
        className="relative size-12 rounded-full bg-forest md:hidden"
      >
        <span className={`${line} top-[19px] ${open ? 'translate-y-1 rotate-45' : ''}`} />
        <span className={`${line} top-[27px] ${open ? '-translate-y-1 -rotate-45' : ''}`} />
      </button>

      <div
        id="menu-mobile"
        className={`absolute inset-x-0 top-14 flex flex-col gap-1 rounded-[28px] bg-forest p-1 transition-[opacity,translate,visibility] duration-200 md:hidden ${
          open ? 'visible opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        {items.map(({ label, target }) => (
          <a
            key={target}
            href={`#${target}`}
            onClick={(e) => {
              setOpen(false)
              goTo(e, target)
            }}
            className="flex min-h-12 items-center rounded-[50px] bg-blush px-6 text-forest active:bg-forest active:text-white"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  )
}

import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)
// La barre d'adresse mobile ne doit pas recalculer les animations en plein scroll.
ScrollTrigger.config({ ignoreMobileResize: true })

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Suit la souris, de -1 à 1 sur chaque axe. Inactif au doigt et en mouvement réduit. */
export function onMouse(move: (x: number, y: number) => void) {
  if (reducedMotion() || !matchMedia('(hover: hover)').matches) return () => {}
  const handler = (e: MouseEvent) =>
    move((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)
  addEventListener('mousemove', handler)
  return () => removeEventListener('mousemove', handler)
}

export { gsap, ScrollTrigger }

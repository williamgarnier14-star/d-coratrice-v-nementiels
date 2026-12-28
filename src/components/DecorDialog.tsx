import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import type { Decor } from '../site'
import Photo from './Photo'

export type GalleryItem = { decor: Decor; event: string }
type Props = { items: GalleryItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }

export default function DecorDialog({ items, index, onIndex, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const touchX = useRef(0)
  const { decor, event } = items[index]
  const step = (n: number) => onIndex((index + n + items.length) % items.length)

  useEffect(() => {
    const dialog = ref.current!
    if (!dialog.open) dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      dialog.close()
    }
  }, [])

  const round = 'grid size-12 place-items-center bg-ink text-white hover:bg-[#51275b]'

  return (
    <dialog
      ref={ref}
      aria-labelledby="titre-decor"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
      }}
      className="repaint m-auto h-dvh max-h-none w-full max-w-none text-ink landscape:md:h-[min(90dvh,56rem)] landscape:md:w-[min(94vw,80rem)]"
    >
      <div className="flex h-full flex-col overflow-y-auto landscape:md:grid landscape:md:grid-cols-[1fr_22rem] landscape:md:overflow-hidden">
        <div
          className="h-[58dvh] shrink-0 touch-pan-y bg-ink landscape:md:h-full landscape:md:min-h-0"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const delta = e.changedTouches[0].clientX - touchX.current
            if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1)
          }}
        >
          <Photo key={decor.photo} decor={decor} sizes="(min-width: 768px) 70vw, 100vw" className="h-full w-full object-contain" />
        </div>
        <div className="flex flex-1 flex-col p-5 landscape:md:overflow-y-auto landscape:md:p-8">
          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-1">
              <button type="button" aria-label="Décor précédent" onClick={() => step(-1)} className={round}>
                <ChevronLeft aria-hidden="true" />
              </button>
              <button type="button" aria-label="Décor suivant" onClick={() => step(1)} className={round}>
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
            <button type="button" aria-label="Fermer" onClick={onClose} className="grid size-12 place-items-center">
              <X aria-hidden="true" />
            </button>
          </div>
          <div aria-live="polite" className="mt-6 landscape:md:mt-auto">
            <h2 id="titre-decor" className="text-4xl">
              {decor.title}
            </h2>
            <p className="mt-1 font-semibold">{event}</p>
            <p className="mt-4">{decor.text}</p>
          </div>
          <Link to="/contact" state={{ event, decor: decor.title }} className="btn mt-8">
            Demander un devis pour ce décor
          </Link>
        </div>
      </div>
    </dialog>
  )
}

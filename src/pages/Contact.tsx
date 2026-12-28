import { useEffect } from 'react'
import QuoteForm from '../components/QuoteForm'
import { site } from '../site'
import type { Swatch } from '../site'

export default function Contact({ swatch, onSwatch }: { swatch: Swatch; onSwatch: (s: Swatch) => void }) {
  useEffect(() => {
    document.title = 'Demander un devis de décoration événementielle'
  }, [])
  return (
    <div className="repaint">
      <div className="wrap grid gap-10 pt-8 pb-20 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:pt-16 lg:pb-28">
        <div>
          <h1 className="text-[clamp(2.5rem,5vw,4.5rem)]">
            <span className="whitespace-nowrap">Racontez-moi</span> votre fête
          </h1>
          <p className="mt-6 max-w-[42ch] text-lg">
            Une date, un lieu, une couleur : quelques lignes suffisent. Le reste, on le construit ensemble.
          </p>
          {site.phone && (
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="mt-6 inline-flex min-h-11 items-center font-serif text-2xl underline underline-offset-4">
              {site.phone}
            </a>
          )}
          <img
            key={swatch.slug}
            src={`/images/couleurs/${swatch.slug}-detail.webp`}
            alt=""
            className="unroll mt-10 hidden aspect-4/5 w-full max-w-sm object-cover lg:block"
          />
        </div>
        <QuoteForm swatch={swatch} onSwatch={onSwatch} />
      </div>
    </div>
  )
}

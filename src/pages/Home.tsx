import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Photo from '../components/Photo'
import Swatches from '../components/Swatches'
import { events, swatches } from '../site'
import type { Swatch } from '../site'

const steps = [
  { title: 'On se parle', text: "Vous me donnez la date, le lieu, le nombre d’invités et ce que vous aimez." },
  { title: 'Je dessine le décor', text: 'Vous recevez une planche avec les couleurs, les fleurs et le mobilier, accompagnée du devis.' },
  { title: "J’installe", text: 'Le jour venu, tout est en place avant vos premiers invités.' },
  { title: 'Je remballe', text: "La fête finie, je démonte et j’emporte le décor. Vous n’avez rien à ranger." },
]

const spans = ['md:col-span-7', 'md:col-span-5', 'md:col-span-4', 'md:col-span-4', 'md:col-span-4']

export default function Home({ swatch, onSwatch }: { swatch: Swatch; onSwatch: (s: Swatch) => void }) {
  useEffect(() => {
    document.title = 'Décoratrice événementielle : mariages, fêtes et réceptions'
    // Les autres couleurs se préparent une fois la page affichée.
    const timer = setTimeout(() => {
      for (const s of swatches) new Image().src = `/images/couleurs/${s.slug}.webp`
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <section className="repaint">
        <div className="wrap pt-4 lg:pt-6">
          <h1 className="max-w-[17ch] text-[clamp(2.5rem,min(6.2vw,12svh),6.75rem)] lg:max-w-[25ch]">
            Votre fête, décorée jusqu’au dernier bouquet
          </h1>
          <div className="mt-6 flex flex-col gap-8 lg:mt-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[46ch]">
              <p className="text-lg">
                Décoratrice événementielle pour mariages, anniversaires, baptêmes et soirées d’entreprise. Choisissez une
                couleur, je construis le décor autour.
              </p>
              <Link to="/contact" className="btn mt-5">
                Demander un devis
              </Link>
            </div>
            <Swatches value={swatch} onChange={onSwatch} label="Choisissez votre couleur" />
          </div>
        </div>
        <div className="wrap mt-8 grid grid-cols-[2fr_1fr] gap-2 pb-4 md:gap-4 md:pb-14 lg:grid-cols-[3fr_1fr]">
          <img
            key={swatch.slug}
            src={`/images/couleurs/${swatch.slug}.webp`}
            alt={swatch.alt}
            fetchPriority="high"
            className="unroll h-[52svh] min-h-72 w-full object-cover lg:h-[74svh]"
          />
          <img
            key={`${swatch.slug}-detail`}
            src={`/images/couleurs/${swatch.slug}-detail.webp`}
            alt=""
            className="unroll h-[52svh] min-h-72 w-full object-cover lg:h-[74svh]"
          />
        </div>
      </section>

      <section aria-labelledby="evenements" className="wrap py-20 lg:py-32">
        <h2 id="evenements" className="max-w-[18ch] text-4xl lg:text-6xl">
          Que fêtez-vous ?
        </h2>
        <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-12 lg:mt-14 lg:gap-x-8 lg:gap-y-16">
          {events.map((event, i) => (
            <li key={event.slug} className={spans[i]}>
              <Link to={`/decors/${event.slug}`} className="group block">
                <span className={`block overflow-hidden ${i < 2 ? 'aspect-3/2 md:aspect-auto md:h-[clamp(20rem,38vw,36rem)]' : 'aspect-3/2 md:aspect-square'}`}>
                  <Photo
                    decor={event.decors[0]}
                    alt=""
                    sizes="(min-width: 768px) 55vw, 94vw"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </span>
                <h3 className="mt-4 text-3xl">{event.name}</h3>
                <p className="mt-2 max-w-[46ch]">{event.intro}</p>
                <span className="mt-2 inline-block font-semibold underline decoration-2 underline-offset-4">
                  Voir les {event.decors.length} décors
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="deroule" aria-labelledby="titre-deroule" className="bg-ink py-20 text-white lg:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <h2 id="titre-deroule" className="text-4xl lg:text-6xl">
            Vous profitez, je m’occupe du décor
          </h2>
          <ol className="grid gap-10">
            {steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] sm:grid-cols-[5rem_1fr]">
                <span aria-hidden="true" className="font-serif text-4xl leading-none text-tint transition-colors duration-500 sm:text-5xl">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-2xl sm:text-3xl">{step.title}</h3>
                  <p className="mt-2 max-w-[48ch] text-white/85">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="repaint py-20 lg:py-28">
        <div className="wrap flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-[16ch] text-4xl lg:text-7xl">Une date en tête ? Parlons-en.</h2>
          <Link to="/contact" className="btn">
            Demander un devis
          </Link>
        </div>
      </section>
    </>
  )
}

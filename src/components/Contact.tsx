import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { events, site } from '../site'
import type { HomeState } from './Home'

export default function Contact() {
  const { state } = useLocation() as { state: HomeState }
  const [message, setMessage] = useState('')

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!site.email) {
      setMessage("Le formulaire n'est pas encore relié : ajoutez votre adresse e-mail dans src/site.ts.")
      return
    }
    const data = new FormData(e.currentTarget)
    const get = (key: string) => String(data.get(key) ?? '').trim()
    const date = get('date') ? new Date(`${get('date')}T12:00`).toLocaleDateString('fr-FR') : 'à définir'
    const subject = `Demande de devis : ${get('occasion')}`
    const body = [`Nom : ${get('nom')}`, `Occasion : ${get('occasion')}`, `Date : ${date}`, '', get('projet')].join('\r\n')
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setMessage(`Votre messagerie s'ouvre avec la demande déjà rédigée. Rien ne s'affiche ? Écrivez à ${site.email}.`)
  }

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="titre-contact"
      className="relative z-20 flex min-h-svh flex-col justify-end px-4 pt-28 pb-8 outline-none md:px-8"
    >
      <div className="glass mx-auto w-full max-w-[1250px] p-5 md:p-10 lg:p-14" style={{ backgroundColor: 'rgb(8 30 22 / 0.72)' }}>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="titre-contact" className="font-serif text-5xl leading-none tracking-tight text-blush lg:text-7xl">
              Parlons de votre fête
            </h2>
            <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-white/85">
              Une date, un lieu, une envie de couleur : quelques lignes suffisent pour commencer.
            </p>
            {site.phone && (
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="mt-6 inline-flex min-h-11 items-center text-lg underline underline-offset-4">
                {site.phone}
              </a>
            )}
          </div>
          <form onSubmit={submit} className="grid min-w-0 gap-5 sm:grid-cols-2">
            <label className="grid min-w-0 gap-2 sm:col-span-2">
              Votre nom
              <input className="field" name="nom" autoComplete="name" required />
            </label>
            <label className="grid min-w-0 gap-2">
              Occasion
              <select className="field" name="occasion" defaultValue={state?.occasion}>
                {[...events.map((e) => e.name), 'Autre'].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className="grid min-w-0 gap-2">
              Date (facultatif)
              <input className="field min-w-0 appearance-none" type="date" name="date" />
            </label>
            <label className="grid min-w-0 gap-2 sm:col-span-2">
              Votre projet
              <textarea className="field" name="projet" rows={4} maxLength={1200} required defaultValue={state?.decor && `Le décor « ${state.decor} » me plaît. `} />
            </label>
            <button
              type="submit"
              className="min-h-12 rounded-[50px] bg-blush px-8 font-semibold text-forest transition-colors hover:bg-white sm:col-span-2 sm:justify-self-start"
            >
              Demander un devis
            </button>
            <p role="status" className="empty:hidden sm:col-span-2">
              {message}
            </p>
          </form>
        </div>
        <footer className="mt-12 border-t border-white/15 pt-6 text-sm text-white/80">
          © {new Date().getFullYear()} {site.name}. Mentions légales [À COMPLÉTER].
        </footer>
      </div>
    </section>
  )
}

import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { events, site } from '../site'
import type { Swatch } from '../site'
import Swatches from './Swatches'

type Props = { swatch: Swatch; onSwatch: (s: Swatch) => void }

export default function QuoteForm({ swatch, onSwatch }: Props) {
  const state = useLocation().state as { event?: string; decor?: string } | null
  const [message, setMessage] = useState('')

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!site.email) {
      setMessage("Le formulaire n’est pas encore relié : ajoutez l’adresse e-mail dans src/site.ts.")
      return
    }
    const data = new FormData(e.currentTarget)
    const get = (key: string) => String(data.get(key) ?? '').trim()
    const date = get('date') ? new Date(`${get('date')}T12:00`).toLocaleDateString('fr-FR') : 'à définir'
    const body = [
      `Nom : ${get('nom')}`,
      `Événement : ${get('evenement')}`,
      `Date : ${date}`,
      `Lieu : ${get('lieu') || 'à définir'}`,
      `Couleur : ${swatch.name}`,
      '',
      get('projet'),
    ].join('\r\n')
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Demande de devis : ${get('evenement')}`)}&body=${encodeURIComponent(body)}`
    setMessage(`Votre messagerie s’ouvre avec la demande déjà rédigée. Rien ne s’affiche ? Écrivez à ${site.email}.`)
  }

  const label = 'grid min-w-0 content-start gap-1.5 font-semibold'
  return (
    <form onSubmit={submit} className="grid min-w-0 gap-5 sm:grid-cols-2">
      <label className={label}>
        Votre nom
        <input className="field font-normal" name="nom" autoComplete="name" required />
      </label>
      <label className={label}>
        Événement
        <select className="field font-normal" name="evenement" defaultValue={state?.event}>
          {[...events.map((e) => e.name), 'Autre'].map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <label className={label}>
        Date (facultatif)
        <input className="field appearance-none font-normal" type="date" name="date" />
      </label>
      <label className={label}>
        Lieu (facultatif)
        <input className="field font-normal" name="lieu" />
      </label>
      <div className="sm:col-span-2">
        <Swatches value={swatch} onChange={onSwatch} label="Couleur principale" />
      </div>
      <label className={`${label} sm:col-span-2`}>
        Votre projet
        <textarea
          className="field font-normal"
          name="projet"
          rows={5}
          maxLength={1200}
          required
          defaultValue={state?.decor && `Le décor « ${state.decor} » me plaît. `}
        />
      </label>
      <button type="submit" className="btn sm:justify-self-start">
        Demander un devis
      </button>
      <p role="status" className="font-semibold empty:hidden sm:col-span-2">
        {message}
      </p>
    </form>
  )
}

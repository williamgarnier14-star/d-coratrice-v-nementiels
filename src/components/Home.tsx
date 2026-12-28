import { useLayoutEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Backdrop from './Backdrop'
import Contact from './Contact'
import EventDoors from './EventDoors'
import GlassPanel from './GlassPanel'
import ScrollFloat from './ScrollFloat'

export type HomeState = { target?: string; occasion?: string; decor?: string } | null

export default function Home() {
  const { state } = useLocation() as { state: HomeState }
  const [preview, setPreview] = useState<string | null>(null)

  useLayoutEffect(() => {
    document.title = 'Décoratrice événementielle : mariages, fêtes et réceptions'
  }, [])

  // Arrivée depuis la page d'un événement : on se place directement sur la section demandée.
  useLayoutEffect(() => {
    if (state?.target) document.getElementById(state.target)?.scrollIntoView({ behavior: 'instant' })
  }, [state])

  return (
    <>
      <Backdrop preview={preview} />
      <main>
        <div id="accueil" style={{ position: 'relative', height: '350vh' }}>
          <ScrollFloat
            intro="Décoratrice événementielle pour vos mariages, fêtes et réceptions"
            onPreview={setPreview}
          >
            {'Place à\nla fête'}
          </ScrollFloat>
          <GlassPanel />
        </div>
        <EventDoors />
        <Contact />
      </main>
    </>
  )
}

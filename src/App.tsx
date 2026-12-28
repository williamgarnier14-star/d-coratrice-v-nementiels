import Contact from './components/Contact'
import GlassPanel from './components/GlassPanel'
import PillNav from './components/PillNav'
import ScrollFloat from './components/ScrollFloat'
import ScrollVideo from './components/ScrollVideo'
import Services from './components/Services'
import { VIDEO_ORIGIN, VIDEO_SRC } from './site'

export default function App() {
  return (
    <>
      <ScrollVideo src={VIDEO_SRC} fallbackSrc={VIDEO_ORIGIN} />
      <PillNav />
      <main>
        <div id="accueil" style={{ position: 'relative', height: '350vh' }}>
          <ScrollFloat intro="Décoratrice événementielle pour vos mariages, fêtes et réceptions">
            {'Place à\nla fête'}
          </ScrollFloat>
          <GlassPanel />
        </div>
        <Services />
        <Contact />
      </main>
    </>
  )
}

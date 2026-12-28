import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import Contact from './pages/Contact'
import Decors from './pages/Decors'
import Home from './pages/Home'
import { swatches } from './site'

function ScrollToTarget() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    // Passer d’un événement à l’autre garde les onglets sous la main.
    else scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  const [swatch, setSwatch] = useState(swatches[0])

  useEffect(() => {
    document.documentElement.style.setProperty('--tint', swatch.hex)
  }, [swatch])

  return (
    <BrowserRouter>
      <ScrollToTarget />
      <div className="flex min-h-svh flex-col" style={{ '--tint': swatch.hex } as React.CSSProperties}>
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home swatch={swatch} onSwatch={setSwatch} />} />
            <Route path="/decors/:slug?" element={<Decors />} />
            <Route path="/contact" element={<Contact swatch={swatch} onSwatch={setSwatch} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import EventPage from './components/EventPage'
import Home from './components/Home'
import PillNav from './components/PillNav'

export default function App() {
  return (
    <BrowserRouter>
      <PillNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/decors/:slug/:position?" element={<EventPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

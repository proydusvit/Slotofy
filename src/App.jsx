import { Routes, Route, useLocation } from 'react-router-dom'
import { CurtainProvider, useCurtain } from './context/CurtainContext'
import HomePage from './pages/HomePage/HomePage'
import SongPage from './pages/SongPage/SongPage'
import styles from './components/Header/Header.module.css'

function Curtains() {
  const { active } = useCurtain()
  if (!active) return null
  return (
    <>
      <div className={styles.curtainLeft} />
      <div className={styles.curtainRight} />
    </>
  )
}

function AppRoutes() {
  const location = useLocation()
  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<HomePage />} />
      <Route path="/song/:slug" element={<SongPage />} />
    </Routes>
  )
}

export default function App() {
  return (
    <CurtainProvider>
      <Curtains />
      <AppRoutes />
    </CurtainProvider>
  )
}

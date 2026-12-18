import { useState } from 'react'
import { Link, useMatch, useNavigate } from 'react-router-dom'
import { useTracks } from '../../hooks/useTracks'
import { useCurtain } from '../../context/CurtainContext'
import Confetti from '../Confetti/Confetti'
import SlotMachine from '../SlotMachine/SlotMachine'
import Roulette from '../Games/Roulette'
import DiceRoll from '../Games/DiceRoll'
import HigherLower from '../Games/HigherLower'
import CoinFlip from '../Games/CoinFlip'
import ScratchCard from '../Games/ScratchCard'
import Blackjack from '../Games/Blackjack'
import Mines from '../Games/Mines'
import Cups from '../Games/Cups'
import styles from './Header.module.css'

const GAMES = [SlotMachine, Roulette, DiceRoll, HigherLower, CoinFlip, ScratchCard, Blackjack, Mines, Cups]

export default function Header() {
  const match = useMatch('/song/:slug')
  const { tracks } = useTracks()
  const navigate = useNavigate()
  const { trigger: triggerCurtain } = useCurtain()
  const [showGame, setShowGame] = useState(false)
  const [nextSlug, setNextSlug] = useState(null)
  const [gameIndex, setGameIndex] = useState(0)
  const [showConfetti, setShowConfetti] = useState(false)

  const albumTracks = tracks.filter(t => !t.isIntro)
  const firstAlbumTrack = albumTracks[0]

  const handleAlbumClick = (e) => {
    e.preventDefault()
    if (!firstAlbumTrack) return
    setShowConfetti(true)
    triggerCurtain()
    setTimeout(() => navigate(`/song/${firstAlbumTrack.slug}`), 2100)
    setTimeout(() => setShowConfetti(false), 7000)
  }

  let navContent = null
  let downloadBtn = null

  if (match) {
    const currentSlug = match.params.slug
    const currentTrack = tracks.find(t => t.slug === currentSlug)

    downloadBtn = currentTrack?.audioSrc ? (
      <a
        href={currentTrack.audioSrc}
        download={`${currentTrack.artist} — ${currentTrack.title}.mp3`}
        className={styles.download}
      >
        <img src="/mp3_btn.png" alt="Скачати пісню" style={{ height: '120px', width: '120px' }} />
      </a>
    ) : null

    if (currentTrack?.isIntro) {
      navContent = (
        <a href="#" className={styles.albumBtn} onClick={handleAlbumClick}>
          🎵 До альбому "Friendship" →
        </a>
      )
    } else {
      const currentIndex = albumTracks.findIndex(t => t.slug === currentSlug)
      const prevTrack = currentIndex > 0 ? albumTracks[currentIndex - 1] : null
      const nextTrack = currentIndex < albumTracks.length - 1 ? albumTracks[currentIndex + 1] : null

      navContent = (
        <>
          {prevTrack && (
            <Link to={`/song/${prevTrack.slug}`} className={styles.back}>← Минула пісня</Link>
          )}
          {nextTrack && (
            <button
              className={styles.next}
              onClick={() => {
                setNextSlug(nextTrack.slug)
                setGameIndex(currentIndex % GAMES.length)
                setShowGame(true)
              }}
            >
              Наступна пісня →
            </button>
          )}
        </>
      )
    }
  }

  const ActiveGame = GAMES[gameIndex]

  return (
    <>
      {showConfetti && <Confetti />}

      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          <img src="/logo.png" alt="Logo" width={170} height={50}/>
        </Link>
        {match && <div className={styles.nav}>{navContent}</div>}
        {downloadBtn}
      </header>

      {showGame && (
        <ActiveGame
          onWin={() => {
            setShowGame(false)
            navigate(`/song/${nextSlug}`)
          }}
          onClose={() => setShowGame(false)}
        />
      )}
    </>
  )
}

import { useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTrack } from '../../hooks/useTracks'
import Header from '../../components/Header/Header'
import Player from '../../components/Player/Player'
import styles from './SongPage.module.css'

export default function SongPage() {
  const { slug } = useParams()
  const { track, loading, error } = useTrack(slug)
  const playerRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [artistState, setArtistState] = useState('idle')

  const handleArtistClick = () => {
    if (artistState !== 'idle') return
    setArtistState('animating')
    setTimeout(() => setArtistState('revealed'), 2000)
  }

  if (loading) {
    return (
      <div className={styles.page}>
        <Header />
        <div className={styles.status}>Завантаження...</div>
      </div>
    )
  }

  if (error || !track) {
    return (
      <div className={styles.page}>
        <Header />
        <div className={styles.status}>
          {error ? `Помилка: ${error}` : 'Пісню не знайдено.'}
          {' '}<Link to="/">← Назад до списку</Link>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page} style={track.bgImage ? { backgroundImage: `url(${track.bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' } : { background: '#121212' }}>

      <Header />
      <div className={styles.content}>
      <main className={styles.main}>
        <h1 className={styles.title}>
          <span
            className={
              artistState === 'idle' ? styles.artistIdle :
              artistState === 'animating' ? styles.artistAnimating :
              styles.artistRevealed
            }
            onClick={handleArtistClick}
            title={artistState === 'idle' ? 'Натисни щоб дізнатись' : ''}
          >{track.artist}</span>
          {' — '}{track.title}
        </h1>
        {track.videoSrc && (
          <div className={styles.videoWrapper}>
            <video src={track.videoSrc} controls className={styles.videoInner} />
            <img src="/photo/videoporder.png" className={styles.videoFrame} alt="" />
          </div>
        )}
        <div className={styles.magnitolaWrapper}>
          <div className={styles.magnitolaFrame}>
            <img src="/photo/magnitola.png" className={styles.magnitolaImg} alt="" />
            <div className={styles.magnitolaDisplay}>
              <span className={styles.magnitolaText}>{track.artist} — {track.title}</span>
            </div>
            <button
              className={styles.magnitolaKnobBtn}
              onClick={() => playerRef.current?.toggle()}
              aria-label={isPlaying ? 'Пауза' : 'Відтворити'}
            >
              {isPlaying ? '⏸' : '▶'}
            </button>
          </div>
          <Player
            ref={playerRef}
            audioSrc={track.audioSrc}
            title={track.title}
            artist={track.artist}
            fallbackDuration={track.duration}
            hidePlayBtn
            hideMeta
            onPlayStateChange={setIsPlaying}
          />
        </div>
<section className={styles.section}>
          <h2 className={styles.sectionTitle}>Текст пісні</h2>
          <pre className={styles.lyrics}>{track.lyrics}</pre>
        </section>

      </main>
      </div>
    </div>
  )
}

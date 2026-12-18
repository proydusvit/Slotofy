import { useState } from 'react'
import styles from './MiniPlayer.module.css'

function fmt(s) {
  if (!s || isNaN(s)) return '0:00'
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${sec.toString().padStart(2, '0')}`
}

export default function MiniPlayer({ song, isPlaying, currentTime, duration, onPlayPause, onSeek, onClose }) {
  const [artistRevealed, setArtistRevealed] = useState(false)
  const pct = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className={styles.player}>
      <div className={styles.info}>
        {song.cover && <img src={song.cover} alt="" className={styles.cover} />}
        <div className={styles.meta}>
          <span className={styles.title}>{song.title}</span>
          <span
            className={`${styles.artist} ${artistRevealed ? styles.artistRevealed : styles.artistBlurred}`}
            onClick={() => setArtistRevealed(true)}
            title={artistRevealed ? '' : 'Натисни щоб розкрити'}
          >
            {song.artist}
          </span>
        </div>
      </div>

      <div className={styles.controls}>
        <button className={styles.playBtn} onClick={onPlayPause}>
          {isPlaying ? '⏸' : '▶'}
        </button>
        <span className={styles.time}>{fmt(currentTime)}</span>
        <div className={styles.seekBar} onClick={e => {
          const rect = e.currentTarget.getBoundingClientRect()
          onSeek(((e.clientX - rect.left) / rect.width) * duration)
        }}>
          <div className={styles.seekFill} style={{ width: `${pct}%` }} />
          <div className={styles.seekThumb} style={{ left: `${pct}%` }} />
        </div>
        <span className={styles.time}>{fmt(duration)}</span>
      </div>

      <button className={styles.closeBtn} onClick={onClose} title="Закрити">✕</button>
    </div>
  )
}

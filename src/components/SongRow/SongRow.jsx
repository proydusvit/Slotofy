import { useNavigate } from 'react-router-dom'
import styles from './SongRow.module.css'

export default function SongRow({ song, isPlaying, onTogglePlay, index }) {
  const navigate = useNavigate()

  return (
    <div className={`${styles.row} ${isPlaying ? styles.rowActive : ''}`}>
      <span className={styles.num}>{String(index + 1).padStart(2, '0')}</span>

      <button
        className={styles.playBtn}
        aria-label={isPlaying ? 'Pause' : 'Play'}
        onClick={() => onTogglePlay(song.id)}
      >
        <span className={styles.playIcon}>{isPlaying ? '⏸' : '▶'}</span>
      </button>

      {song.cover
        ? <img src={song.cover} alt="" className={styles.cover} />
        : <div className={styles.cover} />
      }

      <span className={styles.info}>
        <span className={styles.title}>{song.title}</span>
      </span>

      <span className={styles.duration}>{song.duration}</span>

      <button
        className={styles.detailBtn}
        aria-label="Детальніше"
        onClick={() => navigate(`/song/${song.slug}`)}
      >
        <span className={styles.arrow}>→</span>
      </button>
    </div>
  )
}

import { useState, useRef, useEffect, forwardRef, useImperativeHandle } from 'react'
import styles from './Player.module.css'
import Waveform from './Waveform'

function formatTime(seconds) {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

const Player = forwardRef(function Player(
  { audioSrc, title, artist, fallbackDuration = '', cover, hidePlayBtn = false, hideMeta = false, onPlayStateChange },
  ref
) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)

  useEffect(() => {
    const audio = audioRef.current
    const onTimeUpdate = () => setCurrentTime(audio.currentTime)
    const onLoadedMetadata = () => setDuration(audio.duration)
    const onEnded = () => { setIsPlaying(false); onPlayStateChange?.(false) }
    const onPlay = () => { setIsPlaying(true); onPlayStateChange?.(true) }
    const onPause = () => { setIsPlaying(false); onPlayStateChange?.(false) }
    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [])

  useImperativeHandle(ref, () => ({
    toggle: () => {
      if (audioRef.current.paused) {
        audioRef.current.play().catch(() => {})
      } else {
        audioRef.current.pause()
      }
    }
  }))

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {})
    }
  }

  const handleSeek = (e) => {
    const time = Number(e.target.value)
    audioRef.current.currentTime = time
    setCurrentTime(time)
  }

  const handleVolume = (e) => {
    const vol = Number(e.target.value)
    audioRef.current.volume = vol
    setVolume(vol)
  }

  return (
    <div className={styles.player} style={cover ? { backgroundImage: `url(${cover})` } : undefined}>
      <audio ref={audioRef} src={audioSrc} />
      {!hideMeta && (
        <div className={styles.meta}>
          <span className={styles.artist}>{artist}</span>
          <span className={styles.title}>{title}</span>
        </div>
      )}
      {!hidePlayBtn && (
        <button
          className={styles.playBtn}
          onClick={togglePlay}
          aria-label={isPlaying ? 'Пауза' : 'Відтворити'}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
      )}
      <Waveform audioRef={audioRef} isPlaying={isPlaying} />
      <div className={styles.progressRow}>
        <span className={styles.time}>{formatTime(currentTime)}</span>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={currentTime}
          onChange={handleSeek}
          className={styles.seekBar}
          aria-label="Прогрес"
        />
        <span className={styles.time}>
          {duration > 0 ? formatTime(duration) : fallbackDuration}
        </span>
      </div>
      <div className={styles.volumeRow}>
        <span className={styles.volumeIcon}>🔊</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={handleVolume}
          className={styles.volumeBar}
          aria-label="Гучність"
        />
      </div>
    </div>
  )
})

export default Player

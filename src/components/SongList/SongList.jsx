import { useState, useRef, useEffect } from 'react'
import SongRow from '../SongRow/SongRow'
import MiniPlayer from '../MiniPlayer/MiniPlayer'
import styles from './SongList.module.css'

export default function SongList({ songs = [] }) {
  const [playingId, setPlayingId] = useState(null)
  const [isActuallyPlaying, setIsActuallyPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onPlay    = () => setIsActuallyPlaying(true)
    const onPause   = () => setIsActuallyPlaying(false)
    const onTime    = () => setCurrentTime(audio.currentTime)
    const onMeta    = () => setDuration(audio.duration || 0)
    const onEnded   = () => { setPlayingId(null); setIsActuallyPlaying(false) }
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onMeta)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onMeta)
      audio.removeEventListener('ended', onEnded)
    }
  }, [])

  const handleTogglePlay = (id) => {
    const audio = audioRef.current
    if (!audio) return
    if (playingId === id) {
      isActuallyPlaying ? audio.pause() : audio.play().catch(() => {})
    } else {
      audio.src = songs.find(s => s.id === id)?.audioSrc || ''
      setPlayingId(id)
      setCurrentTime(0)
      setDuration(0)
      audio.play().catch(() => {})
    }
  }

  const seek = (time) => {
    const audio = audioRef.current
    if (audio) audio.currentTime = time
  }

  const playingSong = songs.find(s => s.id === playingId) || null

  return (
    <>
      <audio ref={audioRef} preload="none" />
      <div className={styles.list}>
        {songs.map((song, i) => (
          <SongRow
            key={song.id}
            song={song}
            index={i}
            isPlaying={playingId === song.id && isActuallyPlaying}
            onTogglePlay={handleTogglePlay}
          />
        ))}
      </div>
      {playingSong && (
        <MiniPlayer
          song={playingSong}
          isPlaying={isActuallyPlaying}
          currentTime={currentTime}
          duration={duration}
          onPlayPause={() => handleTogglePlay(playingId)}
          onSeek={seek}
          onClose={() => { audioRef.current?.pause(); setPlayingId(null); setIsActuallyPlaying(false) }}
        />
      )}
    </>
  )
}

import { useMemo } from 'react'
import styles from './Confetti.module.css'

const COLORS = ['#ffd700','#ff4500','#1db954','#00bfff','#ff69b4','#fff','#ff6a00','#7fff00']

export default function Confetti() {
  const pieces = useMemo(() => Array.from({ length: 80 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 1.5,
    duration: 2.5 + Math.random() * 2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    size: 6 + Math.random() * 8,
    rotate: Math.random() * 360,
    drift: (Math.random() - 0.5) * 200,
  })), [])

  return (
    <div className={styles.wrap}>
      {pieces.map(p => (
        <div
          key={p.id}
          className={styles.piece}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.5,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            '--drift': `${p.drift}px`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  )
}

import { useMemo } from 'react'
import styles from './Snow.module.css'

const FLAKE_COUNT = 60

export default function Snow() {
  const flakes = useMemo(() => Array.from({ length: FLAKE_COUNT }, (_, i) => {
    const size = Math.random() * 6 + 2
    const left = Math.random() * 100
    const delay = Math.random() * 10
    const duration = Math.random() * 8 + 6
    const drift = (Math.random() - 0.5) * 80
    return { id: i, size, left, delay, duration, drift }
  }), [])

  return (
    <div className={styles.container}>
      {flakes.map(f => (
        <div
          key={f.id}
          className={styles.flake}
          style={{
            width: f.size,
            height: f.size,
            left: `${f.left}%`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
    </div>
  )
}

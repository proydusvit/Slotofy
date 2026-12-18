import { useState } from 'react'
import styles from './Pachinko.module.css'

const PEGS = [
  [60, 80], [140, 80], [220, 80],
  [20, 140], [100, 140], [180, 140], [260, 140],
  [60, 200], [140, 200], [220, 200],
  [20, 260], [100, 260], [180, 260], [260, 260],
]

const SLOTS = [
  { x: 20,  label: '❌', win: false },
  { x: 70,  label: '✅', win: true },
  { x: 120, label: '❌', win: false },
  { x: 170, label: '✅', win: true },
  { x: 220, label: '❌', win: false },
  { x: 270, label: '❌', win: false },
]

export default function Pachinko({ onWin, onClose }) {
  const [dropping, setDropping] = useState(false)
  const [result, setResult] = useState(null)
  const [ballPos, setBallPos] = useState({ x: 150, y: -20 })
  const [landed, setLanded] = useState(null)

  const drop = () => {
    setDropping(true)
    setResult(null)
    setLanded(null)
    const won = Math.random() < 0.4
    const pool = SLOTS.filter(s => s.win === won)
    const slot = pool[Math.floor(Math.random() * pool.length)]
    setBallPos({ x: 150, y: -20 })
    setTimeout(() => setBallPos({ x: slot.x + 10, y: 300 }), 50)
    setTimeout(() => {
      setLanded(slot)
      setResult(won ? 'win' : 'lose')
      setDropping(false)
    }, 2000)
  }

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.machine}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <div className={styles.title}>🔵 Пачінко</div>
        <div className={styles.subtitle}>Упусти кулю — потрапи в ✅</div>

        <div className={styles.board}>
          {PEGS.map(([x, y], i) => (
            <div key={i} className={styles.peg} style={{ left: x, top: y }} />
          ))}
          {SLOTS.map((s, i) => (
            <div key={i} className={`${styles.slot} ${s.win ? styles.slotWin : styles.slotLose}`} style={{ left: s.x }}>
              {s.label}
            </div>
          ))}
          {(dropping || result) && (
            <div className={styles.ball} style={{
              left: ballPos.x,
              top: ballPos.y,
              transition: dropping ? 'left 1.8s cubic-bezier(0.4,0,0.6,1), top 1.8s cubic-bezier(0.2,0,0.8,1)' : 'none'
            }} />
          )}
        </div>

        {!dropping && result === null && (
          <button className={styles.actionBtn} onClick={drop}>🔵 Пустити кулю!</button>
        )}
        {dropping && <div className={styles.spinningText}>Летить...</div>}
        {result === 'win' && (
          <div className={styles.resultBox}>
            <div className={styles.winText}>✅ В лузу! Пощастило 🍀</div>
            <button className={styles.nextBtn} onClick={onWin}>🎵 На наступну пісню →</button>
          </div>
        )}
        {result === 'lose' && (
          <div className={styles.resultBox}>
            <div className={styles.loseText}>❌ Мимо... ще спроба</div>
            <button className={styles.actionBtn} onClick={drop}>🔵 Ще раз!</button>
          </div>
        )}
      </div>
    </div>
  )
}

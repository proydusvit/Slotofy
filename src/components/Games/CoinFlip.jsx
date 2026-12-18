import { useState } from 'react'
import styles from './CoinFlip.module.css'
import Confetti from '../Confetti/Confetti'

export default function CoinFlip({ onWin, onClose }) {
  const [flipping, setFlipping] = useState(false)
  const [result, setResult] = useState(null)
  const [flipClass, setFlipClass] = useState('')

  const flip = () => {
    setFlipping(true)
    setResult(null)
    setFlipClass('')
    const won = Math.random() < 0.4
    setTimeout(() => {
      setFlipClass(won ? styles.flipWin : styles.flipLose)
    }, 20)
    setTimeout(() => {
      setResult(won ? 'win' : 'lose')
      setFlipping(false)
    }, 1620)
  }

  return (
      <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      {result === 'win' && <Confetti />}
      <div className={styles.machine}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <div className={styles.title}>🪙 Монетка</div>
        <div className={styles.subtitle}>Орел — переходиш, Решка — ні</div>

        <div className={styles.coinScene}>
          <div className={`${styles.coin} ${flipClass}`}>
            <div className={styles.front}>🦅<br/>ОРЕЛ</div>
            <div className={styles.back}>⚜️<br/>РЕШКА</div>
          </div>
        </div>

        {!flipping && result === null && (
          <button className={styles.actionBtn} onClick={flip}>🪙 Підкинути монету!</button>
        )}
        {flipping && <div className={styles.spinningText}>Летить...</div>}
        {result === 'win' && (
          <div className={styles.resultBox}>
            <div className={styles.winText}>🦅 Орел! Пощастило 🍀</div>
            <button className={styles.nextBtn} onClick={onWin}>🎵 На наступну пісню →</button>
          </div>
        )}
        {result === 'lose' && (
          <div className={styles.resultBox}>
            <div className={styles.loseText}>⚜️ Решка... не цього разу 😬</div>
            <button className={styles.actionBtn} onClick={flip}>🪙 Ще раз підкинути</button>
          </div>
        )}
      </div>
    </div>
  )
}

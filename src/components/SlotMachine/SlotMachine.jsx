import { useState, useEffect, useRef } from 'react'
import styles from './SlotMachine.module.css'
import Confetti from '../Confetti/Confetti'

const NUMS = ['0','1','2','3','4','5','6','7','8','9']

export default function SlotMachine({ onWin, onClose }) {
  const [spinning, setSpinning] = useState(false)
  const [reels, setReels] = useState(['7', '7', '7'])
  const [result, setResult] = useState(null)
  const intervalRef = useRef(null)

  const spin = () => {
    setSpinning(true)
    setResult(null)

    const won = Math.random() < 0.35

    intervalRef.current = setInterval(() => {
      setReels([
        NUMS[Math.floor(Math.random() * 10)],
        NUMS[Math.floor(Math.random() * 10)],
        NUMS[Math.floor(Math.random() * 10)],
      ])
    }, 70)

    setTimeout(() => {
      clearInterval(intervalRef.current)
      if (won) {
        setReels(['7', '7', '7'])
        setResult('win')
      } else {
        let r1, r2, r3
        do {
          r1 = NUMS[Math.floor(Math.random() * 10)]
          r2 = NUMS[Math.floor(Math.random() * 10)]
          r3 = NUMS[Math.floor(Math.random() * 10)]
        } while (r1 === '7' && r2 === '7' && r3 === '7')
        setReels([r1, r2, r3])
        setResult('lose')
      }
      setSpinning(false)
    }, 2800)
  }

  useEffect(() => () => clearInterval(intervalRef.current), [])

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      {result === 'win' && <Confetti />}
      <div className={styles.machine}>
        <button className={styles.close} onClick={onClose}>✕</button>

        <div className={styles.title}>🎲 Іспитаєм удачу</div>
        <div className={styles.subtitle}>7️⃣7️⃣7️⃣ збереш — на наступну пісню попадеш 🎵</div>

        <div className={styles.reels}>
          {reels.map((val, i) => (
            <div
              key={i}
              className={`${styles.reel} ${spinning ? styles.reelSpinning : ''} ${result === 'win' ? styles.reelWin : ''}`}
            >
              {val}
            </div>
          ))}
        </div>

        {!spinning && result === null && (
          <button className={styles.spinBtn} onClick={spin}>⛽ Дати газ</button>
        )}
        {spinning && (
          <div className={styles.spinningText}>Заправляєм бак...</div>
        )}
        {result === 'win' && (
          <div className={styles.resultBox}>
            <div className={styles.winText}>Повезло в цей раз🍀</div>
            <button className={styles.nextBtn} onClick={onWin}>
              🎵 Перейти на наступну пісню →
            </button>
          </div>
        )}
        {result === 'lose' && (
          <div className={styles.resultBox}>
            <div className={styles.loseText}>😬 Що знову зепку в'єбав? 💀</div>
            <button className={styles.spinBtn} onClick={spin}>⛽ Дать газу ще раз</button>
          </div>
        )}
      </div>
    </div>
  )
}

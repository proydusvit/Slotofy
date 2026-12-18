import { useState } from 'react'
import styles from './DiceRoll.module.css'
import Confetti from '../Confetti/Confetti'

const DOTS = {
  1: [[1,1]],
  2: [[0,0],[2,2]],
  3: [[0,0],[1,1],[2,2]],
  4: [[0,0],[0,2],[2,0],[2,2]],
  5: [[0,0],[0,2],[1,1],[2,0],[2,2]],
  6: [[0,0],[0,2],[1,0],[1,2],[2,0],[2,2]],
}

function Die({ value, shaking }) {
  const dots = DOTS[value] || DOTS[1]
  return (
    <div className={`${styles.die} ${shaking ? styles.shaking : ''}`}>
      {dots.map(([r, c], i) => (
        <div key={i} className={styles.dot} style={{ gridRow: r + 1, gridColumn: c + 1 }} />
      ))}
    </div>
  )
}

export default function DiceRoll({ onWin, onClose }) {
  const [rolling, setRolling] = useState(false)
  const [dice, setDice] = useState([1, 1])
  const [result, setResult] = useState(null)

  const roll = () => {
    setRolling(true)
    setResult(null)
    const won = Math.random() < 0.4
    setTimeout(() => {
      let d1, d2
      if (won) {
        const combos = [[1,6],[2,5],[3,4],[4,3],[5,2],[6,1]]
        const c = combos[Math.floor(Math.random() * combos.length)]
        d1 = c[0]; d2 = c[1]
      } else {
        do {
          d1 = Math.ceil(Math.random() * 6)
          d2 = Math.ceil(Math.random() * 6)
        } while (d1 + d2 === 7 || d1 + d2 === 11)
      }
      setDice([d1, d2])
      setResult(won ? 'win' : 'lose')
      setRolling(false)
    }, 900)
  }

  return (
      <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      {result === 'win' && <Confetti />}
      <div className={styles.machine}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <div className={styles.title}>🎲 Кості</div>
        <div className={styles.subtitle}>Кинь 7 — потрапиш на наступну пісню</div>

        <div className={styles.diceRow}>
          <Die value={dice[0]} shaking={rolling} />
          <Die value={dice[1]} shaking={rolling} />
        </div>
        {result && <div className={styles.sum}>Сума: {dice[0] + dice[1]}</div>}

        {!rolling && result === null && (
          <button className={styles.actionBtn} onClick={roll}>🎲 Кидати!</button>
        )}
        {rolling && <div className={styles.spinningText}>Летять...</div>}
        {result === 'win' && (
          <div className={styles.resultBox}>
            <div className={styles.winText}>7️⃣ Сімка! Пощастило 🍀</div>
            <button className={styles.nextBtn} onClick={onWin}>🎵 На наступну пісню →</button>
          </div>
        )}
        {result === 'lose' && (
          <div className={styles.resultBox}>
            <div className={styles.loseText}>😬 Не 7... кидай ще раз</div>
            <button className={styles.actionBtn} onClick={roll}>🎲 Ще раз!</button>
          </div>
        )}
      </div>
    </div>
  )
}

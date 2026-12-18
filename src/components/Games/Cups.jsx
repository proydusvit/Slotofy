import { useState } from 'react'
import styles from './Cups.module.css'
import Confetti from '../Confetti/Confetti'

export default function Cups({ onWin, onClose }) {
  const [phase, setPhase] = useState('pick') // pick | shuffle | reveal
  const [chosen, setChosen] = useState(null)
  const [winCup, setWinCup] = useState(null)
  const [result, setResult] = useState(null)
  const [shuffleClass, setShuffleClass] = useState('')

  const pick = (i) => {
    if (phase !== 'pick') return
    const won = Math.random() < 0.4
    const winner = won ? i : [0,1,2].filter(x => x !== i)[Math.floor(Math.random() * 2)]
    setChosen(i)
    setWinCup(winner)
    setPhase('shuffle')
    setShuffleClass(styles.shuffling)
    setTimeout(() => {
      setShuffleClass('')
      setPhase('reveal')
      setResult(won ? 'win' : 'lose')
    }, 1600)
  }

  const retry = () => {
    setPhase('pick')
    setChosen(null)
    setWinCup(null)
    setResult(null)
    setShuffleClass('')
  }

  return (
      <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      {result === 'win' && <Confetti />}
      <div className={styles.machine}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <div className={styles.title}>🎩 Наперстки</div>
        <div className={styles.subtitle}>Під якою шляпою м'яч? Вгадай — і на наступну пісню</div>

        <div className={`${styles.cups} ${shuffleClass}`}>
          {[0,1,2].map(i => (
            <div key={i} className={styles.cupWrap}>
              <div
                className={`${styles.cup}
                  ${phase === 'pick' ? styles.cupClickable : ''}
                  ${chosen === i ? styles.cupChosen : ''}
                  ${phase === 'reveal' && winCup === i ? styles.cupWin : ''}
                `}
                onClick={() => pick(i)}
              >
                🎩
              </div>
              <div className={`${styles.ball} ${phase === 'reveal' && winCup === i ? styles.ballVisible : ''}`}>
                ⚽
              </div>
            </div>
          ))}
        </div>

        {phase === 'pick' && <div className={styles.hint}>Вибери чашку</div>}
        {phase === 'shuffle' && <div className={styles.spinningText}>Перемішую...</div>}

        {result === 'win' && (
          <div className={styles.resultBox}>
            <div className={styles.winText}>🎩 Вгадав! Пощастило 🍀</div>
            <button className={styles.nextBtn} onClick={onWin}>🎵 На наступну пісню →</button>
          </div>
        )}
        {result === 'lose' && (
          <div className={styles.resultBox}>
            <div className={styles.loseText}>😬 Не та чашка... ще раз</div>
            <button className={styles.actionBtn} onClick={retry}>🎩 Ще раз!</button>
          </div>
        )}
      </div>
    </div>
  )
}

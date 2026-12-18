import { useState } from 'react'
import styles from './HigherLower.module.css'
import Confetti from '../Confetti/Confetti'

const SUITS = ['♠','♥','♦','♣']
const FACES = ['A','2','3','4','5','6','7','8','9','10','J','Q','K']

function randCard() {
  return { suit: SUITS[Math.floor(Math.random()*4)], face: FACES[Math.floor(Math.random()*13)], val: Math.floor(Math.random()*13)+1 }
}

export default function HigherLower({ onWin, onClose }) {
  const [current, setCurrent] = useState(randCard)
  const [next, setNext] = useState(null)
  const [result, setResult] = useState(null)
  const [guessed, setGuessed] = useState(false)

  const guess = (dir) => {
    const won = Math.random() < 0.4
    const nextCard = randCard()
    if (won) nextCard.val = dir === 'higher' ? current.val + 1 + Math.floor(Math.random()*3) : current.val - 1 - Math.floor(Math.random()*3)
    nextCard.val = Math.max(1, Math.min(13, nextCard.val))
    nextCard.face = FACES[nextCard.val - 1]
    setNext(nextCard)
    setGuessed(true)
    setResult(won ? 'win' : 'lose')
  }

  const retry = () => {
    setCurrent(randCard())
    setNext(null)
    setResult(null)
    setGuessed(false)
  }

  const isRed = c => c && (c.suit === '♥' || c.suit === '♦')

  return (
      <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      {result === 'win' && <Confetti />}
      <div className={styles.machine}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <div className={styles.title}>🃏 Вище/Нижче</div>
        <div className={styles.subtitle}>Вгадай — наступна карта вища чи нижча?</div>

        <div className={styles.cardsRow}>
          <div className={`${styles.card} ${isRed(current) ? styles.red : ''}`}>
            <span className={styles.corner}>{current.suit}</span>
            <span className={styles.face}>{current.face}</span>
          </div>
          <div className={`${styles.card} ${guessed ? (isRed(next) ? styles.red : '') : styles.cardBack}`}>
            {guessed ? <>
              <span className={styles.corner}>{next.suit}</span>
              <span className={styles.face}>{next.face}</span>
            </> : <span className={styles.qmark}>?</span>}
          </div>
        </div>

        {!guessed && (
          <div className={styles.btnRow}>
            <button className={styles.actionBtn} onClick={() => guess('higher')}>⬆ Вище</button>
            <button className={styles.actionBtn} onClick={() => guess('lower')}>⬇ Нижче</button>
          </div>
        )}
        {result === 'win' && (
          <div className={styles.resultBox}>
            <div className={styles.winText}>🃏 Вгадав! Пощастило 🍀</div>
            <button className={styles.nextBtn} onClick={onWin}>🎵 На наступну пісню →</button>
          </div>
        )}
        {result === 'lose' && (
          <div className={styles.resultBox}>
            <div className={styles.loseText}>😬 Не вгадав... ще раз</div>
            <button className={styles.actionBtn} onClick={retry}>🃏 Ще раз!</button>
          </div>
        )}
      </div>
    </div>
  )
}

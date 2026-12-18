import { useState, useCallback } from 'react'
import styles from './ScratchCard.module.css'
import Confetti from '../Confetti/Confetti'

const SYMBOLS = ['🎵','💎','🍀','⭐','🎲','🔥','🎸']

function newGame() {
  const won = Math.random() < 0.4
  if (won) {
    const s = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
    return { symbols: [s, s, s], revealed: [false, false, false], result: null }
  }
  let syms
  do {
    syms = Array.from({length: 3}, () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)])
  } while (syms[0] === syms[1] && syms[1] === syms[2])
  return { symbols: syms, revealed: [false, false, false], result: null }
}

export default function ScratchCard({ onWin, onClose }) {
  const [game, setGame] = useState(newGame)

  const scratch = (i) => {
    if (game.revealed[i] || game.result !== null) return
    const next = [...game.revealed]; next[i] = true
    const result = next.every(Boolean)
      ? (game.symbols[0] === game.symbols[1] && game.symbols[1] === game.symbols[2] ? 'win' : 'lose')
      : null
    setGame(g => ({ ...g, revealed: next, result }))
  }

  const retry = () => setGame(newGame())

  return (
      <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      {game.result === 'win' && <Confetti />}
      <div className={styles.machine}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <div className={styles.title}>🎟 Скретч-картка</div>
        <div className={styles.subtitle}>Відкрий усі три — три однакових і ти пройшов!</div>

        <div className={styles.boxes}>
          {game.symbols.map((sym, i) => (
            <div key={i} className={`${styles.box} ${game.revealed[i] ? styles.boxRevealed : ''}`} onClick={() => scratch(i)}>
              {game.revealed[i] ? <span className={styles.sym}>{sym}</span> : <span className={styles.cover}>✦</span>}
            </div>
          ))}
        </div>

        {game.result === 'win' && (
          <div className={styles.resultBox}>
            <div className={styles.winText}>🎉 Три однакових! Пощастило 🍀</div>
            <button className={styles.nextBtn} onClick={onWin}>🎵 На наступну пісню →</button>
          </div>
        )}
        {game.result === 'lose' && (
          <div className={styles.resultBox}>
            <div className={styles.loseText}>😬 Різні символи... ще спроба</div>
            <button className={styles.actionBtn} onClick={retry}>🎟 Нова картка!</button>
          </div>
        )}
        {game.result === null && !game.revealed.every(Boolean) && (
          <div className={styles.hint}>Натискай на картки, щоб відкрити</div>
        )}
      </div>
    </div>
  )
}

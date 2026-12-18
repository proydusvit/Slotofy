import { useState } from 'react'
import styles from './Mines.module.css'
import Confetti from '../Confetti/Confetti'

const GRID = 16 // 4x4
const MINE_COUNT = 4

function newGame() {
  const won = Math.random() < 0.4
  const cells = Array(GRID).fill(null).map((_, i) => ({ id: i, revealed: false, isMine: false, isGem: false }))

  if (won) {
    // Place mines such that 3 safe gem spots exist for the player to find
    const mineIdxs = []
    while (mineIdxs.length < MINE_COUNT) {
      const idx = Math.floor(Math.random() * GRID)
      if (!mineIdxs.includes(idx)) mineIdxs.push(idx)
    }
    mineIdxs.forEach(i => { cells[i].isMine = true })
    const safeIdxs = cells.filter(c => !c.isMine).map(c => c.id)
    safeIdxs.forEach(i => { cells[i].isGem = true })
  } else {
    // Plant mines in first 3 spots player is likely to click (random spread)
    const mineIdxs = []
    while (mineIdxs.length < MINE_COUNT + 2) {
      const idx = Math.floor(Math.random() * GRID)
      if (!mineIdxs.includes(idx)) mineIdxs.push(idx)
    }
    mineIdxs.forEach(i => { cells[i].isMine = true })
    cells.forEach(c => { if (!c.isMine) c.isGem = true })
  }

  return { cells, gemsFound: 0, phase: 'play', won }
}

export default function Mines({ onWin, onClose }) {
  const [game, setGame] = useState(newGame)

  const reveal = (id) => {
    if (game.phase !== 'play') return
    const cell = game.cells[id]
    if (cell.revealed) return

    const cells = game.cells.map(c => c.id === id ? { ...c, revealed: true } : c)

    if (cell.isMine) {
      // reveal all mines
      const blown = cells.map(c => c.isMine ? { ...c, revealed: true } : c)
      setGame(g => ({ ...g, cells: blown, phase: 'lose' }))
      return
    }

    const gemsFound = game.gemsFound + 1
    if (gemsFound >= 3) {
      setGame(g => ({ ...g, cells, gemsFound, phase: 'win' }))
    } else {
      setGame(g => ({ ...g, cells, gemsFound }))
    }
  }

  const retry = () => setGame(newGame())

  return (
      <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      {game.phase === 'win' && <Confetti />}
      <div className={styles.machine}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <div className={styles.title}>💣 Міни</div>
        <div className={styles.subtitle}>Відкрий 3 алмази не підірвавшись — і ти на наступній пісні</div>

        <div className={styles.progress}>
          {[0,1,2].map(i => (
            <div key={i} className={`${styles.gem} ${game.gemsFound > i ? styles.gemFound : ''}`}>💎</div>
          ))}
        </div>

        <div className={styles.grid}>
          {game.cells.map(cell => (
            <div
              key={cell.id}
              className={`${styles.cell}
                ${cell.revealed && cell.isMine ? styles.cellMine : ''}
                ${cell.revealed && !cell.isMine ? styles.cellGem : ''}
                ${!cell.revealed && game.phase === 'play' ? styles.cellHidden : ''}
              `}
              onClick={() => reveal(cell.id)}
            >
              {cell.revealed ? (cell.isMine ? '💣' : '💎') : ''}
            </div>
          ))}
        </div>

        {game.phase === 'win' && (
          <div className={styles.resultBox}>
            <div className={styles.winText}>💎 3 алмази! Пощастило 🍀</div>
            <button className={styles.nextBtn} onClick={onWin}>🎵 На наступну пісню →</button>
          </div>
        )}
        {game.phase === 'lose' && (
          <div className={styles.resultBox}>
            <div className={styles.loseText}>💣 Підірвався! Ще спроба</div>
            <button className={styles.actionBtn} onClick={retry}>💣 Знову!</button>
          </div>
        )}
      </div>
    </div>
  )
}

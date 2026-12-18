import { useState } from 'react'
import styles from './Blackjack.module.css'
import Confetti from '../Confetti/Confetti'

const SUITS = ['♠','♥','♦','♣']
const FACES = ['A','2','3','4','5','6','7','8','9','10','J','Q','K']
const VALS  = { A:11, '2':2,'3':3,'4':4,'5':5,'6':6,'7':7,'8':8,'9':9,'10':10, J:10, Q:10, K:10 }

function randCard() {
  const f = FACES[Math.floor(Math.random()*13)]
  return { face: f, suit: SUITS[Math.floor(Math.random()*4)], val: VALS[f] }
}

function handVal(cards) {
  let sum = cards.reduce((s, c) => s + c.val, 0)
  let aces = cards.filter(c => c.face === 'A').length
  while (sum > 21 && aces > 0) { sum -= 10; aces-- }
  return sum
}

export default function Blackjack({ onWin, onClose }) {
  const [phase, setPhase] = useState('deal')
  const [player, setPlayer] = useState([])
  const [dealer, setDealer] = useState([])
  const [result, setResult] = useState(null)

  const deal = () => {
    const p = [randCard(), randCard()]
    const d = [randCard(), randCard()]
    setPlayer(p)
    setDealer(d)
    setPhase('play')
    setResult(null)
  }

  const hit = () => {
    const next = [...player, randCard()]
    setPlayer(next)
    if (handVal(next) > 21) finish(next, dealer, true)
  }

  const stand = () => {
    let d = [...dealer]
    while (handVal(d) < 17) d.push(randCard())
    finish(player, d, false)
  }

  const finish = (p, d, bust) => {
    setDealer(d)
    setPhase('done')
    if (bust) { setResult('lose'); return }
    const pv = handVal(p)
    const dv = handVal(d)
    if (dv > 21) { setResult('win'); return }
    setResult(pv > dv ? 'win' : 'lose')
  }

  const isRed = c => c.suit === '♥' || c.suit === '♦'

  return (
      <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      {result === 'win' && <Confetti />}
      <div className={styles.machine}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <div className={styles.title}>♠ Блекджек</div>
        <div className={styles.subtitle}>Набери більше за дилера не перевищивши 21</div>

        {phase === 'deal' && (
          <button className={styles.actionBtn} onClick={deal}>🃏 Роздати карти</button>
        )}

        {phase !== 'deal' && (
          <>
            <div className={styles.section}>
              <div className={styles.label}>Дилер {phase === 'done' ? `(${handVal(dealer)})` : ''}</div>
              <div className={styles.hand}>
                {dealer.map((c, i) => (
                  <div key={i} className={`${styles.card} ${phase !== 'done' && i === 1 ? styles.cardBack : (isRed(c) ? styles.red : '')}`}>
                    {phase !== 'done' && i === 1 ? '?' : <><span className={styles.corner}>{c.suit}</span><span className={styles.face}>{c.face}</span></>}
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.section}>
              <div className={styles.label}>Ти ({handVal(player)})</div>
              <div className={styles.hand}>
                {player.map((c, i) => (
                  <div key={i} className={`${styles.card} ${isRed(c) ? styles.red : ''}`}>
                    <span className={styles.corner}>{c.suit}</span>
                    <span className={styles.face}>{c.face}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {phase === 'play' && handVal(player) <= 21 && (
          <div className={styles.btnRow}>
            <button className={styles.actionBtn} onClick={hit}>+️ Ще</button>
            <button className={styles.actionBtn} onClick={stand}>✋ Стоп</button>
          </div>
        )}

        {result === 'win' && (
          <div className={styles.resultBox}>
            <div className={styles.winText}>♠ Переміг! Пощастило 🍀</div>
            <button className={styles.nextBtn} onClick={onWin}>🎵 На наступну пісню →</button>
          </div>
        )}
        {result === 'lose' && (
          <div className={styles.resultBox}>
            <div className={styles.loseText}>😬 Програв... ще партія?</div>
            <button className={styles.actionBtn} onClick={deal}>🃏 Знову!</button>
          </div>
        )}
      </div>
    </div>
  )
}

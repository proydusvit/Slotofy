import { useState, useRef } from 'react'
import styles from './Roulette.module.css'
import Confetti from '../Confetti/Confetti'

// European roulette: 37 sectors, only one 0
const WHEEL_ORDER = [0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26]
const RED_NUMS = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36])
const SECTORS = WHEEL_ORDER.length

function getSectorColor(val) {
  if (val === 0) return '#1a7a1a'
  return RED_NUMS.has(val) ? '#c0392b' : '#111'
}

export default function Roulette({ onWin, onClose }) {
  const [spinning, setSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [result, setResult] = useState(null)
  const [landedVal, setLandedVal] = useState(null)
  const totalRotRef = useRef(0)

  const spin = () => {
    if (spinning) return
    setResult(null)
    setLandedVal(null)

    const isWin = Math.random() < 0.4
    const sectorAngle = 360 / SECTORS
    const targetIdx = isWin ? 0 : 1 + Math.floor(Math.random() * (SECTORS - 1))

    const baseAngle = -(targetIdx * sectorAngle + sectorAngle / 2)
    const extraSpins = (6 + Math.floor(Math.random() * 3)) * 360
    const newRotation = totalRotRef.current + extraSpins + baseAngle - (totalRotRef.current % 360)

    totalRotRef.current = newRotation
    setSpinning(true)
    setRotation(newRotation)

    setTimeout(() => {
      setSpinning(false)
      setLandedVal(WHEEL_ORDER[targetIdx])
      setResult(isWin ? 'win' : 'lose')
    }, 4000)
  }

  const sectorAngle = 360 / SECTORS
  const gradientParts = WHEEL_ORDER.map((val, i) => {
    const start = (i * sectorAngle).toFixed(2)
    const end = ((i + 1) * sectorAngle).toFixed(2)
    return `${getSectorColor(val)} ${start}deg ${end}deg`
  })
  const conicGradient = `conic-gradient(from 0deg, ${gradientParts.join(', ')})`

  return (
      <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      {result === 'win' && <Confetti />}
      <div className={styles.machine}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <div className={styles.title}>🎡 Рулетка</div>
        <div className={styles.subtitle}>Якщо впаде <span className={styles.green}>0</span> — ти на наступній пісні</div>

        <div className={styles.wheelWrapper}>
          <div className={styles.pointer}>▼</div>
          <div className={styles.outerRing}>
            <div
              className={styles.wheel}
              style={{
                background: conicGradient,
                transform: `rotate(${rotation}deg)`,
                transition: spinning ? 'transform 4s cubic-bezier(0.17,0.67,0.12,0.99)' : 'none',
              }}
            >
              {WHEEL_ORDER.map((val, i) => {
                const angle = i * sectorAngle + sectorAngle / 2
                return (
                  <div
                    key={i}
                    className={styles.sectorLabel}
                    style={{ transform: `rotate(${angle}deg) translateY(-108px) rotate(-${angle}deg) translateX(-50%) translateY(-50%)` }}
                  >
                    {val}
                  </div>
                )
              })}
            </div>
            <div className={styles.centerDot} />
          </div>
        </div>

        {!spinning && result === null && (
          <button className={styles.actionBtn} onClick={spin}>🎡 Крутити!</button>
        )}
        {spinning && <div className={styles.statusText}>Крутиться...</div>}

        {result === 'win' && (
          <div className={styles.resultBox}>
            <div className={styles.winText}>🟢 Випало 0! Пощастило 🍀</div>
            <button className={styles.nextBtn} onClick={onWin}>🎵 На наступну пісню →</button>
          </div>
        )}
        {result === 'lose' && (
          <div className={styles.resultBox}>
            <div className={styles.loseText}>😬 Випало {landedVal}... не 0</div>
            <button className={styles.retryBtn} onClick={spin}>🎡 Ще раз!</button>
          </div>
        )}
      </div>
    </div>
  )
}

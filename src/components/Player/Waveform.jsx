import { useEffect, useRef } from 'react'
import styles from './Waveform.module.css'

const audioSetupMap = new WeakMap()

export default function Waveform({ audioRef, isPlaying }) {
  const canvasRef = useRef(null)
  const animRef = useRef(null)

  useEffect(() => {
    const audio = audioRef?.current
    const canvas = canvasRef.current
    if (!audio || !canvas) return

    let ctx, analyser

    if (audioSetupMap.has(audio)) {
      ;({ ctx, analyser } = audioSetupMap.get(audio))
    } else {
      ctx = new (window.AudioContext || window.webkitAudioContext)()
      analyser = ctx.createAnalyser()
      analyser.fftSize = 2048
      const source = ctx.createMediaElementSource(audio)
      source.connect(analyser)
      analyser.connect(ctx.destination)
      audioSetupMap.set(audio, { ctx, analyser })
    }

    const canvasCtx = canvas.getContext('2d')
    const bufferLength = analyser.frequencyBinCount
    const dataArray = new Uint8Array(bufferLength)
    const W = canvas.width
    const H = canvas.height

    function draw() {
      animRef.current = requestAnimationFrame(draw)
      analyser.getByteTimeDomainData(dataArray)

      canvasCtx.fillStyle = '#020c02'
      canvasCtx.fillRect(0, 0, W, H)

      // Grid
      canvasCtx.strokeStyle = '#0a2a0a'
      canvasCtx.lineWidth = 1
      canvasCtx.shadowBlur = 0
      for (let i = 0; i <= 4; i++) {
        canvasCtx.beginPath()
        canvasCtx.moveTo(0, (H / 4) * i)
        canvasCtx.lineTo(W, (H / 4) * i)
        canvasCtx.stroke()
      }
      for (let i = 0; i <= 10; i++) {
        canvasCtx.beginPath()
        canvasCtx.moveTo((W / 10) * i, 0)
        canvasCtx.lineTo((W / 10) * i, H)
        canvasCtx.stroke()
      }

      // Waveform
      canvasCtx.lineWidth = 2
      canvasCtx.strokeStyle = '#00ff41'
      canvasCtx.shadowBlur = 12
      canvasCtx.shadowColor = '#00ff41'
      canvasCtx.beginPath()

      const sliceWidth = W / bufferLength
      let x = 0
      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0
        const y = (v * H) / 2
        if (i === 0) canvasCtx.moveTo(x, y)
        else canvasCtx.lineTo(x, y)
        x += sliceWidth
      }
      canvasCtx.lineTo(W, H / 2)
      canvasCtx.stroke()
    }

    draw()

    return () => cancelAnimationFrame(animRef.current)
  }, [audioRef])

  useEffect(() => {
    const audio = audioRef?.current
    if (!audio) return
    const setup = audioSetupMap.get(audio)
    if (setup && isPlaying && setup.ctx.state === 'suspended') {
      setup.ctx.resume()
    }
  }, [isPlaying, audioRef])

  return <canvas ref={canvasRef} className={styles.canvas} width={600} height={100} />
}

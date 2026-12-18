import { vi } from 'vitest'
import '@testing-library/jest-dom'

window.HTMLMediaElement.prototype.play = vi.fn().mockImplementation(function () {
  this.dispatchEvent(new Event('play'))
  return Promise.resolve()
})
window.HTMLMediaElement.prototype.pause = vi.fn().mockImplementation(function () {
  this.dispatchEvent(new Event('pause'))
})
window.HTMLMediaElement.prototype.load = vi.fn()

// Mock AudioContext for Waveform in tests
class MockAudioContext {
  constructor() {
    this.analyser = {
      fftSize: 2048,
      connect: vi.fn(),
      getByteTimeDomainData: vi.fn(),
    }
  }
  createAnalyser() { return this.analyser }
  createMediaElementSource() { return { connect: vi.fn() } }
}
window.AudioContext = MockAudioContext
window.webkitAudioContext = MockAudioContext

// Mock canvas for Waveform in tests
HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
  fillRect: vi.fn(),
  beginPath: vi.fn(),
  moveTo: vi.fn(),
  lineTo: vi.fn(),
  stroke: vi.fn(),
  fillStyle: '',
  strokeStyle: '',
  lineWidth: 0,
  shadowBlur: 0,
  shadowColor: '',
}))

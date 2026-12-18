import { renderHook, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useTracks, useTrack } from './useTracks'

const mockTracks = [
  { id: 1, title: 'Coming Home', artist: 'The Unsleeping', cover: '', audioSrc: '/audio/0405.mp3', videoSrc: '', banners: ['', ''], lyrics: '', description: '', duration: '3:04', durationSeconds: 184 },
  { id: 2, title: 'Автолайф', artist: 'The Unsleeping', cover: '', audioSrc: '/audio/0405.mp3', videoSrc: '', banners: ['', ''], lyrics: '', description: '', duration: '3:09', durationSeconds: 189 },
]

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve(mockTracks) })
  ))
})

describe('useTracks', () => {
  it('returns loading=true initially', () => {
    const { result } = renderHook(() => useTracks())
    expect(result.current.loading).toBe(true)
  })

  it('returns tracks after fetch', async () => {
    const { result } = renderHook(() => useTracks())
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.tracks).toHaveLength(2)
    expect(result.current.tracks[0].title).toBe('Coming Home')
  })

  it('returns error when fetch fails', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve({ ok: false })))
    const { result } = renderHook(() => useTracks())
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.error).toBeTruthy()
  })
})

describe('useTrack', () => {
  it('returns track by id', async () => {
    const { result } = renderHook(() => useTrack(2))
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.track.title).toBe('Автолайф')
  })

  it('returns null track when id not found', async () => {
    const { result } = renderHook(() => useTrack(99))
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.track).toBeNull()
  })
})

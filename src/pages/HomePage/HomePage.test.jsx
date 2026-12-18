import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { vi, beforeEach } from 'vitest'
import HomePage from './HomePage'

const mockTracks = [
  { id: 1, title: 'Coming Home', artist: 'The Unsleeping', duration: '3:04', durationSeconds: 184, cover: '', audioSrc: '', description: '', lyrics: '', banners: ['', ''] },
  { id: 2, title: 'Автолайф', artist: 'The Unsleeping', duration: '3:09', durationSeconds: 189, cover: '', audioSrc: '', description: '', lyrics: '', banners: ['', ''] },
]

beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(mockTracks),
    })
  )
})

describe('HomePage', () => {
  it('renders site header', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>)
    expect(screen.getByText(/MusicApp/i)).toBeInTheDocument()
  })

  it('renders song list', async () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>)
    await waitFor(() => {
      expect(screen.getByText('Coming Home')).toBeInTheDocument()
    })
  })

  it('renders two banners', () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>)
    expect(screen.getAllByText(/РЕКЛАМА/i).length).toBe(2)
  })

  it('renders sort button', async () => {
    render(<MemoryRouter><HomePage /></MemoryRouter>)
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /сортувати/i })).toBeInTheDocument()
    })
  })
})

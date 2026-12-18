import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { vi, beforeEach } from 'vitest'
import SongPage from './SongPage'

const mockTracks = [
  {
    id: 1,
    title: 'Coming Home',
    artist: 'The Unsleeping',
    duration: '3:04',
    durationSeconds: 184,
    cover: '',
    audioSrc: '',
    description: 'Дебютний сингл гурту.',
    lyrics: 'Verse 1:\nДорога додому довга',
    banners: ['', ''],
  },
]

beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(mockTracks),
    })
  )
})

function renderWithRoute(id) {
  return render(
    <MemoryRouter initialEntries={[`/song/${id}`]}>
      <Routes>
        <Route path="/song/:id" element={<SongPage />} />
      </Routes>
    </MemoryRouter>
  )
}

describe('SongPage', () => {
  it('renders song title', async () => {
    renderWithRoute('1')
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /Coming Home/ })).toBeInTheDocument()
    })
  })

  it('renders artist name', async () => {
    renderWithRoute('1')
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: /The Unsleeping/ })).toBeInTheDocument()
    })
  })

  it('renders description section', async () => {
    renderWithRoute('1')
    await waitFor(() => {
      expect(screen.getByText(/Про пісню/i)).toBeInTheDocument()
    })
  })

  it('renders lyrics section', async () => {
    renderWithRoute('1')
    await waitFor(() => {
      expect(screen.getByText(/Текст пісні/i)).toBeInTheDocument()
    })
  })

  it('renders not found for unknown id', async () => {
    renderWithRoute('999')
    await waitFor(() => {
      expect(screen.getByText(/не знайдено/i)).toBeInTheDocument()
    })
  })

  it('renders back link', async () => {
    renderWithRoute('1')
    await waitFor(() => {
      expect(screen.getByText(/минула пісня/i)).toBeInTheDocument()
    })
  })
})

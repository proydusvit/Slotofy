import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import SongList from './SongList'

const mockSongs = [
  { id: 1, title: 'Zebra Song', artist: 'Artist A', duration: '4:00', durationSeconds: 240, cover: '', audioSrc: '', description: '', lyrics: '' },
  { id: 2, title: 'Apple Song', artist: 'Artist B', duration: '2:00', durationSeconds: 120, cover: '', audioSrc: '', description: '', lyrics: '' },
  { id: 3, title: 'Mango Song', artist: 'Artist C', duration: '3:00', durationSeconds: 180, cover: '', audioSrc: '', description: '', lyrics: '' },
]

describe('SongList', () => {
  it('renders all songs', () => {
    render(<MemoryRouter><SongList songs={mockSongs} /></MemoryRouter>)
    expect(screen.getByText('Zebra Song')).toBeInTheDocument()
    expect(screen.getByText('Apple Song')).toBeInTheDocument()
    expect(screen.getByText('Mango Song')).toBeInTheDocument()
  })

  it('renders sort button', () => {
    render(<MemoryRouter><SongList songs={mockSongs} /></MemoryRouter>)
    expect(screen.getByRole('button', { name: /сортувати/i })).toBeInTheDocument()
  })

  it('sorts by title when sort button clicked once', async () => {
    render(<MemoryRouter><SongList songs={mockSongs} /></MemoryRouter>)
    const sortBtn = screen.getByRole('button', { name: /сортувати/i })
    await userEvent.click(sortBtn)
    const rows = screen.getAllByText(/Song/)
    expect(rows[0].textContent).toBe('Apple Song')
  })

  it('sorts by duration when sort button clicked twice', async () => {
    render(<MemoryRouter><SongList songs={mockSongs} /></MemoryRouter>)
    const sortBtn = screen.getByRole('button', { name: /сортувати/i })
    await userEvent.click(sortBtn)
    await userEvent.click(sortBtn)
    const rows = screen.getAllByText(/Song/)
    expect(rows[0].textContent).toBe('Apple Song')
  })
})

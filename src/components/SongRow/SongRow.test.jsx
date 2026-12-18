import { render, screen } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import SongRow from './SongRow'

const mockSong = {
  id: 1,
  title: 'Coming Home',
  artist: 'The Unsleeping',
  duration: '3:04',
  durationSeconds: 184,
  cover: '',
  audioSrc: '',
  description: 'Опис',
  lyrics: 'Текст',
}

describe('SongRow', () => {
  it('renders artist name', () => {
    render(<MemoryRouter><SongRow song={mockSong} /></MemoryRouter>)
    expect(screen.getByText('The Unsleeping')).toBeInTheDocument()
  })

  it('renders song title', () => {
    render(<MemoryRouter><SongRow song={mockSong} /></MemoryRouter>)
    expect(screen.getByText('Coming Home')).toBeInTheDocument()
  })

  it('renders duration', () => {
    render(<MemoryRouter><SongRow song={mockSong} /></MemoryRouter>)
    expect(screen.getByText('3:04')).toBeInTheDocument()
  })

  it('renders play button', () => {
    render(<MemoryRouter><SongRow song={mockSong} /></MemoryRouter>)
    expect(screen.getByRole('button', { name: /play/i })).toBeInTheDocument()
  })
})

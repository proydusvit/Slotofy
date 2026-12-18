import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Player from './Player'

describe('Player', () => {
  it('renders play button initially', () => {
    render(<Player audioSrc="" title="Test Song" artist="Test Artist" />)
    expect(screen.getByRole('button', { name: /відтворити/i })).toBeInTheDocument()
  })

  it('renders song title and artist', () => {
    render(<Player audioSrc="" title="Coming Home" artist="The Unsleeping" />)
    expect(screen.getByText('Coming Home')).toBeInTheDocument()
    expect(screen.getByText('The Unsleeping')).toBeInTheDocument()
  })

  it('renders time display', () => {
    render(<Player audioSrc="" title="Test" artist="Artist" />)
    expect(screen.getByText('0:00')).toBeInTheDocument()
  })

  it('renders volume control', () => {
    render(<Player audioSrc="" title="Test" artist="Artist" />)
    const sliders = screen.getAllByRole('slider')
    expect(sliders.length).toBeGreaterThanOrEqual(2)
  })

  it('toggles to pause button when play clicked', async () => {
    render(<Player audioSrc="" title="Test" artist="Artist" />)
    const playBtn = screen.getByRole('button', { name: /відтворити/i })
    await userEvent.click(playBtn)
    expect(screen.getByRole('button', { name: /пауза/i })).toBeInTheDocument()
  })
})

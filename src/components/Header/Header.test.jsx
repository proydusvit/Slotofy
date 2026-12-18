import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Header from './Header'

describe('Header', () => {
  it('renders site name', () => {
    render(<MemoryRouter><Header /></MemoryRouter>)
    expect(screen.getByText(/MusicApp/i)).toBeInTheDocument()
  })

  it('logo links to home', () => {
    render(<MemoryRouter><Header /></MemoryRouter>)
    expect(screen.getByRole('link')).toHaveAttribute('href', '/')
  })
})

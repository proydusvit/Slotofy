import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import SideBanner from './SideBanner'

describe('SideBanner', () => {
  it('shows placeholder when no src', () => {
    render(<SideBanner side="left" />)
    expect(screen.getByText('РЕКЛАМА')).toBeInTheDocument()
  })

  it('shows image when src provided', () => {
    render(<SideBanner side="left" src="/images/banner.jpg" />)
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('src', '/images/banner.jpg')
  })

  it('shows placeholder when src is empty string', () => {
    render(<SideBanner side="left" src="" />)
    expect(screen.getByText('РЕКЛАМА')).toBeInTheDocument()
  })
})

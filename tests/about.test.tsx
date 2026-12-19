import { render, screen } from '@testing-library/react'
import AboutSection from '@/app/ui/homepage/aboutSection'

describe('AboutSection', () => {
  it('ABOUT-01: renders the paragraphs from ABOUT_PARAGRAPHS', () => {
    render(<AboutSection />)
    expect(screen.getByText(/the sole developer at/)).toBeInTheDocument()
    expect(screen.getByText(/agentic AI workflows/)).toBeInTheDocument()
  })

  it('ABOUT-02: company highlights link out to their sites', () => {
    render(<AboutSection />)
    expect(screen.getByRole('link', { name: 'AcceliDx' })).toHaveAttribute('href', 'https://accelidx.com')
    expect(screen.getByRole('link', { name: 'Wonder Crafts' })).toHaveAttribute('href', 'https://wondercrafts.com')
  })

  it('ABOUT-03: does NOT render a profile photo in about section', () => {
    render(<AboutSection />)
    const images = screen.queryAllByRole('img')
    images.forEach(img => {
      expect(img).not.toHaveAttribute('src', '/profile.jpg')
    })
  })
})

import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFHeroSection from './AFHeroSection'

describe('AFHeroSection', () => {
  const defaultProps = {
    title: 'Hero Title',
    subtitle: 'Hero subtitle text',
    primaryCta: { label: 'Get Started', href: 'https://example.com' },
    secondaryCta: { label: 'Learn More', href: 'https://example.com' },
  }

  it('renders with title', () => {
    render(<AFHeroSection {...defaultProps} />)
    expect(screen.getByText('Hero Title')).toBeInTheDocument()
  })

  it('renders with subtitle', () => {
    render(<AFHeroSection {...defaultProps} />)
    expect(screen.getByText('Hero subtitle text')).toBeInTheDocument()
  })

  it('renders with kicker', () => {
    render(<AFHeroSection {...defaultProps} kicker="Hero kicker" />)
    expect(screen.getByText('Hero kicker')).toBeInTheDocument()
  })

  it('renders primary CTA', () => {
    render(<AFHeroSection {...defaultProps} />)
    expect(screen.getByText('Get Started')).toBeInTheDocument()
  })

  it('renders secondary CTA', () => {
    render(<AFHeroSection {...defaultProps} />)
    expect(screen.getByText('Learn More')).toBeInTheDocument()
  })
})

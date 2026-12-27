import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFFinalCTASection from './AFFinalCTASection'

describe('AFFinalCTASection', () => {
  const defaultProps = {
    title: 'Ready to Start?',
    primaryCta: { label: 'Get Started', href: 'https://example.com' },
    secondaryCta: { label: 'Learn More', href: 'https://example.com' },
  }

  it('renders with title', () => {
    render(<AFFinalCTASection {...defaultProps} />)
    expect(screen.getByText('Ready to Start?')).toBeInTheDocument()
  })

  it('renders with subtitle', () => {
    render(<AFFinalCTASection {...defaultProps} subtitle="Subtitle text" />)
    expect(screen.getByText('Subtitle text')).toBeInTheDocument()
  })

  it('renders primary CTA', () => {
    render(<AFFinalCTASection {...defaultProps} />)
    expect(screen.getByText('Get Started')).toBeInTheDocument()
  })

  it('renders secondary CTA', () => {
    render(<AFFinalCTASection {...defaultProps} />)
    expect(screen.getByText('Learn More')).toBeInTheDocument()
  })
})

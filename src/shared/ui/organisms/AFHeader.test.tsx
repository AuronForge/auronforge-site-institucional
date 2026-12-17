import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFHeader from './AFHeader'

describe('AFHeader', () => {
  const defaultProps = {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
    ],
  }

  it('renders with default brand name', () => {
    render(<AFHeader {...defaultProps} />)
    expect(screen.getByText('AuronForge')).toBeInTheDocument()
  })

  it('renders with custom brand name', () => {
    render(<AFHeader {...defaultProps} brandName="My Brand" />)
    expect(screen.getByText('My Brand')).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    render(<AFHeader {...defaultProps} />)
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('About')).toBeInTheDocument()
  })

  it('renders with CTA', () => {
    render(<AFHeader {...defaultProps} cta={{ label: 'Get Started', href: '#start' }} />)
    expect(screen.getByText('Get Started')).toBeInTheDocument()
  })

  it('renders mobile menu button', () => {
    render(<AFHeader {...defaultProps} />)
    const menuButton = screen.getByLabelText('Abrir menu')
    expect(menuButton).toBeInTheDocument()
  })
})

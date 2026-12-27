import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFAboutSection from './AFAboutSection'

describe('AFAboutSection', () => {
  const defaultProps = {
    title: 'About Us',
    cards: [
      { iconName: 'Bolt', title: 'Card 1', description: 'Description 1' },
      { iconName: 'Code', title: 'Card 2', description: 'Description 2' },
      { iconName: 'Memory', title: 'Card 3', description: 'Description 3' },
    ],
  }

  it('renders with title', () => {
    render(<AFAboutSection {...defaultProps} />)
    expect(screen.getByText('About Us')).toBeInTheDocument()
  })

  it('renders with subtitle', () => {
    render(<AFAboutSection {...defaultProps} subtitle="Our story" />)
    expect(screen.getByText('Our story')).toBeInTheDocument()
  })

  it('renders with kicker', () => {
    render(<AFAboutSection {...defaultProps} kicker="Learn more" />)
    expect(screen.getByText('Learn more')).toBeInTheDocument()
  })

  it('renders all cards', () => {
    render(<AFAboutSection {...defaultProps} />)
    expect(screen.getByText('Card 1')).toBeInTheDocument()
    expect(screen.getByText('Card 2')).toBeInTheDocument()
    expect(screen.getByText('Card 3')).toBeInTheDocument()
  })
})

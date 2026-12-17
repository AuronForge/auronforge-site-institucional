import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFBadge from './AFBadge'

describe('AFBadge', () => {
  it('renders with label', () => {
    render(<AFBadge label="Badge Label" />)
    expect(screen.getByText('Badge Label')).toBeInTheDocument()
  })

  it('renders with default variant', () => {
    render(<AFBadge label="Default Badge" />)
    expect(screen.getByText('Default Badge')).toBeInTheDocument()
  })

  it('renders with secondary variant', () => {
    render(<AFBadge label="Secondary Badge" variant="secondary" />)
    expect(screen.getByText('Secondary Badge')).toBeInTheDocument()
  })

  it('renders with outline variant', () => {
    render(<AFBadge label="Outline Badge" variant="outline" />)
    expect(screen.getByText('Outline Badge')).toBeInTheDocument()
  })

  it('renders with destructive variant', () => {
    render(<AFBadge label="Destructive Badge" variant="destructive" />)
    expect(screen.getByText('Destructive Badge')).toBeInTheDocument()
  })

  it('renders with icon', () => {
    render(<AFBadge label="With Icon" iconName="Bolt" />)
    expect(screen.getByText('With Icon')).toBeInTheDocument()
  })

  it('renders without icon when not provided', () => {
    render(<AFBadge label="No Icon" />)
    expect(screen.getByText('No Icon')).toBeInTheDocument()
  })
})

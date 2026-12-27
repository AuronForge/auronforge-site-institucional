import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import userEvent from '@testing-library/user-event'
import AFButton from './AFButton'

describe('AFButton', () => {
  it('renders with label', () => {
    render(<AFButton label="Click Me" />)
    expect(screen.getByText('Click Me')).toBeInTheDocument()
  })

  it('renders primary variant by default', () => {
    render(<AFButton label="Primary Button" />)
    expect(screen.getByText('Primary Button')).toBeInTheDocument()
  })

  it('renders secondary variant', () => {
    render(<AFButton label="Secondary" variant="secondary" />)
    expect(screen.getByText('Secondary')).toBeInTheDocument()
  })

  it('renders outline variant', () => {
    render(<AFButton label="Outline" variant="outline" />)
    expect(screen.getByText('Outline')).toBeInTheDocument()
  })

  it('renders ghost variant', () => {
    render(<AFButton label="Ghost" variant="ghost" />)
    expect(screen.getByText('Ghost')).toBeInTheDocument()
  })

  it('renders link variant', () => {
    render(<AFButton label="Link" variant="link" />)
    expect(screen.getByText('Link')).toBeInTheDocument()
  })

  it('renders destructive variant', () => {
    render(<AFButton label="Delete" variant="destructive" />)
    expect(screen.getByText('Delete')).toBeInTheDocument()
  })

  it('renders small size', () => {
    render(<AFButton label="Small" size="sm" />)
    expect(screen.getByText('Small')).toBeInTheDocument()
  })

  it('renders medium size (default)', () => {
    render(<AFButton label="Medium" size="md" />)
    expect(screen.getByText('Medium')).toBeInTheDocument()
  })

  it('renders large size', () => {
    render(<AFButton label="Large" size="lg" />)
    expect(screen.getByText('Large')).toBeInTheDocument()
  })

  it('renders disabled button', () => {
    render(<AFButton label="Disabled" disabled />)
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
  })

  it('renders full width button', () => {
    render(<AFButton label="Full Width" fullWidth />)
    const button = screen.getByRole('button')
    expect(button).toHaveStyle({ width: '100%' })
  })

  it('handles onClick event', async () => {
    const handleClick = jest.fn()
    render(<AFButton label="Click Me" onClick={handleClick} />)
    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('renders with start icon', () => {
    render(<AFButton label="With Start Icon" startIconName="Bolt" />)
    expect(screen.getByText('With Start Icon')).toBeInTheDocument()
  })

  it('renders with end icon', () => {
    render(<AFButton label="With End Icon" endIconName="ArrowRight" />)
    expect(screen.getByText('With End Icon')).toBeInTheDocument()
  })

  it('renders with aria-label', () => {
    render(<AFButton label="Hidden Label" ariaLabel="Visible aria label" />)
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('aria-label', 'Visible aria label')
  })

  it('renders as link when href is provided', () => {
    render(<AFButton label="Link Button" href="https://example.com" />)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', 'https://example.com')
  })

  it('renders with target _blank', () => {
    render(<AFButton label="External Link" href="https://example.com" target="_blank" />)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('target', '_blank')
  })
})

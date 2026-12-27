import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFCollaborationSection from './AFCollaborationSection'

describe('AFCollaborationSection', () => {
  const defaultProps = {
    title: "Let's Collaborate",
    cta: { label: 'Contact Us', href: 'https://example.com' },
  }

  it('renders with title', () => {
    render(<AFCollaborationSection {...defaultProps} />)
    expect(screen.getByText("Let's Collaborate")).toBeInTheDocument()
  })

  it('renders with subtitle', () => {
    render(<AFCollaborationSection {...defaultProps} subtitle="Work with us" />)
    expect(screen.getAllByText('Work with us').length).toBeGreaterThan(0)
  })

  it('renders CTA', () => {
    render(<AFCollaborationSection {...defaultProps} />)
    expect(screen.getByText('Contact Us')).toBeInTheDocument()
  })
})

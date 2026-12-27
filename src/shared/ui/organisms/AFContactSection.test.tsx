import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFContactSection from './AFContactSection'

describe('AFContactSection', () => {
  const defaultProps = {
    title: 'Contact Us',
    contacts: [
      { iconName: 'Email', label: 'Email', value: 'test@example.com' },
      { iconName: 'Phone', label: 'Phone', value: '+1234567890' },
    ],
  }

  it('renders with title', () => {
    render(<AFContactSection {...defaultProps} />)
    expect(screen.getByText('Contact Us')).toBeInTheDocument()
  })

  it('renders all contacts', () => {
    render(<AFContactSection {...defaultProps} />)
    expect(screen.getByText('test@example.com')).toBeInTheDocument()
    expect(screen.getByText('+1234567890')).toBeInTheDocument()
  })
})

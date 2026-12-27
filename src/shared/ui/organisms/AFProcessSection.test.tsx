import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFProcessSection from './AFProcessSection'

describe('AFProcessSection', () => {
  const defaultProps = {
    title: 'Our Process',
    steps: [
      { title: 'Step 1', description: 'Description 1' },
      { title: 'Step 2', description: 'Description 2' },
    ],
  }

  it('renders with title', () => {
    render(<AFProcessSection {...defaultProps} />)
    expect(screen.getByText('Our Process')).toBeInTheDocument()
  })

  it('renders with subtitle', () => {
    render(<AFProcessSection {...defaultProps} subtitle="How we work" />)
    expect(screen.getByText('How we work')).toBeInTheDocument()
  })

  it('renders all steps', () => {
    render(<AFProcessSection {...defaultProps} />)
    expect(screen.getByText('Step 1')).toBeInTheDocument()
    expect(screen.getByText('Step 2')).toBeInTheDocument()
  })
})

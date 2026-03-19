import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFStepItem from './AFStepItem'

describe('AFStepItem', () => {
  it('renders with title', () => {
    render(<AFStepItem title="Step Title" description="Step description" />)
    expect(screen.getByText('Step Title')).toBeInTheDocument()
  })

  it('renders with description', () => {
    render(<AFStepItem title="Step Title" description="Step description" />)
    expect(screen.getByText('Step description')).toBeInTheDocument()
  })

  it('renders with index', () => {
    render(<AFStepItem title="Step Title" description="Step description" index={1} />)
    expect(screen.getByText('Step Title')).toBeInTheDocument()
  })

  it('renders with index 0', () => {
    render(<AFStepItem title="Step Title" description="Step description" index={0} />)
    expect(screen.getByText('Step Title')).toBeInTheDocument()
  })

  it('renders without index', () => {
    render(<AFStepItem title="Step Title" description="Step description" />)
    expect(screen.getByText('Step Title')).toBeInTheDocument()
  })

  it('renders with large index', () => {
    render(<AFStepItem title="Step Title" description="Step description" index={10} />)
    expect(screen.getByText('Step Title')).toBeInTheDocument()
  })
})

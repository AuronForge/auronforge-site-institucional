import { describe, it, expect } from '@jest/globals'
import { render } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFDivider from './AFDivider'

describe('AFDivider', () => {
  it('renders with default orientation', () => {
    const { container } = render(<AFDivider />)
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders with horizontal orientation', () => {
    const { container } = render(<AFDivider orientation="horizontal" />)
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders with vertical orientation', () => {
    const { container } = render(<AFDivider orientation="vertical" />)
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders with light opacity', () => {
    const { container } = render(<AFDivider opacity="light" />)
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders with medium opacity', () => {
    const { container } = render(<AFDivider opacity="medium" />)
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders with default opacity', () => {
    const { container } = render(<AFDivider opacity="default" />)
    expect(container.firstChild).toBeInTheDocument()
  })
})

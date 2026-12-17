import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFSection from './AFSection'

describe('AFSection', () => {
  it('renders with title', () => {
    render(
      <AFSection title="Section Title">
        <div>Content</div>
      </AFSection>,
    )
    expect(screen.getByText('Section Title')).toBeInTheDocument()
  })

  it('renders with subtitle', () => {
    render(
      <AFSection title="Section Title" subtitle="Section subtitle">
        <div>Content</div>
      </AFSection>,
    )
    expect(screen.getByText('Section subtitle')).toBeInTheDocument()
  })

  it('renders with subtitle and center alignment', () => {
    render(
      <AFSection title="Section Title" subtitle="Section subtitle" align="center">
        <div>Content</div>
      </AFSection>,
    )
    expect(screen.getByText('Section subtitle')).toBeInTheDocument()
  })

  it('renders with kicker', () => {
    render(
      <AFSection title="Section Title" kicker="Section kicker">
        <div>Content</div>
      </AFSection>,
    )
    expect(screen.getByText('Section kicker')).toBeInTheDocument()
  })

  it('renders with children', () => {
    render(
      <AFSection title="Section Title">
        <div data-testid="child">Child Content</div>
      </AFSection>,
    )
    expect(screen.getByTestId('child')).toBeInTheDocument()
  })

  it('renders with id', () => {
    const { container } = render(
      <AFSection title="Section Title" id="test-section">
        <div>Content</div>
      </AFSection>,
    )
    const section = container.querySelector('section')
    expect(section).toHaveAttribute('id', 'test-section')
  })

  it('renders with center alignment', () => {
    render(
      <AFSection title="Section Title" align="center">
        <div>Content</div>
      </AFSection>,
    )
    expect(screen.getByText('Section Title')).toBeInTheDocument()
  })

  it('renders with left alignment (default)', () => {
    render(
      <AFSection title="Section Title" align="left">
        <div>Content</div>
      </AFSection>,
    )
    expect(screen.getByText('Section Title')).toBeInTheDocument()
  })

  it('renders with compact prop', () => {
    render(
      <AFSection title="Section Title" compact>
        <div>Content</div>
      </AFSection>,
    )
    expect(screen.getByText('Section Title')).toBeInTheDocument()
  })

  it('renders with sectionClassName', () => {
    const { container } = render(
      <AFSection title="Section Title" sectionClassName="custom-class">
        <div>Content</div>
      </AFSection>,
    )
    const section = container.querySelector('section')
    expect(section).toHaveClass('custom-class')
  })
})

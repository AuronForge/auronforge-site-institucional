import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFContactItem from './AFContactItem'

describe('AFContactItem', () => {
  it('renders with label', () => {
    render(<AFContactItem iconName="Email" label="Email" value="test@example.com" />)
    expect(screen.getByText('test@example.com')).toBeInTheDocument()
  })

  it('renders with value', () => {
    render(<AFContactItem iconName="Email" label="Email" value="test@example.com" />)
    expect(screen.getByText('test@example.com')).toBeInTheDocument()
  })

  it('renders with href', () => {
    render(
      <AFContactItem
        iconName="Email"
        label="Email"
        value="test@example.com"
        href="mailto:test@example.com"
      />,
    )
    expect(screen.getByText('test@example.com')).toBeInTheDocument()
  })

  it('renders with external href', () => {
    render(
      <AFContactItem
        iconName="GitHub"
        label="GitHub"
        value="github.com/example"
        href="https://github.com/example"
      />,
    )
    expect(screen.getByText('github.com/example')).toBeInTheDocument()
  })

  it('renders without href (non-clickable)', () => {
    const { container } = render(
      <AFContactItem iconName="Email" label="Email" value="test@example.com" />,
    )
    expect(container.firstChild).toBeInTheDocument()
  })
})

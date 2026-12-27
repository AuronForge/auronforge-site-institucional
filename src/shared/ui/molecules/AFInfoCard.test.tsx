import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFInfoCard from './AFInfoCard'

describe('AFInfoCard', () => {
  it('renders with title', () => {
    render(<AFInfoCard iconName="Bolt" title="Card Title" description="Card description" />)
    expect(screen.getByText('Card Title')).toBeInTheDocument()
  })

  it('renders with description', () => {
    render(<AFInfoCard iconName="Bolt" title="Card Title" description="Card description" />)
    expect(screen.getByText('Card description')).toBeInTheDocument()
  })

  it('renders with hoverable prop', () => {
    const { container } = render(
      <AFInfoCard iconName="Bolt" title="Card Title" description="Card description" hoverable />,
    )
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders with onClick handler', () => {
    const handleClick = jest.fn()
    render(
      <AFInfoCard
        iconName="Bolt"
        title="Card Title"
        description="Card description"
        onClick={handleClick}
      />,
    )
    expect(screen.getByText('Card Title')).toBeInTheDocument()
  })

  it('renders with different icon names', () => {
    const icons = ['Bolt', 'Code', 'Memory', 'Science']
    icons.forEach((iconName) => {
      const { container } = render(
        <AFInfoCard iconName={iconName} title="Test Title" description="Test description" />,
      )
      expect(container.firstChild).toBeInTheDocument()
    })
  })
})

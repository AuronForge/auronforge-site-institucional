import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFSectionKicker from './AFSectionKicker'

describe('AFSectionKicker', () => {
  it('renders with text', () => {
    render(<AFSectionKicker text="Kicker Text" />)
    expect(screen.getByText('Kicker Text')).toBeInTheDocument()
  })

  it('renders with icon', () => {
    render(<AFSectionKicker text="With Icon" iconName="Bolt" />)
    expect(screen.getByText('With Icon')).toBeInTheDocument()
  })

  it('renders with left alignment', () => {
    render(<AFSectionKicker text="Left Align" align="left" />)
    expect(screen.getByText('Left Align')).toBeInTheDocument()
  })

  it('renders with center alignment', () => {
    render(<AFSectionKicker text="Center Align" align="center" />)
    expect(screen.getByText('Center Align')).toBeInTheDocument()
  })

  it('renders with different icon names', () => {
    const iconNames = ['Bolt', 'Code', 'Star']
    iconNames.forEach((iconName) => {
      const { container } = render(<AFSectionKicker text="Test" iconName={iconName} />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })
})

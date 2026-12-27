import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFCTAGroup from './AFCTAGroup'

describe('AFCTAGroup', () => {
  it('renders primary button label', () => {
    render(<AFCTAGroup primary={{ label: 'Get Started' }} secondary={{ label: 'Learn More' }} />)
    expect(screen.getByText('Get Started')).toBeInTheDocument()
  })

  it('renders secondary button label', () => {
    render(<AFCTAGroup primary={{ label: 'Get Started' }} secondary={{ label: 'Learn More' }} />)
    expect(screen.getByText('Learn More')).toBeInTheDocument()
  })

  it('renders with center alignment', () => {
    const { container } = render(
      <AFCTAGroup
        primary={{ label: 'Get Started' }}
        secondary={{ label: 'Learn More' }}
        align="center"
      />,
    )
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders with left alignment (default)', () => {
    const { container } = render(
      <AFCTAGroup
        primary={{ label: 'Get Started' }}
        secondary={{ label: 'Learn More' }}
        align="left"
      />,
    )
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders with stackedOnMobile false', () => {
    const { container } = render(
      <AFCTAGroup
        primary={{ label: 'Get Started' }}
        secondary={{ label: 'Learn More' }}
        stackedOnMobile={false}
      />,
    )
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders with primary href', () => {
    render(
      <AFCTAGroup
        primary={{ label: 'Get Started', href: 'https://example.com' }}
        secondary={{ label: 'Learn More' }}
      />,
    )
    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
  })
})

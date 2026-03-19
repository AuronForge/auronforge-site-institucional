import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFFooter from './AFFooter'

describe('AFFooter', () => {
  it('renders with brand name', () => {
    render(<AFFooter brandName="My Brand" />)
    expect(screen.getByText('My Brand')).toBeInTheDocument()
  })

  it('renders with brand description', () => {
    render(<AFFooter brandName="My Brand" brandDescription="Brand description" />)
    expect(screen.getByText('Brand description')).toBeInTheDocument()
  })

  it('renders with copyright', () => {
    render(<AFFooter brandName="My Brand" copyright="© 2024 Company" />)
    expect(screen.getByText('© 2024 Company')).toBeInTheDocument()
  })

  it('renders with links', () => {
    render(
      <AFFooter
        brandName="My Brand"
        links={[
          { label: 'Privacy', href: '#privacy' },
          { label: 'Terms', href: '#terms' },
        ]}
      />,
    )
    expect(screen.getByText('Privacy')).toBeInTheDocument()
    expect(screen.getByText('Terms')).toBeInTheDocument()
  })

  it('renders with external links', () => {
    render(
      <AFFooter
        brandName="My Brand"
        links={[{ label: 'External', href: 'https://example.com' }]}
      />,
    )
    const links = screen.getAllByRole('link')
    expect(links[0]).toHaveAttribute('target', '_blank')
  })

  it('renders with social links', () => {
    render(
      <AFFooter
        brandName="My Brand"
        socials={[{ iconName: 'GitHub', href: 'https://github.com' }]}
      />,
    )
    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
  })
})

import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFServicesSection from './AFServicesSection'

describe('AFServicesSection', () => {
  const defaultProps = {
    title: 'Our Services',
    services: [
      {
        categoryTag: 'Software',
        title: 'Service 1',
        description: 'Description 1',
        imageSrc: '/img1.jpg',
        imageAlt: 'Image 1',
      },
      {
        categoryTag: 'Hardware',
        title: 'Service 2',
        description: 'Description 2',
        imageSrc: '/img2.jpg',
        imageAlt: 'Image 2',
      },
    ],
  }

  it('renders with title', () => {
    render(<AFServicesSection {...defaultProps} />)
    expect(screen.getByText('Our Services')).toBeInTheDocument()
  })

  it('renders with subtitle', () => {
    render(<AFServicesSection {...defaultProps} subtitle="What we offer" />)
    expect(screen.getByText('What we offer')).toBeInTheDocument()
  })

  it('renders with kicker', () => {
    render(<AFServicesSection {...defaultProps} kicker="Services" />)
    expect(screen.getByText('Services')).toBeInTheDocument()
  })

  it('renders all services', () => {
    render(<AFServicesSection {...defaultProps} />)
    expect(screen.getByText('Service 1')).toBeInTheDocument()
    expect(screen.getByText('Service 2')).toBeInTheDocument()
  })
})

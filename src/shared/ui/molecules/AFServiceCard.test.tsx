import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFServiceCard from './AFServiceCard'

describe('AFServiceCard', () => {
  it('renders with category tag', () => {
    render(
      <AFServiceCard
        categoryTag="Software"
        title="Service Title"
        description="Service description"
        imageSrc="/image.jpg"
        imageAlt="Service image"
      />,
    )
    expect(screen.getByText('Software')).toBeInTheDocument()
  })

  it('renders with title', () => {
    render(
      <AFServiceCard
        categoryTag="Software"
        title="Service Title"
        description="Service description"
        imageSrc="/image.jpg"
        imageAlt="Service image"
      />,
    )
    expect(screen.getByText('Service Title')).toBeInTheDocument()
  })

  it('renders with description', () => {
    render(
      <AFServiceCard
        categoryTag="Software"
        title="Service Title"
        description="Service description"
        imageSrc="/image.jpg"
        imageAlt="Service image"
      />,
    )
    expect(screen.getByText('Service description')).toBeInTheDocument()
  })

  it('renders with image', () => {
    const { container } = render(
      <AFServiceCard
        categoryTag="Hardware"
        title="Service Title"
        description="Service description"
        imageSrc="/image.jpg"
        imageAlt="Service image"
      />,
    )
    const img = container.querySelector('img')
    expect(img).toHaveAttribute('src', '/image.jpg')
    expect(img).toHaveAttribute('alt', 'Service image')
  })

  it('renders with different category tags', () => {
    const categories = ['Hardware', 'Embedded', 'Interactive', 'Software', 'Unknown']
    categories.forEach((category) => {
      const { container } = render(
        <AFServiceCard
          categoryTag={category}
          title="Test Title"
          description="Test description"
          imageSrc="/image.jpg"
          imageAlt="Test"
        />,
      )
      expect(container.firstChild).toBeInTheDocument()
    })
  })
})

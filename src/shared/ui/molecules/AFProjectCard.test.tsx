import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFProjectCard from './AFProjectCard'

describe('AFProjectCard', () => {
  it('renders with tag', () => {
    render(<AFProjectCard tag="React" title="Project Title" description="Project description" />)
    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('renders with title', () => {
    render(<AFProjectCard tag="React" title="Project Title" description="Project description" />)
    expect(screen.getByText('Project Title')).toBeInTheDocument()
  })

  it('renders with description', () => {
    render(<AFProjectCard tag="React" title="Project Title" description="Project description" />)
    expect(screen.getByText('Project description')).toBeInTheDocument()
  })

  it('renders with href', () => {
    render(
      <AFProjectCard
        tag="React"
        title="Project Title"
        description="Project description"
        href="https://example.com"
      />,
    )
    expect(screen.getByText('Explore o projeto')).toBeInTheDocument()
  })

  it('renders with custom linkLabel', () => {
    render(
      <AFProjectCard
        tag="React"
        title="Project Title"
        description="Project description"
        href="https://example.com"
        linkLabel="View Project"
      />,
    )
    expect(screen.getByText('View Project')).toBeInTheDocument()
  })

  it('does not render link when href is not provided', () => {
    render(<AFProjectCard tag="React" title="Project Title" description="Project description" />)
    expect(screen.queryByText('Explore o projeto')).not.toBeInTheDocument()
  })
})

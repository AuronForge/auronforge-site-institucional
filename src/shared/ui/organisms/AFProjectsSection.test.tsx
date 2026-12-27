import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFProjectsSection from './AFProjectsSection'

describe('AFProjectsSection', () => {
  const defaultProps = {
    title: 'Our Projects',
    projects: [
      {
        tag: 'React',
        title: 'Project 1',
        description: 'Description 1',
        href: 'https://example.com/1',
      },
      {
        tag: 'Vue',
        title: 'Project 2',
        description: 'Description 2',
        href: 'https://example.com/2',
      },
    ],
  }

  it('renders with title', () => {
    render(<AFProjectsSection {...defaultProps} />)
    expect(screen.getByText('Our Projects')).toBeInTheDocument()
  })

  it('renders all projects', () => {
    render(<AFProjectsSection {...defaultProps} />)
    expect(screen.getByText('Project 1')).toBeInTheDocument()
    expect(screen.getByText('Project 2')).toBeInTheDocument()
  })
})

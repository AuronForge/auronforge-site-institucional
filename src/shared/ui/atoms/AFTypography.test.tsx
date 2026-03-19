import { describe, it, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFTypography from './AFTypography'

describe('AFTypography', () => {
  it('renders with default variant', () => {
    render(<AFTypography>Default Text</AFTypography>)
    expect(screen.getByText('Default Text')).toBeInTheDocument()
  })

  it('renders h2 variant', () => {
    render(<AFTypography variant="h2">Heading 2</AFTypography>)
    expect(screen.getByText('Heading 2')).toBeInTheDocument()
  })

  it('renders h3 variant', () => {
    render(<AFTypography variant="h3">Heading 3</AFTypography>)
    expect(screen.getByText('Heading 3')).toBeInTheDocument()
  })

  it('renders body variant', () => {
    render(<AFTypography variant="body">Body Text</AFTypography>)
    expect(screen.getByText('Body Text')).toBeInTheDocument()
  })

  it('renders caption variant', () => {
    render(<AFTypography variant="caption">Caption Text</AFTypography>)
    expect(screen.getByText('Caption Text')).toBeInTheDocument()
  })

  it('renders with left alignment', () => {
    render(<AFTypography align="left">Left Align</AFTypography>)
    expect(screen.getByText('Left Align')).toBeInTheDocument()
  })

  it('renders with center alignment', () => {
    render(<AFTypography align="center">Center Align</AFTypography>)
    expect(screen.getByText('Center Align')).toBeInTheDocument()
  })

  it('renders with right alignment', () => {
    render(<AFTypography align="right">Right Align</AFTypography>)
    expect(screen.getByText('Right Align')).toBeInTheDocument()
  })

  it('renders with muted prop', () => {
    render(<AFTypography muted>Muted Text</AFTypography>)
    expect(screen.getByText('Muted Text')).toBeInTheDocument()
  })
})

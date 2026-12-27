import { describe, it, expect } from '@jest/globals'
import { render } from '@testing-library/react'
import '@testing-library/jest-dom/jest-globals'
import AFIcon from './AFIcon'

describe('AFIcon', () => {
  const iconNames = [
    'ArrowDownward',
    'ArrowForward',
    'ArrowRight',
    'Bolt',
    'Check',
    'Close',
    'Code',
    'Email',
    'GitHub',
    'HelpOutline',
    'Language',
    'Layers',
    'Lightbulb',
    'LinkedIn',
    'Memory',
    'Menu',
    'Science',
    'Star',
    'WorkOutline',
    'YouTube',
  ]

  iconNames.forEach((iconName) => {
    it(`renders ${iconName} icon`, () => {
      const { container } = render(<AFIcon name={iconName} />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  it('renders with different sizes', () => {
    const sizes = [16, 20, 24, 32, 48]
    sizes.forEach((size) => {
      const { container } = render(<AFIcon name="Bolt" size={size} />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })

  it('renders with different tones', () => {
    const tones = ['default', 'primary', 'muted', 'success', 'warning', 'error']
    tones.forEach((tone) => {
      const { container } = render(<AFIcon name="Bolt" tone={tone as 'default'} />)
      expect(container.firstChild).toBeInTheDocument()
    })
  })
})

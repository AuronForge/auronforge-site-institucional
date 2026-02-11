import { tokens } from './tokens'

describe('tokens', () => {
  it('exposes the primary palette color', () => {
    expect(tokens.palette.primary.main).toBe('#1b3a5d')
  })

  it('exposes the secondary palette color', () => {
    expect(tokens.palette.secondary.main).toBe('#f25f4c')
  })
})

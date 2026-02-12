import { tokens } from './tokens'

describe('tokens', () => {
  it('exposes the primary palette color', () => {
    expect(tokens.palette.primary).toBe('#5bbcff')
  })

  it('exposes the secondary palette color', () => {
    expect(tokens.palette.secondary).toBe('#f2a65a')
  })
})

import { describe, it, expect } from 'vitest'
import { pointsForAmount } from '../utils/rewards'

describe('pointsForAmount - negative and invalid cases', () => {
  it('returns 0 for negative amounts', () => {
    expect(pointsForAmount(-10)).toBe(0)
  })

  it('returns 0 for invalid (non-numeric) input', () => {
    expect(pointsForAmount('abc')).toBe(0)
    expect(pointsForAmount(undefined)).toBe(0)
  })

  it('returns 0 for fractional amount below threshold (50.9)', () => {
    // floor(50.9) = 50 -> no points
    expect(pointsForAmount(50.9)).toBe(0)
  })
})

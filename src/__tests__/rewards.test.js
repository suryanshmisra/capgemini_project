import { describe, it, expect } from 'vitest'
import { pointsForAmount } from '../utils/rewards'

describe('pointsForAmount', () => {
  it('calculates zero for low amounts', () => {
    expect(pointsForAmount(30)).toBe(0)
  })

  it('calculates correct points for fractional and whole amounts', () => {
    // 120 => (120 - 100)*2 + (100 - 50)*1 = 20*2 + 50 = 90
    expect(pointsForAmount(120)).toBe(90)
    // 75.5 -> floor(75) => (75 - 50) = 25 => 25 points
    expect(pointsForAmount(75.5)).toBe(25)
  })

  it('handles boundary values', () => {
    expect(pointsForAmount(50)).toBe(0)
    expect(pointsForAmount(100)).toBe(50)
  })
})

// Reward calculation utilities
export function pointsForAmount(amount) {
  // amount may be number-like; coerce and handle invalid values.
  // Rewards rules:
  // 2 points for every dollar over 100
  // 1 point for every dollar between 50 and 100
  const num = Number(amount)
  if (!Number.isFinite(num) || num <= 50) return 0
  const floored = Math.floor(num)
  const over100 = Math.max(0, floored - 100)
  const between50and100 = Math.max(0, Math.min(floored, 100) - 50)
  return over100 * 2 + between50and100 * 1
}

export function calculateRewardsForTransactions(transactions) {
  // transactions: array of { amount, date }
  // returns object: { monthly: { '2025-01': points, ... }, total: n }
  const monthly = {}
  let total = 0
  transactions.forEach((t) => {
    const amt = Number(t.amount) || 0
    const pts = pointsForAmount(amt)
    const d = new Date(t.date)
    if (isNaN(d)) return
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    monthly[key] = (monthly[key] || 0) + pts
    total += pts
  })
  return { monthly, total }
}

export default { pointsForAmount, calculateRewardsForTransactions }

import React, { useMemo, useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'
import { calculateRewardsForTransactions, pointsForAmount } from '../utils/rewards'

const Wrapper = styled.div``
const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  th, td { padding: 8px 6px; border-bottom: 1px solid #eee; }
  th { text-align: left; }
`

function monthKeyToLabel(key) {
  const [y, m] = key.split('-')
  const d = new Date(Number(y), Number(m) - 1)
  return d.toLocaleString('default', { month: 'short', year: 'numeric' })
}

export default function CustomerDetails({ customer }) {
  const [selectedMonth, setSelectedMonth] = useState(null)
  const [yearFilter, setYearFilter] = useState(String(new Date().getFullYear()))

  const summary = useMemo(() => {
    if (!customer) return { monthly: {}, total: 0 }
    return calculateRewardsForTransactions(customer.transactions)
  }, [customer])

  const monthKeys = useMemo(() => Object.keys(summary.monthly).sort(), [summary])

  if (!customer) return <Wrapper><h2>Customer Details</h2><div>Select a customer to see details</div></Wrapper>

  // recent 3 calendar months relative to today (show even if customer has no tx)
  const recentKeys = useMemo(() => {
    const keys = []
    const now = new Date()
    for (let i = 0; i < 3; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      keys.push(key)
    }
    return keys
  }, [])

  const filteredMonthKeys = monthKeys.filter(k => k.startsWith(yearFilter))

  // when customer changes, default to the most recent month (first recentKey)
  useEffect(() => {
    if (!customer) return
    setSelectedMonth(recentKeys[0])
    setYearFilter(recentKeys[0]?.split('-')[0] || String(new Date().getFullYear()))
  }, [customer, recentKeys])

  return (
    <Wrapper>
      <h2>{customer.customerId}</h2>
      <div>Total Points: {summary.total}</div>

      <div style={{ marginTop: '1rem' }}>
        <label>Year: </label>
        <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
          {[2025,2024,2023,2022,2021].map(y => <option key={y} value={String(y)}>{y}</option>)}
        </select>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <label>Months: </label>
        <select value={selectedMonth || ''} onChange={(e) => setSelectedMonth(e.target.value || null)}>
          <option value="">(none)</option>
          {Array.from({ length: 12 }).map((_, idx) => {
            const mi = String(idx + 1).padStart(2, '0')
            const key = `${yearFilter}-${mi}`
            return <option key={key} value={key}>{monthKeyToLabel(key)}</option>
          })}
        </select>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <h3>Monthly points (recent 3 months)</h3>
        {recentKeys.length === 0 && <div>No transactions</div>}
        <ul>
          {recentKeys.map(k => (
            <li key={k}>{monthKeyToLabel(k)}: {summary.monthly[k] || 0} points</li>
          ))}
        </ul>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <h3>All months</h3>
        {filteredMonthKeys.length === 0 && <div>No transactions</div>}
        <ul>
          {filteredMonthKeys.map(k => (
            <li key={k}>{monthKeyToLabel(k)}: {summary.monthly[k] || 0} points</li>
          ))}
        </ul>
      </div>

      {selectedMonth && (
        <div style={{ marginTop: '1rem' }}>
          <h3>Transactions for {monthKeyToLabel(selectedMonth)}</h3>
          <Table>
            <thead>
              <tr>
                <th>Transaction</th>
                <th>Amount</th>
                <th>Points</th>
              </tr>
            </thead>
            <tbody>
              {customer.transactions.filter(t => {
                const d = new Date(t.date)
                const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2,'0')}`
                return key === selectedMonth
              }).map(t => (
                <tr key={t.transactionId}>
                  <td>{t.transactionId}</td>
                  <td>{t.amount}</td>
                  <td>{pointsForAmount(t.amount)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </Wrapper>
  )
}

CustomerDetails.propTypes = {
  customer: PropTypes.shape({
    customerId: PropTypes.string,
    transactions: PropTypes.array
  })
}

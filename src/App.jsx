import React, { useEffect, useState, useMemo } from 'react'
import CustomerList from './components/CustomerList'
import CustomerDetails from './components/CustomerDetails'
import logger from './logger'
import styled from 'styled-components'

const AppWrap = styled.div`
  .layout { display: grid; grid-template-columns: 1fr 2fr; gap: 1rem; }
  .error { color: #b00020 }
`

export default function App() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  // store selected customer's id to keep state minimal and stable
  const [selectedCustomerId, setSelectedCustomerId] = useState(null)

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        // simulate async API call
        await new Promise((r) => setTimeout(r, 400))
        const res = await fetch('/data/transactions.json')
        if (!res.ok) throw new Error('Failed to load data')
        const json = await res.json()
        setData(json)
        logger.info({ msg: 'loaded transactions', count: json.length })
      } catch (err) {
        setError(String(err))
        logger.error({ err: String(err) })
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const customers = useMemo(() => {
    const map = new Map()
    data.forEach((t) => {
      if (!map.has(t.customerId)) map.set(t.customerId, [])
      map.get(t.customerId).push(t)
    })
    return Array.from(map.entries()).map(([customerId, transactions]) => ({ customerId, transactions }))
  }, [data])

  // derive selected customer object from id
  const selectedCustomer = useMemo(() => {
    if (!selectedCustomerId && customers.length > 0) return customers[0]
    return customers.find(c => c.customerId === selectedCustomerId) || null
  }, [customers, selectedCustomerId])

  return (
    <AppWrap className="app">
      <h1>Capgemini React App - Rewards</h1>
      {loading && <div>Loading data...</div>}
      {error && <div className="error">Error: {error}</div>}
      {!loading && !error && (
        <div className="layout">
          <CustomerList customers={customers} onSelect={setSelectedCustomerId} />
          <CustomerDetails customer={selectedCustomer} />
        </div>
      )}
    </AppWrap>
  )
}

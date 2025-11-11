import React, { useState, useMemo } from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'

const Container = styled.div``
const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`
const Item = styled.li`
  padding: 0.5rem;
  border-bottom: 1px solid #eee;
`
const ItemButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font: inherit;
  color: inherit;
  padding: 0;
`
const Pager = styled.div`
  margin-top: 0.5rem;
`

function paginate(items, page = 1, perPage = 5) {
  const start = (page - 1) * perPage
  return items.slice(start, start + perPage)
}

export default function CustomerList({ customers, onSelect }) {
  const [page, setPage] = useState(1)
  const perPage = 5

  const total = customers.length
  const pages = Math.max(1, Math.ceil(total / perPage))

  const pageItems = useMemo(() => paginate(customers, page, perPage), [customers, page])

  return (
    <Container>
      <h2>Customers ({total})</h2>
      <List>
        {pageItems.map((c) => (
          <Item key={c.customerId}>
            <ItemButton onClick={() => onSelect(c.customerId)}>
              {c.customerId} ({c.transactions.length} tx)
            </ItemButton>
          </Item>
        ))}
      </List>
      <Pager>
        <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
          Prev
        </button>
        <span style={{ margin: '0 0.5rem' }}>{page} / {pages}</span>
        <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages}>
          Next
        </button>
      </Pager>
    </Container>
  )
}

CustomerList.propTypes = {
  customers: PropTypes.array.isRequired,
  onSelect: PropTypes.func.isRequired
}

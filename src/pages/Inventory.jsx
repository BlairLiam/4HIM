import { useState } from 'react'
import { inventoryItems } from '../data'
import { Header, Panel } from '../components/Shared'

export default function Inventory({ page }) {
  const [query, setQuery] = useState('')
  const [selectedCell, setSelectedCell] = useState({ row: 2, column: 'A', value: inventoryItems[0].id })
  const columns = [
    { letter: 'A', key: 'id', label: 'Product ID' },
    { letter: 'B', key: 'name', label: 'Product Name' },
    { letter: 'C', key: 'description', label: 'Description' },
    { letter: 'D', key: 'price', label: 'Price' },
  ]
  const visibleItems = inventoryItems.filter((item) =>
    `${item.id} ${item.name} ${item.description} ${item.price}`.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <Panel className="inventory-window">
      <Header page={page} />
      <main className="inventory-page">
        <div className="inventory-heading">
          <div>
            <h1>Inventory</h1>
            <p>Product catalog · prices in Philippine pesos</p>
          </div>
          <label className="inventory-search">⌕<input aria-label="Search inventory" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products..." /></label>
        </div>
        <div className="sheet-toolbar">
          <span className="sheet-icon">▦</span>
          <b>4HIM Product Inventory</b>
          <span className="sheet-meta">{visibleItems.length} products</span>
        </div>
        <div className="formula-bar">
          <span className="cell-reference">{selectedCell.column}{selectedCell.row}</span>
          <span className="formula-symbol">fx</span>
          <span className="formula-value">{selectedCell.value}</span>
        </div>
        <div className="spreadsheet-scroll">
          <table className="inventory-table">
            <colgroup><col className="row-number-column" /><col className="id-column" /><col className="name-column" /><col className="description-column" /><col className="price-column" /></colgroup>
            <thead>
              <tr className="column-letters"><th aria-label="Row numbers"></th>{columns.map((column) => <th key={column.letter}>{column.letter}</th>)}</tr>
              <tr className="column-labels"><th>1</th>{columns.map((column) => <th key={column.key}>{column.label}</th>)}</tr>
            </thead>
            <tbody>
              {visibleItems.map((item, index) => {
                const row = index + 2
                return <tr key={item.id}>
                  <th scope="row">{row}</th>
                  {columns.map((column) => <td
                    key={column.key}
                    className={selectedCell.row === row && selectedCell.column === column.letter ? 'selected-cell' : ''}
                    onClick={() => setSelectedCell({ row, column: column.letter, value: item[column.key] })}
                  >{item[column.key]}</td>)}
                </tr>
              })}
              {visibleItems.length === 0 && <tr className="empty-inventory"><th>2</th><td colSpan="4">No products match your search.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="sheet-tabbar"><span className="sheet-tab">▦　Inventory</span><span className="sheet-status">Ready</span></div>
      </main>
    </Panel>
  )
}

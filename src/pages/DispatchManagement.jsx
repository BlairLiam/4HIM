import { useState } from 'react'
import { bookings } from '../data'
import { Header, MetricCard, Panel, Status } from '../components/Shared'

export default function DispatchManagement({ page }) {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const filters = ['All', 'In Transit', 'Pending', 'Completed', 'Cancelled']
  const visibleBookings = bookings.filter((booking) => (filter === 'All' || booking.status === filter) && `${booking.id} ${booking.details} ${booking.driver}`.toLowerCase().includes(query.toLowerCase()))

  return (
    <Panel className="admin-booking-preview">
      <Header page={page} />
      <main className="admin-booking-page">
        <h1>Booking &amp; Dispatch Management</h1>
        <div className="metrics">
          <MetricCard label="TOTAL BOOKINGS" value="5" icon="▤" tone="blue" />
          <MetricCard label="PENDING" value="1" icon="◷" tone="yellow" />
          <MetricCard label="ACTIVE" value="1" icon="♧" tone="blue" />
        </div>
        <div className="table-controls">
          <div className="filters">{filters.map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div>
          <label className="admin-search">⌕<input aria-label="Search bookings" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search..." /></label>
        </div>
        <div className="table-wrap admin-table-wrap">
          <table className="admin-table"><thead><tr><th>Booking ID</th><th>Date</th><th>Order Details</th><th>Driver</th><th>Total Cost</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>{visibleBookings.map((booking) => <tr key={booking.id}><td data-label="Booking ID"><b>#{booking.id}</b></td><td data-label="Date">{booking.date}</td><td data-label="Order Details">{booking.details}</td><td data-label="Driver">{booking.driver}</td><td data-label="Total Cost">{booking.cost}</td><td data-label="Status"><Status>{booking.status}</Status></td><td data-label="Action"><button className="manage-button">Manage</button></td></tr>)}</tbody>
          </table>
        </div>
      </main>
    </Panel>
  )
}

import { bookings } from '../data'
import { Header, Panel, Status } from '../components/Shared'

export default function BookingHistory({ page }) {
  return (
    <Panel>
      <Header page={page} />
      <main className="history-page">
        <h1>Booking History</h1>
        <div className="table-wrap">
          <table className="history-table">
            <thead><tr><th>Booking ID</th><th>Date</th><th>Order Details</th><th>Total Cost</th><th>Status</th></tr></thead>
            <tbody>{bookings.map((booking) => <tr key={booking.id}>
              <td data-label="Booking ID"><b>#{booking.id}</b></td><td data-label="Date">{booking.date}</td><td className="details-cell" data-label="Order Details">{booking.details}</td><td data-label="Total Cost">{booking.cost}</td><td data-label="Status"><Status>{booking.status}</Status></td>
            </tr>)}</tbody>
          </table>
        </div>
      </main>
    </Panel>
  )
}

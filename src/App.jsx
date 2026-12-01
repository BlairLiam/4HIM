import { useEffect, useState } from 'react'
import { pages } from './data'
import AdminSupport from './pages/AdminSupport'
import BookingHistory from './pages/BookingHistory'
import ChatSupport from './pages/ChatSupport'
import DispatchManagement from './pages/DispatchManagement'
import Inventory from './pages/Inventory'
import ProductBookingCatalog from './pages/ProductBookingCatalog'
import './App.css'

function getCurrentPage() {
  const path = window.location.hash.slice(1)
  return pages.some((page) => page.path === path) ? path : '/bookings'
}

function App() {
  const [page, setPage] = useState(getCurrentPage)

  useEffect(() => {
    const syncPage = () => setPage(getCurrentPage())
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

  return (
    <main className="app-root">
      {page === '/bookings' && <BookingHistory page={page} />}
      {page === '/catalog' && <ProductBookingCatalog page={page} />}
      {page === '/support' && <ChatSupport page={page} />}
      {page === '/admin/bookings' && <DispatchManagement page={page} />}
      {page === '/admin/inventory' && <Inventory page={page} />}
      {page === '/admin/support' && <AdminSupport page={page} />}
    </main>
  )
}

export default App

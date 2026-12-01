import { useCallback, useEffect, useState } from 'react'
import { inventoryItems } from '../data'
import { Header, Panel } from '../components/Shared'

function formatCurrency(value) {
  return `₱${value.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function CartDrawer({ cartItems, cartCount, estimatedTotal, onClose, onQuantityChange }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div className="cart-drawer-layer">
      <button className="cart-drawer-backdrop" aria-label="Dismiss cart drawer" onClick={onClose} />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
        <div className="cart-drawer-header">
          <div>
            <h2 id="cart-drawer-title">Cost estimator</h2>
            <p>Review quantities and estimated costs.</p>
          </div>
          <button className="cart-close" aria-label="Close cart" onClick={onClose}>×</button>
        </div>
        <div className="cart-drawer-content">
          {cartItems.length === 0
            ? <div className="cart-empty"><span>▤</span><b>Your cart is empty</b><p>Add products to estimate your order total.</p></div>
            : <div className="cart-items">{cartItems.map((item) => <div className="cart-item" key={item.id}>
              <div className="cart-item-info"><b>{item.name}</b><small>{item.id} · {formatCurrency(item.unitPrice)} / {item.unit}</small></div>
              <div className="cart-item-controls">
                <button aria-label={`Remove one ${item.name}`} onClick={() => onQuantityChange(item.id, -1)}>−</button>
                <span>{item.quantity}</span>
                <button aria-label={`Add one ${item.name}`} onClick={() => onQuantityChange(item.id, 1)}>＋</button>
              </div>
              <b className="cart-line-total">{formatCurrency(item.unitPrice * item.quantity)}</b>
            </div>)}</div>}
        </div>
        <div className="cart-summary">
          <div><span>Items</span><b>{cartCount}</b></div>
          <div className="estimated-total"><span>Estimated total</span><b>{formatCurrency(estimatedTotal)}</b></div>
          <small>Product estimate only. Delivery and any additional charges are quoted separately.</small>
        </div>
      </aside>
    </div>
  )
}

export default function ProductBookingCatalog({ page }) {
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const visibleProducts = inventoryItems.filter((item) =>
    `${item.id} ${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase()),
  )
  const cartItems = cart.map((entry) => ({
    ...inventoryItems.find((item) => item.id === entry.id),
    quantity: entry.quantity,
  }))
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const estimatedTotal = cartItems.reduce((total, item) => total + item.unitPrice * item.quantity, 0)
  const closeCart = useCallback(() => setCartOpen(false), [])

  function addToCart(id) {
    setCart((items) => {
      const existing = items.find((item) => item.id === id)
      return existing
        ? items.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { id, quantity: 1 }]
    })
  }

  function updateQuantity(id, amount) {
    setCart((items) => items
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0))
  }

  return (
    <Panel className="catalog-window">
      <Header page={page} />
      <main className="catalog-page">
        <div className="catalog-heading">
          <div>
            <h1>Product Booking Catalog</h1>
            <p>Browse building materials and add items to estimate your order.</p>
          </div>
          <div className="catalog-actions">
            <label className="catalog-search">⌕<input aria-label="Search catalog" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products..." /></label>
            <button className="open-cart-button" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${cartCount} items`}>
              <span aria-hidden="true">▤</span><span>Cart</span><span className="cart-item-count">{cartCount}</span>
            </button>
          </div>
        </div>
        <section className="catalog-products" aria-label="Available products">
          <div className="catalog-section-heading"><h2>Available products</h2><span>{visibleProducts.length} items</span></div>
          <div className="product-grid">
            {visibleProducts.map((item) => {
              const quantity = cart.find((entry) => entry.id === item.id)?.quantity ?? 0
              return <article className="product-card" key={item.id}>
                <div className="product-card-top"><span className="product-icon">▦</span><span className="product-id">{item.id}</span></div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="product-card-bottom">
                  <span className="product-price"><b>{formatCurrency(item.unitPrice)}</b><small>per {item.unit}</small></span>
                  <button className="add-to-cart" onClick={() => addToCart(item.id)}>＋ Add to cart{quantity > 0 && <span className="cart-item-count">{quantity}</span>}</button>
                </div>
              </article>
            })}
            {visibleProducts.length === 0 && <div className="catalog-empty">No products match your search.</div>}
          </div>
        </section>
      </main>
      {cartOpen && <CartDrawer
        cartItems={cartItems}
        cartCount={cartCount}
        estimatedTotal={estimatedTotal}
        onClose={closeCart}
        onQuantityChange={updateQuantity}
      />}
    </Panel>
  )
}

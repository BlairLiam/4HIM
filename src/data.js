export const pages = [
  { path: '/bookings', label: 'Booking History', admin: false },
  { path: '/catalog', label: 'Product Booking Catalog', admin: false },
  { path: '/support', label: 'Chat Support', admin: false },
  { path: '/admin/bookings', label: 'Dispatch Management', admin: true },
  { path: '/admin/inventory', label: 'Inventory', admin: true },
  { path: '/admin/support', label: 'Admin Support', admin: true },
]

export const bookings = [
  { id: 'BK-1048', date: 'Nov 27, 2026', details: '10-Wheeler Dump Truck · 15 Tons Sand (Kalunasan, Cebu)', driver: 'Carlo Mendoza', cost: '₱24,500.00', status: 'Completed' },
  { id: 'BK-1047', date: 'Nov 25, 2026', details: '6-Wheeler Cargo Truck · Aggregates', driver: 'Carlo Mendoza', cost: '₱12,800.00', status: 'In Transit' },
  { id: 'BK-1044', date: 'Nov 23, 2026', details: '10-Wheeler Dump Truck · Gravel & Fill (Cebu City)', driver: 'Rico Navarro', cost: '₱26,200.00', status: 'Completed' },
  { id: 'BK-1042', date: 'Nov 21, 2026', details: '10-Wheeler Dump Truck · 20 Tons Sand (Mandaue)', driver: 'Unassigned', cost: '₱28,000.00', status: 'Pending' },
  { id: 'BK-1039', date: 'Nov 18, 2026', details: '6-Wheeler Cargo Truck · Hauling Service', driver: 'Unassigned', cost: '₱9,500.00', status: 'Completed' },
  { id: 'BK-1035', date: 'Nov 14, 2026', details: 'Self-Loading Truck Rental · Equipment (Talamban)', driver: 'Unassigned', cost: '₱18,500.00', status: 'Cancelled' },
]

export const inventoryItems = [
  { id: 'INV-001', name: 'Washed Sand', description: 'Clean, screened sand for concrete mixing and masonry work.', price: '₱8,500.00 / load', unitPrice: 8500, unit: 'load' },
  { id: 'INV-002', name: 'Crushed Gravel', description: 'Durable 3/4-inch crushed aggregate for concrete and drainage.', price: '₱12,800.00 / load', unitPrice: 12800, unit: 'load' },
  { id: 'INV-003', name: 'G-1 Base Course', description: 'Graded aggregate base material for road and pavement construction.', price: '₱9,200.00 / load', unitPrice: 9200, unit: 'load' },
  { id: 'INV-004', name: 'Limestone', description: 'Crushed limestone aggregate for structural and landscaping use.', price: '₱10,500.00 / load', unitPrice: 10500, unit: 'load' },
  { id: 'INV-005', name: 'Filling Material', description: 'Compacted soil fill for site preparation and land grading.', price: '₱5,500.00 / load', unitPrice: 5500, unit: 'load' },
  { id: 'INV-006', name: 'Hollow Block 4 in.', description: 'Standard concrete hollow blocks for non-load-bearing walls.', price: '₱18.00 / piece', unitPrice: 18, unit: 'piece' },
  { id: 'INV-007', name: 'Portland Cement', description: 'Type 1 general-purpose cement for concrete and mortar.', price: '₱245.00 / bag', unitPrice: 245, unit: 'bag' },
  { id: 'INV-008', name: 'Washed Gravel', description: 'Washed rounded gravel for concrete mixes and landscaping.', price: '₱11,800.00 / load', unitPrice: 11800, unit: 'load' },
]

export const initialThreads = [
  { id: 'BK-1047', status: 'In Transit', subtitle: '6-Wheeler Cargo Truck · Aggregates', messages: [
    { from: 'support', text: 'Maayong adlaw, Ms. Sarah! Your 6-Wheeler Cargo Truck loaded with washed aggregates has departed our Kalunasan Yard and is en route to Cebu City proper.' },
    { from: 'customer', text: 'Thank you! Can I please have an update on the driver via Viber? The driver is just around King Mateo. Will sign the receiving copy.' },
    { from: 'support', text: 'Noted po! Driver Rico Jim is currently passing Talamban near Gov. M. Cuenco. Estimate arrival is 20–25 minutes depending on traffic.' },
  ] },
  { id: 'BK-1048', status: 'Completed', subtitle: '10-Wheeler Dump Truck · 15 Tons Sand', messages: [
    { from: 'support', text: 'Your order has been delivered. Thank you for choosing 4HIM Logistics!' },
  ] },
  { id: 'BK-1042', status: 'Pending', subtitle: '10-Wheeler Dump Truck · 20 Tons Sand', messages: [
    { from: 'support', text: 'We have received your booking request and will confirm the dispatch schedule shortly.' },
  ] },
]

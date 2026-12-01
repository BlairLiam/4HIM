import { pages } from '../data'

export function Logo() {
  return <div className="brand-mark" aria-label="4HIM logo"><span>4HIM</span><small>LOGISTICS</small></div>
}

function UserIdentity({ admin }) {
  return (
    <div className="identity">
      <div className="avatar">SC</div>
      <span><b>Sarah Cruz</b><small>{admin ? 'Admin Account' : 'Client Account'}</small></span>
    </div>
  )
}

export function Header({ page }) {
  const admin = pages.find((item) => item.path === page)?.admin ?? false

  return (
    <header className="app-header">
      <div className="header-brand">
        <Logo />
        <div className="brand-copy"><strong>4HIM Logistics and Support</strong><small>{admin ? 'Admin Portal · Cebu Operations' : 'Client Portal · Cebu Operations'}</small></div>
      </div>
      <UserIdentity admin={admin} />
      <nav className="app-nav" aria-label="Main navigation">
        {pages.map((item, index) => <a
          key={item.path}
          href={`#${item.path}`}
          className={`${item.path === page ? 'active' : ''} ${index === 3 ? 'nav-admin-start' : ''}`}
          aria-current={item.path === page ? 'page' : undefined}
        >{item.label}</a>)}
      </nav>
    </header>
  )
}

export function Status({ children }) {
  return <span className={`status status-${children.toLowerCase().replaceAll(' ', '-')}`}>{children}</span>
}

export function Panel({ className = '', children }) {
  return <section className={`app-window ${className}`}>{children}</section>
}

export function MetricCard({ label, value, icon, tone }) {
  return <div className="metric-card"><span>{label}</span><b>{value}</b><i className={tone}>{icon}</i></div>
}

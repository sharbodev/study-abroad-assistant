import { Link, Outlet, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/scholarships', label: 'Scholarships' },
  { path: '/colleges', label: 'College Research' },
  { path: '/test-prep', label: 'SAT & IELTS' },
  { path: '/css-profile', label: 'CSS Profile' },
  { path: '/essays', label: 'Essay Helper' },
  { path: '/time-management', label: 'Time Management' },
  { path: '/mental-health', label: 'Mental Health' },
]

export default function Layout() {
  const location = useLocation()

  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="logo">
          <span className="logo-icon">✈️</span>
          Study Abroad Assistant
        </Link>
        <nav className="nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <p>Built for students who dream big. Your path abroad starts here.</p>
      </footer>
    </div>
  )
}

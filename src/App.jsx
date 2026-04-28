import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { useAuth } from './context/AuthContext'
import HomePage        from './pages/HomePage'
import CleanerPage     from './pages/CleanerPage'
import AcRepairPage    from './pages/AcRepairPage'
import SalonWomenPage  from './pages/SalonWomenPage'
import SalonMenPage    from './pages/SalonMenPage'
import PlumbingPage    from './pages/PlumbingPage'
import CarpentryPage   from './pages/CarpentryPage'
import LaundryPage     from './pages/LaundryPage'
import PestControlPage from './pages/PestControlPage'
import PaintingPage    from './pages/PaintingPage'
import ElectricianPage from './pages/ElectricianPage'
import ServicesPage    from './pages/ServicesPage'
import AboutPage       from './pages/AboutPage'
import BookingPage     from './pages/BookingPage'
import LoginPage       from './pages/LoginPage'
import UserDashboardPage from './pages/UserDashboardPage'

const navLinks = [
  { label: 'Home',     path: '#/' },
  { label: 'Services', path: '#/services' },
  { label: 'Booking',  path: '#/booking' },
  { label: 'About',    path: '#/about' },
]

const getCurrentPath = () => {
  const raw = window.location.hash.replace('#', '') || '/'
  const path = raw.split('?')[0]
  return path || '/'
}

const ROUTES = {
  '/':              HomePage,
  '/cleaner':       CleanerPage,
  '/ac-repair':     AcRepairPage,
  '/salon-women':   SalonWomenPage,
  '/salon-men':     SalonMenPage,
  '/plumbing':      PlumbingPage,
  '/carpentry':     CarpentryPage,
  '/laundry':       LaundryPage,
  '/pest-control':  PestControlPage,
  '/painting':      PaintingPage,
  '/electrician':   ElectricianPage,
  '/services':      ServicesPage,
  '/about':         AboutPage,
  '/booking':       BookingPage,
  '/login':         LoginPage,
  '/dashboard':     UserDashboardPage,
}

function App() {
  const [path, setPath]     = useState(getCurrentPath)
  const [menuOpen, setMenu] = useState(false)

  useEffect(() => {
    const onHashChange = () => { setPath(getCurrentPath()); setMenu(false) }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const CurrentPage = useMemo(() => ROUTES[path] || HomePage, [path])

  const { user, logout, isAuthenticated } = useAuth()
  const isAdmin = user?.role === 'admin'

  return (
    <div className="app-root">

      <header className="site-header">
        <div className="header-inner">
          <a href="#/" className="brand">
            <span className="brand-mark">SF</span>
            <div>
              <strong>ServiceFlex</strong>
              <small>Home Services Marketplace</small>
            </div>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.path} href={link.path}
                className={path === link.path.replace('#', '') ? 'active' : ''}>
                {link.label}
              </a>
            ))}
            {isAuthenticated && (
              <a href="#/dashboard" className={path === '/dashboard' ? 'active' : ''}>
                Dashboard
              </a>
            )}
          </nav>

          <div className="header-actions">
            {!isAuthenticated ? (
              <a className="btn btn-secondary" href="#/login">Login</a>
            ) : (
              <button className="btn btn-secondary" onClick={async () => { await logout(); window.location.hash = '#/' }}>Logout</button>
            )}
            <a className="btn btn-primary"   href="#/booking">Book Now</a>
            <button className="hamburger" onClick={() => setMenu(!menuOpen)} aria-label="Menu">
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-nav">
            {navLinks.map((link) => (
              <a key={link.path} href={link.path}
                className={path === link.path.replace('#', '') ? 'active' : ''}>
                {link.label}
              </a>
            ))}
            {isAuthenticated && (
              <a href="#/dashboard" className={path === '/dashboard' ? 'active' : ''}>
                Dashboard
              </a>
            )}
            <a href="#/login" className="btn btn-secondary" style={{ marginTop: '0.5rem' }}>Login</a>
          </nav>
        )}
      </header>

      <main className="main-content">
        <CurrentPage />
      </main>

      <footer className="site-footer">
            <div className="footer-inner">
              <div className="footer-brand">
                <div className="brand" style={{ marginBottom: '0.8rem' }}>
                  <span className="brand-mark">SF</span>
                  <div>
                    <strong>ServiceFlex</strong>
                    <small>Home Services Marketplace</small>
                  </div>
                </div>
                <p>India's trusted platform for on-demand home services. Verified professionals, upfront pricing.</p>
                <div className="footer-social">
                  <span>📘</span><span>📸</span><span>🐦</span><span>▶️</span>
                </div>
              </div>

              <div>
                <h4>Popular Services</h4>
                <a href="#/cleaner">🧹 Home Cleaning</a>
                <a href="#/ac-repair">❄️ AC Repair</a>
                <a href="#/salon-women">💇 Salon for Women</a>
                <a href="#/salon-men">💈 Salon for Men</a>
                <a href="#/plumbing">🔧 Plumbing</a>
                <a href="#/carpentry">🪚 Carpentry</a>
              </div>

              <div>
                <h4>More Services</h4>
                <a href="#/laundry">🧺 Laundry</a>
                <a href="#/pest-control">🐛 Pest Control</a>
                <a href="#/painting">🖌️ Painting</a>
                <a href="#/electrician">🔌 Electrician</a>
                <a href="#/services">📋 All Services</a>
                <a href="#/booking">📅 Book a Service</a>
              </div>

              <div>
                <h4>Contact & Support</h4>
                <p>📧 help@serviceflex.demo</p>
                <p>📞  8115826863,8922953559</p>
                <p>🕗 9:00 AM – 10:00 PM</p>
                <p style={{ marginTop: '0.8rem' }}>📍 Kanpur · Delhi · Lucknow · Pune</p>
                <a href="#/about" style={{ marginTop: '0.5rem', display: 'block' }}>About Us</a>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© 2026 ServiceFlex. Final year project. All rights reserved.</p>
              <div>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Refund Policy</a>
              </div>
            </div>
          </footer>

    </div>
  )
}

export default App

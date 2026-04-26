import heroImage from '../assets/a.jpg'
import plumbingImage from '../assets/b.jpg'
import salonImage from '../assets/c.jpg'
import carpenterImage from '../assets/d.jpg'

const services = [
  { icon: '🧹', label: 'Home Cleaning',   path: '#/cleaner',      color: '#e8f5e9' },
  { icon: '❄️', label: 'AC Repair',       path: '#/ac-repair',    color: '#e3f2fd' },
  { icon: '💇', label: 'Salon for Women', path: '#/salon-women',  color: '#fce4ec' },
  { icon: '💈', label: 'Salon for Men',   path: '#/salon-men',    color: '#ede7f6' },
  { icon: '🔧', label: 'Plumbing',        path: '#/plumbing',     color: '#fff3e0' },
  { icon: '🪚', label: 'Carpentry',       path: '#/carpentry',    color: '#fbe9e7' },
  { icon: '🧺', label: 'Laundry',         path: '#/laundry',      color: '#e0f7fa' },
  { icon: '🐛', label: 'Pest Control',    path: '#/pest-control', color: '#f9fbe7' },
  { icon: '🖌️', label: 'Painting',        path: '#/painting',     color: '#fff8e1' },
  { icon: '🔌', label: 'Electrician',     path: '#/electrician',  color: '#e8eaf6' },
]

const offers = [
  { tag: '40% OFF', title: 'First Booking', desc: 'New users get flat 40% off on first service booking', color: '#136f63', bg: '#d9efe7' },
  { tag: 'FREE', title: 'Inspection Visit', desc: 'Free home inspection for AC and appliance repairs', color: '#c0392b', bg: '#fdecea' },
  { tag: 'COMBO', title: 'Clean + Pest', desc: 'Book cleaning + pest control together and save ₹500', color: '#7b3fa0', bg: '#f3e5f5' },
]

const topPros = [
  { name: 'Ravi Kumar',    service: 'Home Cleaning', rating: 4.9, jobs: 312, badge: '⭐ Top Rated' },
  { name: 'Priya Singh',   service: 'Salon at Home', rating: 4.8, jobs: 278, badge: '✅ Verified' },
  { name: 'Aman Patel',    service: 'AC Repair',     rating: 4.7, jobs: 195, badge: '🔥 Popular' },
  { name: 'Suresh Kumar',  service: 'Carpentry',     rating: 4.9, jobs: 241, badge: '⭐ Top Rated' },
]

const stats = [
  { value: '50K+',  label: 'Happy Customers' },
  { value: '1200+', label: 'Verified Professionals' },
  { value: '4.8★',  label: 'Average Rating' },
  { value: '25+',   label: 'Service Categories' },
]

const testimonials = [
  { name: 'Priya Sharma',  role: 'Apartment Owner',      stars: 5, message: 'The cleaner arrived on time and did a thorough job. Bathroom tiles look brand new. Will definitely rebook every month!' },
  { name: 'Aman Gupta',    role: 'Working Professional', stars: 5, message: 'AC technician diagnosed the issue in 10 minutes and fixed it in under an hour. Transparent pricing, no hidden charges.' },
  { name: 'Ritu Mehta',    role: 'Family of Four',       stars: 4, message: 'Excellent support team. I now schedule monthly cleaning and occasional appliance repair from one place.' },
  { name: 'Karan Malhotra',role: 'Home Owner',           stars: 5, message: 'Booked carpentry for wardrobe repair. The professional was skilled and finished ahead of schedule. Great experience!' },
]

const howItWorks = [
  { step: '01', title: 'Choose a Service',   desc: 'Browse categories and select the service you need.' },
  { step: '02', title: 'Pick Date & Slot',   desc: 'Choose a convenient date and available time slot.' },
  { step: '03', title: 'Pro Arrives',        desc: 'A verified professional arrives at your doorstep.' },
  { step: '04', title: 'Pay & Review',       desc: 'Pay securely after the job and share your feedback.' },
]

function StarRating({ rating }) {
  return (
    <span className="star-rating">
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      <span> {rating}</span>
    </span>
  )
}

function HomePage() {
  return (
    <div className="page-stack">

      {/* ── HERO ── */}
      <section className="hero card">
        <div className="hero-content">
          <p className="badge">India's #1 Home Services Platform</p>
          <h1>Home services at your doorstep, on demand</h1>
          <p>
            Book trusted professionals for cleaning, repairs, beauty and more.
            Upfront pricing · Verified experts · 45-min response.
          </p>
          <div className="hero-search">
            <input type="text" placeholder="Search for a service e.g. AC repair, cleaning…" readOnly />
            <a className="btn btn-primary" href="#/services">Search</a>
          </div>
          <div className="hero-trust">
            <span>✅ Background verified</span>
            <span>💳 Secure payments</span>
            <span>🔁 Free reschedule</span>
          </div>
        </div>
        <div className="hero-media-wrap">
          <img src={heroImage} alt="Professional home service" className="hero-media" />
          <div className="hero-float-card">
            <span>🎉</span>
            <div>
              <strong>50,000+ bookings</strong>
              <small>completed this month</small>
            </div>
          </div>
        </div>
      </section>

      {/* ── OFFERS BANNER ── */}
      <section className="offers-row">
        {offers.map((o) => (
          <a key={o.title} href="#/booking" className="offer-card" style={{ background: o.bg }}>
            <span className="offer-tag" style={{ background: o.color }}>{o.tag}</span>
            <strong>{o.title}</strong>
            <p>{o.desc}</p>
          </a>
        ))}
      </section>

      {/* ── SERVICE ICONS ── */}
      <section className="card">
        <div className="section-header">
          <h2>What are you looking for?</h2>
          <a href="#/services" className="see-all">See all services →</a>
        </div>
        <div className="service-icon-grid">
          {services.map((s) => (
            <a key={s.label} href={s.path} className="service-icon-card" style={{ background: s.color }}>
              <span className="service-icon">{s.icon}</span>
              <span>{s.label}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="stats-grid">
        {stats.map((s) => (
          <article key={s.label} className="card stat">
            <h3>{s.value}</h3>
            <p>{s.label}</p>
          </article>
        ))}
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="card">
        <h2>How ServiceFlex works</h2>
        <div className="how-grid">
          {howItWorks.map((h) => (
            <div key={h.step} className="how-step">
              <span className="how-num">{h.step}</span>
              <strong>{h.title}</strong>
              <p>{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TOP PROFESSIONALS ── */}
      <section className="card">
        <div className="section-header">
          <h2>Meet our top professionals</h2>
          <a href="#/services" className="see-all">View all →</a>
        </div>
        <div className="pros-grid">
          {topPros.map((p) => (
            <div key={p.name} className="pro-card">
              <div className="pro-avatar">{p.name[0]}</div>
              <div className="pro-info">
                <strong>{p.name}</strong>
                <span>{p.service}</span>
                <div className="pro-meta">
                  <StarRating rating={p.rating} />
                  <span>· {p.jobs} jobs</span>
                </div>
                <span className="pro-badge">{p.badge}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="card showcase-grid">
        <div>
          <h2>Why customers choose ServiceFlex</h2>
          <div className="why-list">
            {[
              ['🔍', 'Background-verified professionals with skill tags and ratings'],
              ['📅', 'Real-time booking slots with live technician tracking'],
              ['💰', 'Upfront pricing — no hidden charges, digital invoices'],
              ['🛡️', '30-day service warranty on selected repair jobs'],
              ['📞', '24/7 customer support via chat and call'],
              ['⭐', 'Rate and review every service for community trust'],
            ].map(([icon, text]) => (
              <div key={text} className="why-item">
                <span>{icon}</span>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mini-gallery">
          <img src={plumbingImage} alt="Plumbing work" />
          <img src={salonImage} alt="Salon care at home" />
          <img src={carpenterImage} alt="Carpentry service" />
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="card">
        <h2>What our customers say</h2>
        <div className="testimonial-grid">
          {testimonials.map((r) => (
            <article key={r.name} className="testimonial-card">
              <div className="t-stars">{'★'.repeat(r.stars)}</div>
              <p>"{r.message}"</p>
              <strong>{r.name}</strong>
              <span>{r.role}</span>
            </article>
          ))}
        </div>
      </section>

      {/* ── APP DOWNLOAD ── */}
      <section className="card app-banner">
        <div>
          <p className="badge">Mobile App</p>
          <h2>Book services on the go</h2>
          <p>Download the ServiceFlex app for faster booking, live tracking and exclusive app-only offers.</p>
          <div className="app-btns">
            <span className="app-btn">📱 App Store</span>
            <span className="app-btn">🤖 Google Play</span>
          </div>
        </div>
        <div className="app-features">
          {['Live technician tracking', 'Push notifications', 'In-app chat support', 'Booking history'].map((f) => (
            <span key={f} className="app-feature-tag">✓ {f}</span>
          ))}
        </div>
      </section>

    </div>
  )
}

export default HomePage

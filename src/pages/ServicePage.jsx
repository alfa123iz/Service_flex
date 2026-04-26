import { useState } from 'react'

function ServicePage({ service }) {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="page-stack">

      {/* ── HERO ── */}
      <section className="hero card" style={{ background: service.heroBg || 'linear-gradient(135deg,#f1f7ee 0%,#fff 100%)' }}>
        <div className="hero-content">
          <p className="badge">{service.badge}</p>
          <h1>{service.title}</h1>
          <p>{service.subtitle}</p>
          <div className="trust-pills">
            {service.pills.map((p) => <span key={p}>{p}</span>)}
          </div>
          <div className="hero-actions" style={{ marginTop: '1rem' }}>
            <a href="#/booking" className="btn btn-primary">Book Now</a>
            <a href="#/services" className="btn btn-secondary">All Services</a>
          </div>
        </div>
        <div className="hero-media-wrap sp-hero-visual">
          <div className="sp-icon-big">{service.icon}</div>
          <div className="sp-stat-pills">
            {service.heroStats.map((s) => (
              <div key={s.label} className="sp-stat-pill">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PACKAGES ── */}
      <section className="card">
        <h2>Packages &amp; pricing</h2>
        <div className="pkg-grid">
          {service.packages.map((pkg) => (
            <article key={pkg.title} className="pkg-card">
              {pkg.tag && <div className="pkg-tag" style={{ background: pkg.tagColor }}>{pkg.tag}</div>}
              <h3>{pkg.title}</h3>
              <div className="pkg-price">
                <strong>{pkg.price}</strong>
                {pkg.originalPrice && <s>{pkg.originalPrice}</s>}
              </div>
              <div className="pkg-meta">
                <span>⏱ {pkg.duration}</span>
                <span>⭐ {pkg.rating} ({pkg.reviews.toLocaleString()} reviews)</span>
              </div>
              <ul className="pkg-includes">
                {pkg.includes.map((i) => <li key={i}>✓ {i}</li>)}
              </ul>
              <a href="#/booking" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Book This</a>
            </article>
          ))}
        </div>
      </section>

      {/* ── ADD-ONS ── */}
      {service.addOns?.length > 0 && (
        <section className="card">
          <h2>Popular add-ons</h2>
          <div className="addon-grid">
            {service.addOns.map((a) => (
              <div key={a.name} className="addon-card">
                <span className="addon-icon">{a.icon}</span>
                <strong>{a.name}</strong>
                <span className="addon-price">{a.price}</span>
                <a href="#/booking" className="btn btn-secondary addon-btn">Add</a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── PROFESSIONALS ── */}
      <section className="card">
        <div className="section-header">
          <h2>Top professionals</h2>
          <a href="#/booking" className="see-all">Book one →</a>
        </div>
        <div className="pros-grid">
          {service.professionals.map((p) => (
            <div key={p.name} className="pro-card">
              <div className="pro-avatar" style={{ background: p.avatarBg || 'linear-gradient(135deg,var(--primary),#26a58f)' }}>{p.name[0]}</div>
              <div className="pro-info">
                <strong>{p.name}</strong>
                <span>{p.experience} experience</span>
                <div className="pro-meta">
                  <span className="star-rating">{'★'.repeat(Math.floor(p.rating))}<span> {p.rating}</span></span>
                  <span>· {p.jobs} jobs</span>
                </div>
                <span className="pro-badge">{p.badge}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS + INCLUDED ── */}
      <section className="card section-split">
        <div>
          <h2>How it works</h2>
          <div className="how-grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: '0.8rem' }}>
            {service.steps.map(([icon, title, desc]) => (
              <div key={title} className="how-step">
                <span className="how-num">{icon}</span>
                <strong>{title}</strong>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="info-box">
          <h3>Always included</h3>
          <ul style={{ listStyle: 'none', paddingLeft: 0, margin: 0, display: 'grid', gap: '0.4rem' }}>
            {service.included.map((i) => (
              <li key={i} style={{ fontSize: '0.9rem', color: '#2a3a2f' }}>✅ {i}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="card">
        <h2>Customer reviews</h2>
        <div className="testimonial-grid">
          {service.reviews.map((r) => (
            <article key={r.name} className="testimonial-card">
              <div className="t-stars">{'★'.repeat(r.stars)}</div>
              <p>"{r.message}"</p>
              <strong>{r.name}</strong>
              <span>{r.location}</span>
            </article>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="card">
        <h2>Frequently asked questions</h2>
        <div className="faq-list">
          {service.faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                {faq.q}<span>{openFaq === i ? '▲' : '▼'}</span>
              </button>
              {openFaq === i && <p className="faq-a">{faq.a}</p>}
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

export default ServicePage

import { useEffect, useState } from 'react'
import { serviceService } from '../services/serviceService'

const filters = ['All', 'Cleaning', 'Repair', 'Beauty', 'Home']

function ServicesPage() {
  const [services, setServices] = useState([])
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchText, setSearchText] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadServices() {
      setLoading(true)
      setError(null)
      try {
        const data = await serviceService.getServices()
        setServices(data.services || [])
      } catch (err) {
        setError(err.message || 'Unable to load services')
      } finally {
        setLoading(false)
      }
    }
    loadServices()
  }, [])

  const filteredServices = services.filter((service) => {
    const matchesFilter =
      activeFilter === 'All' ||
      service.name.toLowerCase().includes(activeFilter.toLowerCase()) ||
      service.description.toLowerCase().includes(activeFilter.toLowerCase())
    const matchesSearch =
      !searchText ||
      service.name.toLowerCase().includes(searchText.toLowerCase()) ||
      service.description.toLowerCase().includes(searchText.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="page-stack">
      <section className="card page-hero">
        <p className="badge">All Services</p>
        <h1>One platform for every home service need</h1>
        <p>Browse services available through the ServiceFlex API. Transparent pricing and verified professionals.</p>
        <div className="hero-search" style={{ marginTop: '1rem' }}>
          <input
            type="search"
            placeholder="Search services…"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <a className="btn btn-primary" href="#/booking">Book Now</a>
        </div>
      </section>

      <div className="filter-tabs">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-tab${activeFilter === filter ? ' active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {loading && <div className="card">Loading services...</div>}
      {error && <div className="card error-message">{error}</div>}

      {!loading && !error && (
        <section className="card">
          <div className="section-header">
            <h2>Available Services</h2>
            <a href="#/booking" className="see-all">Book now →</a>
          </div>
          <div className="cards-3">
            {filteredServices.length === 0 ? (
              <div className="empty-state">
                No services match your criteria. Try another filter or search term.
              </div>
            ) : (
              filteredServices.map((service) => (
                <article key={service.id} className="service-card-uc">
                  <div className="sc-top">
                    <h3>{service.name}</h3>
                    <span className="sc-price">₹{service.price}</span>
                  </div>
                  <p>{service.description}</p>
                  <div className="sc-meta">
                    <span>Verified professionals</span>
                    <span>Upfront pricing</span>
                  </div>
                  <a href={`#/booking?serviceId=${service.id}`} className="btn btn-primary sc-btn">Book Now</a>
                </article>
              ))
            )}
          </div>
        </section>
      )}

      <section className="card safety-section">
        <h2>Our safety standards</h2>
        <div className="safety-grid">
          {[
            ['🔍', 'Background Verified', 'All professionals undergo police verification and skill testing.'],
            ['😷', 'Safety Trained', 'Pros follow hygiene protocols and use sanitized equipment.'],
            ['🛡️', 'Insured Services', 'All bookings are covered under our service guarantee policy.'],
            ['⭐', 'Quality Checked', 'Regular audits and customer feedback loops ensure quality.'],
          ].map(([icon, title, desc]) => (
            <div key={title} className="safety-card">
              <span className="safety-icon">{icon}</span>
              <strong>{title}</strong>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ServicesPage

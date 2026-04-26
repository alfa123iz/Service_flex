import { useState } from 'react'

const allServices = [
  {
    category: 'Cleaning & Pest Control',
    icon: '🧹',
    color: '#e8f5e9',
    items: [
      { name: 'Home Deep Cleaning',    price: '₹2,799', duration: '4–6 hrs', rating: 4.8, reviews: 2341, path: '#/cleaner' },
      { name: 'Kitchen Cleaning',      price: '₹1,499', duration: '2–3 hrs', rating: 4.7, reviews: 1892, path: '#/cleaner' },
      { name: 'Bathroom Cleaning',     price: '₹799',   duration: '1–2 hrs', rating: 4.6, reviews: 3102, path: '#/cleaner' },
      { name: 'Sofa Shampooing',       price: '₹999',   duration: '2–3 hrs', rating: 4.7, reviews: 987,  path: '#/cleaner' },
      { name: 'Carpet Cleaning',       price: '₹1,199', duration: '2–3 hrs', rating: 4.5, reviews: 654,  path: '#/cleaner' },
      { name: 'Pest Control',          price: '₹1,299', duration: '1–2 hrs', rating: 4.8, reviews: 1543, path: '#/pest-control' },
    ],
  },
  {
    category: 'AC & Appliance Repair',
    icon: '❄️',
    color: '#e3f2fd',
    items: [
      { name: 'AC Service & Repair',   price: '₹799',   duration: '1–2 hrs', rating: 4.7, reviews: 4231, path: '#/ac-repair' },
      { name: 'AC Gas Refill',         price: '₹1,599', duration: '1–2 hrs', rating: 4.6, reviews: 2109, path: '#/ac-repair' },
      { name: 'AC Installation',       price: '₹1,099', duration: '2–3 hrs', rating: 4.8, reviews: 1876, path: '#/ac-repair' },
      { name: 'Washing Machine Repair',price: '₹499',   duration: '1 hr',    rating: 4.5, reviews: 1234, path: '#/ac-repair' },
      { name: 'Refrigerator Repair',   price: '₹599',   duration: '1–2 hrs', rating: 4.6, reviews: 987,  path: '#/ac-repair' },
      { name: 'Microwave Repair',      price: '₹399',   duration: '1 hr',    rating: 4.4, reviews: 765,  path: '#/ac-repair' },
    ],
  },
  {
    category: 'Beauty & Wellness',
    icon: '💇',
    color: '#fce4ec',
    items: [
      { name: 'Facial & Cleanup',      price: '₹699',   duration: '1 hr',    rating: 4.9, reviews: 5432, path: '#/salon-women' },
      { name: 'Hair Spa & Treatment',  price: '₹899',   duration: '1–2 hrs', rating: 4.8, reviews: 3210, path: '#/salon-women' },
      { name: 'Waxing Full Body',      price: '₹1,199', duration: '1–2 hrs', rating: 4.7, reviews: 2876, path: '#/salon-women' },
      { name: 'Manicure & Pedicure',   price: '₹799',   duration: '1 hr',    rating: 4.8, reviews: 2109, path: '#/salon-women' },
      { name: 'Bridal Makeup',         price: '₹4,999', duration: '3–4 hrs', rating: 4.9, reviews: 876,  path: '#/salon-women' },
      { name: 'Men\'s Haircut',        price: '₹299',   duration: '30 min',  rating: 4.6, reviews: 4321, path: '#/salon-men' },
    ],
  },
  {
    category: 'Home Repairs',
    icon: '🔧',
    color: '#fff3e0',
    items: [
      { name: 'Plumbing Repair',       price: '₹299',   duration: '1 hr',    rating: 4.7, reviews: 3456, path: '#/plumbing' },
      { name: 'Electrical Work',       price: '₹399',   duration: '1–2 hrs', rating: 4.6, reviews: 2987, path: '#/electrician' },
      { name: 'Carpentry',             price: '₹499',   duration: '2–3 hrs', rating: 4.8, reviews: 1876, path: '#/carpentry' },
      { name: 'Wall Painting',         price: '₹2,999', duration: '1–2 days',rating: 4.7, reviews: 1234, path: '#/painting' },
      { name: 'Waterproofing',         price: '₹3,499', duration: '1 day',   rating: 4.5, reviews: 654,  path: '#/painting' },
      { name: 'CCTV Installation',     price: '₹1,999', duration: '2–3 hrs', rating: 4.8, reviews: 987,  path: '#/electrician' },
    ],
  },
]

const filters = ['All', 'Cleaning', 'Repair', 'Beauty', 'Home']

function ServicesPage() {
  const [active, setActive] = useState('All')

  const visible = active === 'All' ? allServices : allServices.filter((g) =>
    g.category.toLowerCase().includes(active.toLowerCase())
  )

  return (
    <div className="page-stack">

      <section className="card page-hero">
        <p className="badge">All Services</p>
        <h1>One platform for every home service need</h1>
        <p>Browse 200+ services across cleaning, repairs, beauty and more. Transparent pricing, verified professionals.</p>
        <div className="hero-search" style={{ marginTop: '1rem' }}>
          <input type="text" placeholder="Search services…" readOnly />
          <a className="btn btn-primary" href="#/booking">Book Now</a>
        </div>
      </section>

      {/* Filter tabs */}
      <div className="filter-tabs">
        {filters.map((f) => (
          <button
            key={f}
            className={`filter-tab${active === f ? ' active' : ''}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {visible.map((group) => (
        <section key={group.category} className="card">
          <div className="section-header">
            <h2><span className="cat-icon">{group.icon}</span> {group.category}</h2>
            <a href="#/booking" className="see-all">Book now →</a>
          </div>
          <div className="cards-3">
            {group.items.map((item) => (
              <article key={item.name} className="service-card-uc" style={{ borderTop: `3px solid ${group.color.replace('e', 'c')}` }}>
                <div className="sc-top">
                  <h3>{item.name}</h3>
                  <span className="sc-price">{item.price}</span>
                </div>
                <div className="sc-meta">
                  <span>⏱ {item.duration}</span>
                  <span>⭐ {item.rating} ({item.reviews.toLocaleString()})</span>
                </div>
                <a href={item.path || '#/booking'} className="btn btn-primary sc-btn">View Details</a>
              </article>
            ))}
          </div>
        </section>
      ))}

      {/* Safety section */}
      <section className="card safety-section">
        <h2>Our safety standards</h2>
        <div className="safety-grid">
          {[
            ['🔍', 'Background Verified',   'All professionals undergo police verification and skill testing.'],
            ['😷', 'Safety Trained',         'Pros follow hygiene protocols and use sanitized equipment.'],
            ['🛡️', 'Insured Services',       'All bookings are covered under our service guarantee policy.'],
            ['⭐', 'Quality Checked',        'Regular audits and customer feedback loops ensure quality.'],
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

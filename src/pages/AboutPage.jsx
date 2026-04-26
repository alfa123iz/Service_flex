const team = [
  { name: 'Arjun Mehta',   role: 'Full Stack Developer', avatar: 'A', skills: ['React', 'Node.js', 'MongoDB'] },
  { name: 'Sneha Rao',     role: 'UI/UX Designer',       avatar: 'S', skills: ['Figma', 'CSS', 'Prototyping'] },
  { name: 'Rahul Verma',   role: 'Backend Developer',    avatar: 'R', skills: ['Express', 'REST APIs', 'JWT'] },
  { name: 'Pooja Nair',    role: 'QA & Testing',         avatar: 'P', skills: ['Testing', 'Postman', 'Docs'] },
]

const timeline = [
  { month: 'Jan 2024', event: 'Project ideation and requirement gathering' },
  { month: 'Feb 2024', event: 'UI/UX wireframes and design system created' },
  { month: 'Mar 2024', event: 'Frontend development with React + Vite' },
  { month: 'Apr 2024', event: 'Backend API with Express + MongoDB' },
  { month: 'May 2024', event: 'Integration, testing and final deployment' },
]

const techStack = [
  { layer: 'Frontend',  tech: 'React 19, Vite, CSS Variables',       icon: '⚛️' },
  { layer: 'Backend',   tech: 'Node.js, Express.js, REST API',        icon: '🟢' },
  { layer: 'Database',  tech: 'MongoDB, Mongoose ODM',                icon: '🍃' },
  { layer: 'Auth',      tech: 'JWT, bcryptjs, localStorage',          icon: '🔐' },
  { layer: 'Styling',   tech: 'Custom CSS, CSS Grid, Flexbox',        icon: '🎨' },
  { layer: 'Tooling',   tech: 'ESLint, Nodemon, npm',                 icon: '🛠️' },
]

function AboutPage() {
  return (
    <div className="page-stack">

      {/* Hero */}
      <section className="card page-hero" style={{ background: 'linear-gradient(135deg, #f1f7ee 0%, #fff 100%)' }}>
        <p className="badge">About ServiceFlex</p>
        <h1>Built with real-world service marketplace thinking</h1>
        <p>
          ServiceFlex is a final-year college project inspired by Urban Company. It demonstrates
          a full-stack, production-ready architecture for an on-demand home services platform.
        </p>
        <div className="trust-pills" style={{ marginTop: '1rem' }}>
          <span>⚛️ React + Vite</span>
          <span>🟢 Node.js</span>
          <span>🍃 MongoDB</span>
          <span>🔐 JWT Auth</span>
        </div>
      </section>

      {/* Mission */}
      <section className="card section-split">
        <div>
          <h2>Our mission</h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>
            To build a seamless, trustworthy platform that connects homeowners with skilled
            professionals — making home maintenance as easy as ordering food online.
          </p>
          <div className="why-list" style={{ marginTop: '1rem' }}>
            {[
              ['🎯', 'User-first booking experience with minimal friction'],
              ['🔍', 'Trust through verification, ratings and reviews'],
              ['💰', 'Transparent pricing with no hidden charges'],
              ['📱', 'Responsive design for all screen sizes'],
            ].map(([icon, text]) => (
              <div key={text} className="why-item"><span>{icon}</span><p>{text}</p></div>
            ))}
          </div>
        </div>
        <div className="info-box">
          <h3>Project highlights</h3>
          <ul className="check-list" style={{ listStyle: 'none', paddingLeft: 0 }}>
            {[
              '7 fully functional pages',
              'Real MongoDB backend',
              'JWT authentication',
              'Mock → Real API toggle',
              'Booking management system',
              'Responsive mobile layout',
            ].map((h) => <li key={h} style={{ padding: '0.3rem 0' }}>✅ {h}</li>)}
          </ul>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="card">
        <h2>Technology stack</h2>
        <div className="safety-grid">
          {techStack.map((t) => (
            <div key={t.layer} className="safety-card">
              <span className="safety-icon">{t.icon}</span>
              <strong>{t.layer}</strong>
              <p>{t.tech}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="card">
        <h2>Meet the team</h2>
        <div className="pros-grid">
          {team.map((m) => (
            <div key={m.name} className="pro-card">
              <div className="pro-avatar">{m.avatar}</div>
              <div className="pro-info">
                <strong>{m.name}</strong>
                <span>{m.role}</span>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                  {m.skills.map((s) => (
                    <span key={s} className="skill-tag">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="card">
        <h2>Project timeline</h2>
        <div className="timeline">
          {timeline.map((t, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-dot" />
              <div>
                <strong>{t.month}</strong>
                <p>{t.event}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="card app-banner">
        <div>
          <h2>Explore the platform</h2>
          <p>Browse services, create a booking or log in to see the full experience.</p>
          <div className="hero-actions">
            <a href="#/services" className="btn btn-primary">View Services</a>
            <a href="#/booking" className="btn btn-secondary">Book a Service</a>
          </div>
        </div>
        <div className="app-features">
          {['Open source project', 'College final year', 'Full stack MERN', 'Production ready'].map((f) => (
            <span key={f} className="app-feature-tag">✓ {f}</span>
          ))}
        </div>
      </section>

    </div>
  )
}

export default AboutPage

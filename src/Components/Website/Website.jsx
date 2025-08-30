import React from 'react';
import './Website.css';

export default function Website() {
  return (
    <div className="website-container">
      {/* Sticky Nav */}
      <header className="header">
        <div className="header-container">
          <div className="header-content">
            <a href="#home" className="logo-link">
              <div className="logo-icon">
                <svg viewBox="0 0 24 24" className="bolt-icon">
                  <path d="M13 2L3 14h7l-1 8 11-14h-7l0-6z"/>
                </svg>
              </div>
              <span className="logo-text">22Fix <span className="logo-accent">Solar</span></span>
            </a>
            <nav className="nav-menu">
              <a href="#solutions" className="nav-link">Our Solutions</a>
              <a href="#why" className="nav-link">Why Choose Us</a>
              <a href="#cases" className="nav-link">Case Studies</a>
              <a href="#contact" className="nav-link">Contact</a>
              <a href="#contact" className="nav-button">Get a Quote</a>
            </nav>
            <a href="#contact" className="mobile-quote-button">Quote</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="hero-section">
        <div className="hero-background" />
        <div className="hero-container">
          <div className="hero-grid">
            <div className="hero-content">
              <h1 className="hero-title">
                Power Without Interruption.
              </h1>
              <p className="hero-description">
                Premium solar, inverter & battery systems engineered for Nigerian homes, estates, schools and businesses. We design, install and maintain—so your lights stay on, day and night.
              </p>
              <div className="hero-buttons">
                <a href="#contact" className="primary-button">Request a Site Survey</a>
                <a href="#solutions" className="secondary-button">See Solutions</a>
              </div>
              <div className="hero-features">
                <div className="feature-item">
                  <div className="feature-indicator"/>
                  24/7 Support
                </div>
                <div className="feature-item">
                  <svg viewBox="0 0 24 24" className="feature-icon">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.9 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"/>
                  </svg>
                  5‑Year Warranty Options
                </div>
                <div className="feature-item">
                  <svg viewBox="0 0 24 24" className="feature-icon">
                    <path d="M12 8a4 4 0 100 8 4 4 0 000-8zm9 4a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  Flexible Payment Plans
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="visual-container">
                <div className="visual-content">
                  <div className="visual-emoji">☀️⚡</div>
                  <p className="visual-text">Smart hybrid systems • Lithium batteries • Pro installation • Remote monitoring</p>
                </div>
              </div>
              <div className="visual-badge">NEMSA‑compliant • Insured</div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="solutions-section">
        <div className="section-container">
          <h2 className="section-title">Our Solutions</h2>
          <p className="section-description">From compact home kits to estate‑wide and commercial systems, built for reliability and ROI.</p>

          <div className="solutions-grid">
            {[
              {
                title: 'Home & SME Hybrid Systems',
                bullets: ['Run lights, TV, freezer, routers', '3–10kVA inverters, lithium batteries', 'Installment plans available'],
              },
              {
                title: 'Estate & Multi‑Unit Power',
                bullets: ['Centralized or unit‑based systems', 'Load analysis & phased rollout', '24/7 monitoring & maintenance'],
              },
              {
                title: 'Commercial & Industrial',
                bullets: ['Hotels, hospitals, schools, banks', '20–500kVA solutions', 'O&M + SLAs for uptime'],
              },
              {
                title: 'Solar Street/Area Lighting',
                bullets: ['Roads, estates, campuses', 'Dusk‑to‑dawn automation', 'Vandal‑resistant hardware'],
              },
              {
                title: 'Energy Audits & Optimization',
                bullets: ['On‑site assessment', 'Load balancing & efficiency', 'Bill reduction strategies'],
              },
              {
                title: 'Maintenance & AMC',
                bullets: ['Preventive visits', 'Emergency call‑outs', 'Performance reporting'],
              },
            ].map((card) => (
              <div key={card.title} className="solution-card">
                <h3 className="solution-title">{card.title}</h3>
                <ul className="solution-list">
                  {card.bullets.map((b) => (<li key={b}>{b}</li>))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why" className="why-section">
        <div className="section-container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="features-grid">
            {[
              {title: 'Engineering‑First', text: 'Certified engineers, proper load study, right‑sizing. No guesswork.'},
              {title: 'Top‑Tier Hardware', text: 'Tier‑1 panels, LiFePO₄ batteries, reputable inverter brands.'},
              {title: 'Uptime Guarantee', text: 'SLAs with guaranteed response times and spare part stock.'},
              {title: 'Transparent Pricing', text: 'Clear BOQs, no hidden costs, optional financing.'},
            ].map((f) => (
              <div key={f.title} className="feature-card">
                <h3 className="feature-card-title">{f.title}</h3>
                <p className="feature-card-text">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="cases" className="cases-section">
        <div className="section-container">
          <div className="cases-header">
            <div>
              <h2 className="section-title">Case Studies</h2>
              <p className="section-description">Real projects. Real results. Use these as social proof in your sales deck.</p>
            </div>
            <a href="#contact" className="cases-button">Start Your Project</a>
          </div>

          <div className="cases-grid">
            {[
              {title: 'Lekki 40‑Unit Estate', impact: '95% diesel reduction, 24/7 uptime', size: '320kWh • 60kW hybrid'},
              {title: 'Victoria Island Boutique Hotel', impact: 'Eliminated generator noise complaints', size: '180kWh • 40kW hybrid'},
              {title: 'Ikeja Private School', impact: 'Computer labs run all day', size: '120kWh • 25kW hybrid'},
            ].map((c) => (
              <article key={c.title} className="case-card">
                <div className="case-visual">
                  <svg viewBox="0 0 200 120" className="case-icon">
                    <rect x="10" y="70" width="180" height="30" rx="6" fill="#facc15"/>
                    <rect x="20" y="30" width="30" height="30" rx="4" fill="#94a3b8"/>
                    <rect x="60" y="30" width="30" height="30" rx="4" fill="#94a3b8"/>
                    <rect x="100" y="30" width="30" height="30" rx="4" fill="#94a3b8"/>
                    <rect x="140" y="30" width="30" height="30" rx="4" fill="#94a3b8"/>
                  </svg>
                </div>
                <div className="case-content">
                  <h3 className="case-title">{c.title}</h3>
                  <p className="case-size">{c.size}</p>
                  <p className="case-impact">Impact: {c.impact}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section">
        <div className="section-container">
          <h2 className="section-title">Contact</h2>
          <p className="section-description">Request a site survey or a quick quote. We respond within 24 hours.</p>

          <div className="contact-grid">
            <form className="contact-form">
              <div className="form-row">
                <label className="form-label">Name
                  <input className="form-input" placeholder="Your full name"/>
                </label>
                <label className="form-label">Phone/Email
                  <input className="form-input" placeholder="080..., name@company.com"/>
                </label>
              </div>
              <label className="form-label">Location
                <input className="form-input" placeholder="Estate/Area, City"/>
              </label>
              <label className="form-label">What do you want to power?
                <textarea className="form-textarea" rows={4} placeholder="e.g., 1 freezer, TVs, ACs, office equipment"/>
              </label>
              <button type="button" className="form-button">Request Quote</button>
              <p className="form-disclaimer">By submitting, you agree to be contacted by 22Fix Solar via phone/WhatsApp/email.</p>
            </form>

            <div className="contact-info">
              <h3 className="info-title">Head Office</h3>
              <p className="info-text">Lagos, Nigeria</p>
              <div className="info-grid">
                <div className="info-card">
                  <p className="info-label">Phone</p>
                  <p className="info-value">+234 (0) 800 000 0000</p>
                </div>
                <div className="info-card">
                  <p className="info-label">Email</p>
                  <p className="info-value">sales@22fixsolar.com</p>
                </div>
              </div>
              <div className="hours-card">
                <p className="info-label">Hours</p>
                <p className="info-value">Mon–Sat: 8:00–18:00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <p>© {new Date().getFullYear()} 22Fix Solar. All rights reserved.</p>
          <div className="footer-links">
            <a href="#home" className="footer-link">Home</a>
            <a href="#solutions" className="footer-link">Solutions</a>
            <a href="#why" className="footer-link">Why Us</a>
            <a href="#cases" className="footer-link">Case Studies</a>
            <a href="#contact" className="footer-link">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
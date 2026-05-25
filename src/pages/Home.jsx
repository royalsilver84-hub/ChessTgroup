import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => (
  <>
    <section className="hero">
      <div className="container hero-content">
        <h1>Drive Growth. Build Trust. Scale Faster.</h1>
        <p>Enterprise-grade solutions tailored for modern businesses. Transparent, efficient, and built for results.</p>
        <div className="hero-buttons">
          <Link to="/contact" className="btn btn-primary">Reach Out</Link>
          <Link to="/services" className="btn btn-outline">Explore Solutions</Link>
        </div>
      </div>
    </section>
    <section className="features">
      <div className="container">
        <h2 className="section-title">Why Industry Leaders Choose Us</h2>
        <div className="features-grid">
          {[
            { icon: "📊", title: "Data-Driven Strategy", desc: "Transform raw metrics into actionable intelligence." },
            { icon: "🔒", title: "Enterprise Security", desc: "Bank-grade encryption and compliance built in." },
            { icon: "🚀", title: "Rapid Deployment", desc: "Launch initiatives in days, not months." }
          ].map((f, i) => (
            <div key={i} className="feature-card">
              <div className="icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Home;
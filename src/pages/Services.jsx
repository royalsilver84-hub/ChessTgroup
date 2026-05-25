import React from 'react';

const services = [
  { title: "Digital Transformation", desc: "Modernize legacy systems with cloud-native architecture.", color: "var(--red)" },
  { title: "Cybersecurity Consulting", desc: "Protect assets with zero-trust frameworks & audits.", color: "var(--green)" },
  { title: "Data Analytics & AI", desc: "Turn raw data into predictive business insights.", color: "var(--yellow)" },
  { title: "Cloud Infrastructure", desc: "Scalable AWS/Azure/GCP deployments managed 24/7.", color: "var(--red)" },
  { title: "UX/UI Design", desc: "Human-centered interfaces that boost engagement.", color: "var(--green)" },
  { title: "DevOps & Automation", desc: "CI/CD pipelines, IaC, and zero-downtime releases.", color: "var(--yellow)" }
];

const Services = () => (
  <section className="inner-page">
    <div className="container page-header">
      <h1>Our Services</h1>
      <p>End-to-end solutions engineered for enterprise performance.</p>
    </div>
    <div className="container services-grid">
      {services.map((s, i) => (
        <div key={i} className="service-card" style={{ borderTopColor: s.color }}>
          <h3>{s.title}</h3>
          <p>{s.desc}</p>
          <a href="/contact" className="text-link">Learn More →</a>
        </div>
      ))}
    </div>
  </section>
);

export default Services;
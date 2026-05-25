import React from 'react';

const projects = [
  { title: "FinTech Platform Migration", category: "Cloud & Security", status: "Live" },
  { title: "Healthcare Data Pipeline", category: "Analytics & AI", status: "Live" },
  { title: "Retail Omnichannel App", category: "UX & Mobile", status: "Beta" },
  { title: "Supply Chain Automation", category: "DevOps", status: "Live" }
];

const Portfolio = () => (
  <section className="inner-page">
    <div className="container page-header">
      <h1>Case Studies</h1>
      <p>Real results from real partnerships.</p>
    </div>
    <div className="container portfolio-grid">
      {projects.map((p, i) => (
        <div key={i} className="project-card">
          <div className="project-img"></div>
          <div className="project-info">
            <span className="badge">{p.status}</span>
            <h3>{p.title}</h3>
            <p>{p.category}</p>
            <button className="btn btn-secondary btn-sm">View Details</button>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Portfolio;
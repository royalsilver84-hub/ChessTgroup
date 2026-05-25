import React from 'react';

const About = () => (
  <section className="inner-page">
    <div className="container page-header">
      <h1>About ChessTGroup</h1>
      <p>Empowering businesses since 2010 with innovation and integrity.</p>
    </div>
    <div className="container about-grid">
      <div className="about-text">
        <h2>Our Mission</h2>
        <p>We bridge the gap between complex enterprise technology and real-world business outcomes. Our team of strategists, engineers, and consultants work collaboratively to deliver scalable solutions.</p>
        <h3>Core Values</h3>
        <ul className="value-list">
          <li>✅ Transparency in every engagement</li>
          <li>✅ Agile execution with measurable ROI</li>
          <li>✅ Long-term partnerships over short-term wins</li>
        </ul>
      </div>
      <div className="stats-grid">
        <div className="stat-box"><span className="stat-num">600+</span><span>Clients Served</span></div>
        <div className="stat-box"><span className="stat-num">97%</span><span>Retention Rate</span></div>
        <div className="stat-box"><span className="stat-num">20+</span><span>Global Offices</span></div>
      </div>
    </div>
  </section>
);

export default About;
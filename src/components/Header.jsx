// src/components/Header.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">ChessT<span>Group</span></Link>
        <nav className="nav">
          <ul>
            <li><Link to="/" className={isActive('/')}>Home</Link></li>
            <li><Link to="/about" className={isActive('/about')}>About</Link></li>
            <li><Link to="/services" className={isActive('/services')}>Services</Link></li>
            <li><Link to="/portfolio" className={isActive('/portfolio')}>Portfolio</Link></li>
            <li><Link to="/contact" className={isActive('/contact')}>Contact</Link></li>
          </ul>
        </nav>
        <Link to="/contact" className="btn btn-primary">Get Started</Link>
      </div>
    </header>
  );
};

export default Header;
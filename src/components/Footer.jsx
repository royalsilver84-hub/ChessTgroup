import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>Chess T Group</h3>
          <p>...Building Perfection. Building the future of enterprise efficiency.</p>
        </div>
        <div>
          <h4>Company</h4>
          <ul><li>About</li><li>Careers</li><li>Press</li></ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul><li>Privacy</li><li>Terms</li><li>Compliance</li></ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} ChessTGroup. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
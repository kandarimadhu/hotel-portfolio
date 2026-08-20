import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>Sofitel Obelisk</h4>
            <p>Dubai · UAE</p>
            <p>Luxury banquets &amp; Indian cuisine</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <a href="#rooms">Rooms</a>
            <br />
            <a href="#services">Services</a>
            <br />
            <a href="#gallery">Gallery</a>
          </div>
          <div>
            <h4>Contact</h4>
            <p>+971 50 671 5842</p>
            <p>mukeshkandai898@gmail.com</p>
          </div>
          <div>
            <h4>Follow</h4>
            <p><i className="fab fa-instagram"></i> @sofitelobelisk</p>
            <p><i className="fab fa-facebook"></i> Sofitel Obelisk</p>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; 2026 Sofitel Dubai The Obelisk · crafted with care
        </div>
      </div>
    </footer>
  );
};

export default Footer;
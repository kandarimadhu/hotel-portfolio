import React from 'react';
import './Location.css';

const Location = () => {
  return (
    <section id="location" className="location">
      <div className="container">
        <h2 className="section-title">Location &amp; Contact</h2>
        <div className="loc-grid">
          <div className="loc-info">
            <p><i className="fas fa-map-marker-alt"></i> Sofitel Dubai The Obelisk, Dubai, UAE</p>
            <p><i className="fas fa-phone-alt"></i> +971 50 671 5842</p>
            <p><i className="fas fa-envelope"></i> mukeshkandai898@gmail.com</p>
            <p><i className="fas fa-globe"></i> www.sofitel-dubai-obelisk.com</p>
            <div className="chef-badge">
              <i className="fas fa-user-tie"></i> Chef Mukesh Singh · Commis II
            </div>
          </div>
          <div className="contact-card">
            <h4>Get in touch</h4>
            <p>For banquet inquiries, reservations, or private events.</p>
            <a href="#booking" className="btn-primary contact-btn">Contact us</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
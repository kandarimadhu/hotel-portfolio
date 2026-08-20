import React from 'react';
import './Dining.css';
import diningImage from '../assets/images/hotel2.jpg';  // ← Changed ./ to ../

const Dining = () => {
  return (
    <section id="dining" className="dining">
      <div className="container">
        <h2 className="section-title">Dining</h2>
        <div className="section-sub">Indian Palace Restaurant · authentic flavours</div>
        <div className="dining-grid">
          <div className="dining-text">
            <p>
              Our restaurant showcases the rich heritage of Indian cuisine, from traditional 
              curries to contemporary interpretations. Led by our culinary team, each dish 
              reflects precision and passion.
            </p>
            <p className="dining-features">
              <i className="fas fa-check-circle"></i> Signature dishes · Tandoori · Hyderabadi biryani
            </p>
            <p className="dining-features">
              <i className="fas fa-check-circle"></i> Open for breakfast, lunch &amp; dinner
            </p>
          </div>
          <div className="dining-image">
            <img src={diningImage} alt="Dining at Sofitel Obelisk" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dining;
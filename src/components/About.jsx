import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container about-wrap">
        <h2 className="section-title">About the Hotel</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              Sofitel Dubai The Obelisk is a landmark of French luxury in the heart of Dubai. 
              With 7+ years of culinary excellence, our banquet kitchen and signature Indian 
              cuisine set new standards.
            </p>
            <p>
              Under the leadership of Chef Mukesh Singh (Commis II – Banquet), we deliver 
              impeccable service for large-scale events, VIP gatherings, and intimate dining.
            </p>
            <div className="about-highlight">
              <h4>Commis II · Banquet Kitchen</h4>
              <p>
                Since November 2025, Chef Mukesh ensures HACCP compliance, high-volume 
                production, and pristine presentation for every event.
              </p>
            </div>
          </div>
          <div className="about-highlight philosophy">
            <h4>Our Philosophy</h4>
            <p>“Consistency, quality, and artistry – from banquet production to the final plate.”</p>
            <p className="star">
              <i className="fas fa-star"></i> 7+ years of luxury hospitality
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
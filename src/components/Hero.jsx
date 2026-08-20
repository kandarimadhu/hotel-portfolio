import React from 'react';
import './Hero.css';
import heroImage from '../assets/images/hotel1.jpg';  // ← Changed ./ to ../

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <h1>Luxury <i>&amp;</i> Elegance <br />in Dubai</h1>
          <p>
            Experience world-class hospitality at Sofitel Dubai The Obelisk. 
            Banquet excellence, Indian-inspired culinary artistry, and timeless comfort.
          </p>
          <a href="#booking" className="btn-primary">Reserve Now</a>
        </div>
        <div className="hero-image">
          <img src={heroImage} alt="Sofitel Dubai The Obelisk" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
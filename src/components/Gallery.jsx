import React from 'react';
import './Gallery.css';

const Gallery = () => {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <h2 className="section-title">Gallery</h2>
        <div className="section-sub">Moments from our banquets &amp; culinary artistry</div>
        <div className="gallery-grid">
          {/* Banquet Hall Images */}
          <img 
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop" 
            alt="Elegant Banquet Hall" 
          />
          <img 
            src="https://images.unsplash.com/photo-1530023367847-a683933f4172?w=600&h=400&fit=crop" 
            alt="Banquet Table Setup" 
          />
          <img 
            src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop" 
            alt="Wedding Banquet" 
          />
          <img 
            src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&h=400&fit=crop" 
            alt="Banquet Dining" 
          />
        </div>
      </div>
    </section>
  );
};

export default Gallery;
import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo" onClick={() => scrollToSection('home')}>
          Sofitel <span>Obelisk</span>
        </div>
        <div className="hamburger" onClick={toggleMenu}>
          <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </div>
        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a>
          <a href="#rooms" onClick={(e) => { e.preventDefault(); scrollToSection('rooms'); }}>Rooms</a>
          <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services</a>
          <a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }}>Gallery</a>
          <a href="#dining" onClick={(e) => { e.preventDefault(); scrollToSection('dining'); }}>Dining</a>
          <a href="#location" onClick={(e) => { e.preventDefault(); scrollToSection('location'); }}>Contact</a>
          <a href="#booking" onClick={(e) => { e.preventDefault(); scrollToSection('booking'); }}>Book</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
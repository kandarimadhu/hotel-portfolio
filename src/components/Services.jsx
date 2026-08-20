import React from 'react';
import './Services.css';

const servicesData = [
  { icon: 'fa-utensils', label: 'Banquet Kitchen' },
  { icon: 'fa-wine-glass-alt', label: 'VIP Service' },
  { icon: 'fa-users-cog', label: 'Event Production' },
  { icon: 'fa-shield-alt', label: 'HACCP Standards' },
  { icon: 'fa-clock', label: 'High-Volume Service' },
  { icon: 'fa-leaf', label: 'Indian Cuisine' }
];

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Services &amp; Facilities</h2>
        <div className="section-sub">Tailored for banquets, events, and fine dining</div>
        <div className="service-grid">
          {servicesData.map((service, index) => (
            <div className="service-item" key={index}>
              <i className={`fas ${service.icon}`}></i>
              <h4>{service.label}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
import React, { useState } from 'react';
import './Booking.css';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    checkin: '',
    checkout: '',
    guests: '2',
    special: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Booking request received! We\'ll contact you shortly.');
    setFormData({
      name: '',
      email: '',
      checkin: '',
      checkout: '',
      guests: '2',
      special: ''
    });
  };

  return (
    <section id="booking" className="booking">
      <div className="container">
        <h2 className="section-title">Book Your Stay</h2>
        <div className="section-sub">Reserve your room or banquet event</div>
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <input
              type="date"
              name="checkin"
              value={formData.checkin}
              onChange={handleChange}
              required
            />
            <input
              type="date"
              name="checkout"
              value={formData.checkout}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5+ Guests</option>
            </select>
            <input
              type="text"
              name="special"
              placeholder="Special requests (optional)"
              value={formData.special}
              onChange={handleChange}
            />
          </div>
          <button type="submit" className="btn-primary submit-btn">
            Check Availability
          </button>
        </form>
      </div>
    </section>
  );
};

export default Booking;
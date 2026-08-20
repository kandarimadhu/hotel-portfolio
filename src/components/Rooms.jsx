import React from 'react';
import './Rooms.css';

const roomsData = [
  {
    name: 'Deluxe Suite',
    price: 'AED 1,250',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop',  // ← NEW Deluxe image
    description: 'Spacious suite with panoramic city views'
  },
  {
    name: 'Executive Room',
    price: 'AED 890',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&h=400&fit=crop',  // ← NEW Executive image
    description: 'Elegant room with modern amenities'
  },
  {
    name: 'Royal Banquet Suite',
    price: 'AED 2,100',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop',  // ← NEW Royal image
    description: 'Luxury suite for VIP events and stays'
  }
];

const Rooms = () => {
  return (
    <section id="rooms" className="rooms">
      <div className="container">
        <h2 className="section-title">Accommodation</h2>
        <div className="section-sub">Luxury rooms &amp; suites with panoramic views</div>
        <div className="room-cards">
          {roomsData.map((room, index) => (
            <div className="room-card" key={index}>
              <img src={room.image} alt={room.name} />
              <div className="room-card-body">
                <h3>{room.name}</h3>
                <p className="room-desc">{room.description}</p>
                <div className="price">
                  <strong>{room.price}</strong> / night
                </div>
                <a href="#booking" className="btn-outline book-btn">Book now</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
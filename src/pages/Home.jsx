import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Rooms from '../components/Rooms';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Dining from '../components/Dining';
import Location from '../components/Location';
import Booking from '../components/Booking';

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Rooms />
      <Services />
      <Gallery />
      <Dining />
      <Location />
      <Booking />
    </>
  );
};

export default Home;
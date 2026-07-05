import React from 'react'
import Hero from './Hero/hero';
import Services from './Services/Services';
import Resume from './Resume/Resume';

const Home = () => {
  return (
    <div className=''>
      <Hero/>
      <Services />
      <Resume/>
    </div>
  );
};

export default Home;

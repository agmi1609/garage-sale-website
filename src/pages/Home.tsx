import React from 'react';
import Hero from '../components/Hero';
import WhatWeBuy from '../components/WhatWeBuy';
import HowItWorks from '../components/HowItWorks';
import ContactForm from '../components/ContactForm';

const Home = () => {
  return (
    <>
      <Hero />
      <WhatWeBuy />
      <HowItWorks />
      <ContactForm />
    </>
  );
};

export default Home;
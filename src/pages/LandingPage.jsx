import React, { useEffect } from 'react';
import MainLayout from '../layout/MainLayout';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Services from '../components/sections/Services';
import Specialties from '../components/sections/Specialties';
import HowItWorks from '../components/sections/HowItWorks';
import BookingSection from '../components/sections/BookingSection';

const LandingPage = () => {
  useEffect(() => {
    // Smooth scrolling for hash links
    const handleHashClick = (e) => {
      const target = e.target;
      if (target.tagName === 'A' && target.hash) {
        e.preventDefault();
        const element = document.querySelector(target.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          // Update URL without reload
          window.history.pushState(null, '', target.hash);
        }
      }
    };

    document.addEventListener('click', handleHashClick);
    return () => document.removeEventListener('click', handleHashClick);
  }, []);

  return (
    <MainLayout>
      <Hero />
      <About />
      <Services />
      <Specialties />
      <HowItWorks />
      <BookingSection />
    </MainLayout>
  );
};

export default LandingPage;

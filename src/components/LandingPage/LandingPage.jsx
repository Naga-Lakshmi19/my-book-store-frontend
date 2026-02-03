import React from 'react';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import BooksSection from './BooksSection';
import TestimonialsSection from './TestimonialsSection';
import MoreInfoSection from './MoreInfoSection';
import NewsletterSection from './NewsletterSection';

const LandingPage = ({ onNavigate }) => {
  return (
    <div className="landing-container">
      <HeroSection onExplore={() => document.getElementById('books-section').scrollIntoView({ behavior: 'smooth' })} />
      <AboutSection />
      <div id="books-section">
        <BooksSection />
      </div>
      <TestimonialsSection />
      <MoreInfoSection />
      <NewsletterSection />
      
      <div className="footer-action">
         <h2>Ready to Start Your Journey?</h2>
         <button className="cta-button" onClick={() => onNavigate('form')}>
           Register / Order Now
         </button>
      </div>
    </div>
  );
};

export default LandingPage;

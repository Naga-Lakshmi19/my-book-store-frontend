import React from 'react';

const HeroSection = ({ onExplore }) => {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">Welcome to BookHaven</h1>
        <p className="hero-tagline">Your one-stop destination for books. Discover stories that inspire.</p>
        <button className="cta-button" onClick={onExplore}>
          Explore Books
        </button>
      </div>
    </section>
  );
};

export default HeroSection;

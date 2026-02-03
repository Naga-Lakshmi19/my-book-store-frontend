import React from 'react';
import bookLogo from '../assets/book_logo.png';

const SplashScreen = ({ onGetStarted }) => {
  return (
    <div className="splash-container">
      <div className="splash-content">
        <div className="logo-circle">
          <img src={bookLogo} alt="My Book Store Logo" className="logo-image" />
        </div>
        
        <h1 className="app-title">BookHaven</h1>
        <p className="app-subtitle">Discover Your Next Favorite Adventure</p>
        
        <button className="get-started-btn" onClick={onGetStarted}>
          Get Started
        </button>
      </div>
    </div>
  );
};

export default SplashScreen;

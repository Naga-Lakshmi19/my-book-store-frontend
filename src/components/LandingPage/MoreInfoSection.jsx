import React from 'react';

const MoreInfoSection = () => {
  return (
    <section className="more-info-section section">
      <div className="container">
        <h2 className="section-title">Why Choose BookHaven?</h2>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Fast Delivery</h3>
            <p>Get your favorite books delivered to your doorstep within 24 hours.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Curated Collection</h3>
            <p>Hand-picked titles from bestsellers to rare hidden gems.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Payment</h3>
            <p>Your data is protected with state-of-the-art encryption.</p>
          </div>
        </div>

        <div className="contact-highlight">
          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <span>123 Literary Lane, Booktown</span>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📞</div>
            <span>(555) 123-4567</span>
          </div>
          <div className="contact-item">
            <div className="contact-icon">✉️</div>
            <span>support@bookhaven.com</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MoreInfoSection;

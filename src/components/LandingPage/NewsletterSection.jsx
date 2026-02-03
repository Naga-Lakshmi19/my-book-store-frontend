import React, { useState } from 'react';

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(""); // idle, subscribing, success, error

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus("subscribing");
    
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      
      // Reset status after 3 seconds
      setTimeout(() => setStatus(""), 3000);
    }, 1500);
  };

  return (
    <section className="newsletter-section section">
      <div className="container">
        <div className="newsletter-content">
          <h2 className="newsletter-title">Stay Updated</h2>
          <p className="newsletter-text">Subscribe to our newsletter for new arrivals, special offers, and book recommendations.</p>
          
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="newsletter-input"
              required
            />
            <button type="submit" className="newsletter-btn" disabled={status === 'subscribing' || status === 'success'}>
              {status === 'subscribing' ? '...' : status === 'success' ? 'Subscribed!' : 'Subscribe'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
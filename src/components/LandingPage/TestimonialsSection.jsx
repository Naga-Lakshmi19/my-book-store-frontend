import React from 'react';
import { testimonialsData } from '../../data/mockData';

const TestimonialsSection = () => {
  return (
    <section className="testimonials-section section">
      <div className="container">
        <h2 className="section-title">What Readers Say</h2>
        <div className="testimonials-grid">
          {testimonialsData.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="rating">{'★'.repeat(testimonial.rating)}</div>
              <p className="testimonial-quote">"{testimonial.comment}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

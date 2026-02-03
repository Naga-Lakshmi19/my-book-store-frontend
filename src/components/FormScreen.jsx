import React, { useState } from "react";
import bookLogo from '../assets/book_logo.png';

const FormScreen = ({ goBack }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    pincode: "",
    phone: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitData = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.address || !formData.pincode || !formData.email) {
      setMessage("Please fill all required fields");
      return;
    }

    try {
      setMessage("Processing order...");
      await new Promise(resolve => setTimeout(resolve, 1500));
      setMessage("Order placed successfully! 📚✅");
    } catch {
      setMessage("Something went wrong. Please try again. ❌");
    }
  };

  return (
    <div className="form-screen-container section">
      <div className="container">
        <button className="back-link" onClick={goBack}>← Back to Home</button>
        
        <div className="form-card">
          <div className="form-header">
            <img src={bookLogo} alt="Logo" className="form-logo" />
            <h2>Complete Your Order</h2>
            <p>Please enter your shipping details below</p>
          </div>

          <form onSubmit={submitData} className="order-form">
            <div className="form-group">
              <label>Full Name *</label>
              <input 
                type="text"
                name="name"
                placeholder="John Doe" 
                onChange={handleChange} 
                value={formData.name}
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input 
                type="email"
                name="email"
                placeholder="john@example.com" 
                onChange={handleChange} 
                value={formData.email}
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input 
                type="tel"
                name="phone"
                placeholder="(555) 123-4567" 
                onChange={handleChange} 
                value={formData.phone}
              />
            </div>

            <div className="form-group">
              <label>Shipping Address *</label>
              <textarea 
                name="address"
                placeholder="123 Book St, Library City" 
                onChange={handleChange} 
                value={formData.address}
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Pincode *</label>
              <input 
                type="text"
                name="pincode"
                placeholder="123456" 
                onChange={handleChange} 
                value={formData.pincode}
              />
            </div>

            <button type="submit" className="submit-btn">Place Order</button>
            
            {message && <div className={`form-message ${message.includes('✅') ? 'success' : 'error'}`}>{message}</div>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormScreen;

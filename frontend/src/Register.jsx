// src/components/Register.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    password: '',
    default_address: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    
    if (!formData.mobile) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, number, and special character';
    }
    
    if (!formData.default_address.trim()) {
      newErrors.default_address = 'Address is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (validateForm()) {
    setIsSubmitting(true);
    
    try {
      const response = await axios.post('http://localhost:5000/api/register', formData);
      setIsSubmitting(false);
      navigate('/login');
    } catch (error) {
      // Handle specific errors
     if (error.response && error.response.data && error.response.data.error) {
    if (error.response.data.error.includes('Email')) {
        setErrors({ ...errors, email: error.response.data.error });
    } else {
        setErrors({ ...errors, server: error.response.data.error });
    }
} else {
    setErrors({ ...errors, server: 'Registration failed. Please try again.' });
}
    }
  }
};

  return (
    <div className="register-container">
      <div className="register-background"></div>
      
      <div className="register-card">
        <div className="register-header">
          <div className="logo">
            <span className="logo-icon">🍏</span>
            <h1>FreshBasket</h1>
          </div>
          <h2>Create Your Account</h2>
          <p>Join us for fresh produce delivered to your door</p>
        </div>
        
        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-row">
            <div className={`form-group ${errors.name ? 'error' : ''}`}>
              <label htmlFor="name">Full Name</label>
              <div className="input-with-icon">
                <span className="input-icon">👤</span>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={errors.name ? 'error' : ''}
                />
              </div>
              {errors.name && <div className="error-message">{errors.name}</div>}
            </div>
            
            <div className={`form-group ${errors.mobile ? 'error' : ''}`}>
              <label htmlFor="mobile">Mobile Number</label>
              <div className="input-with-icon">
                <span className="input-icon">📱</span>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter your mobile number"
                  className={errors.mobile ? 'error' : ''}
                />
              </div>
              {errors.mobile && <div className="error-message">{errors.mobile}</div>}
            </div>
          </div>
          
          <div className="form-row">
            <div className={`form-group ${errors.email ? 'error' : ''}`}>
              <label htmlFor="email">Email Address</label>
              <div className="input-with-icon">
                <span className="input-icon">✉️</span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={errors.email ? 'error' : ''}
                />
              </div>
              {errors.email && <div className="error-message">{errors.email}</div>}
            </div>
            
            <div className={`form-group ${errors.password ? 'error' : ''}`}>
              <label htmlFor="password">Password</label>
              <div className="input-with-icon">
                <span className="input-icon">🔒</span>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a secure password"
                  className={errors.password ? 'error' : ''}
                />
              </div>
              {errors.password && <div className="error-message">{errors.password}</div>}
            </div>
          </div>
          
          <div className={`form-group ${errors.default_address ? 'error' : ''}`}>
            <label htmlFor="default_address">Default Delivery Address</label>
            <div className="input-with-icon">
              <span className="input-icon">🏠</span>
              <textarea
                id="default_address"
                name="default_address"
                value={formData.default_address}
                onChange={handleChange}
                placeholder="Enter your full address for delivery"
                className={errors.default_address ? 'error' : ''}
                rows="3"
              ></textarea>
            </div>
            {errors.default_address && <div className="error-message">{errors.default_address}</div>}
          </div>
          
          <div className="password-strength">
            <div className="strength-meter">
              <div 
                className={`strength-bar ${formData.password.length === 0 ? 'empty' : formData.password.length < 4 ? 'weak' : formData.password.length < 8 ? 'medium' : 'strong'}`}
              ></div>
            </div>
            <div className="strength-text">
              Password strength: 
              <span className={formData.password.length === 0 ? 'empty' : formData.password.length < 4 ? 'weak' : formData.password.length < 8 ? 'medium' : 'strong'}>
                {formData.password.length === 0 ? ' None' : 
                 formData.password.length < 4 ? ' Weak' : 
                 formData.password.length < 8 ? ' Medium' : ' Strong'}
              </span>
            </div>
          </div>
          
          <div className="terms">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">
              I agree to the <Link to="/terms">Terms of Service</Link> and <Link to="/privacy">Privacy Policy</Link>
            </label>
          </div>
          
          <button 
            type="submit" 
            className="register-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="spinner"></div>
            ) : (
              'Create Account'
            )}
          </button>
          
          <div className="divider">
            <span>or sign up with</span>
          </div>
          
          <div className="social-register">
            <button type="button" className="social-btn google">
              <span className="social-icon">G</span> Google
            </button>
            <button type="button" className="social-btn facebook">
              <span className="social-icon">f</span> Facebook
            </button>
          </div>
          
          <div className="login-link">
            Already have an account? <Link to="/login">Log in</Link>
          </div>
        </form>
      </div>
      
      <div className="register-footer">
        <Link to="/" className="home-link">← Back to Home</Link>
        <div className="copyright">© 2023 FreshBasket. All rights reserved.</div>
      </div>
    </div>
  );
};

export default Register;
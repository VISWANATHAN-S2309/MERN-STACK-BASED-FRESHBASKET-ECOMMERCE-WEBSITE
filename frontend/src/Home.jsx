import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import vegeImg from './assets/images/vege.png';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1>Welcome to <span className="brand">FreshBasket</span></h1>
          <p className="subtitle">Your Go-To for Premium Fruits & Veggies</p>
          <div className="cta-buttons">
            <button className="btn primary" onClick={() => navigate('/register')}>
              Get Started
            </button>
            <button className="btn secondary" onClick={() => navigate('/about')}>
              Learn More
            </button>
          </div>
        </div>
        <div className="hero-overlay"></div>
      </header>

      {/* Features Section */}
      <section className="features">
        <div className="features-content">
          <div className="features-text">
            <h2>Why Choose FreshBasket?</h2>
            <ul className="features-list">
              <li>
                <div className="feature-icon">
                  <span className="icon">🌱</span>
                </div>
                <div className="feature-text">
                  <h3>100% Organic & Fresh</h3>
                  <p>Harvested at peak freshness for maximum nutrition</p>
                </div>
              </li>
              <li>
                <div className="feature-icon">
                  <span className="icon">🏡</span>
                </div>
                <div className="feature-text">
                  <h3>Locally Sourced</h3>
                  <p>Directly from trusted farms in your community</p>
                </div>
              </li>
              <li>
                <div className="feature-icon">
                  <span className="icon">🌍</span>
                </div>
                <div className="feature-text">
                  <h3>Eco-Friendly Packaging</h3>
                  <p>Zero-waste solutions for a greener planet</p>
                </div>
              </li>
              <li>
                <div className="feature-icon">
                  <span className="icon">👑</span>
                </div>
                <div className="feature-text">
                  <h3>Premium Quality</h3>
                  <p>Exceptional quality at affordable prices</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="features-image-container">
            <img src={vegeImg} alt="Farm Fresh" className="features-image" />
            <div className="image-overlay"></div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="reviews">
        <div className="section-header">
          <h2>What Our Customers Say</h2>
          <p>Join thousands of happy customers</p>
        </div>
        <div className="reviews-grid">
          <div className="review-card">
            <div className="review-content">
              <div className="rating">★★★★★</div>
              <blockquote>
                “FreshBasket always delivers high-quality produce. I've never been disappointed with their service!”
              </blockquote>
            </div>
            <div className="review-author">
              <div className="author-avatar">JD</div>
              <div className="author-info">
                <strong>Jane Doe</strong>
                <span>Regular Customer</span>
              </div>
            </div>
          </div>
          
          <div className="review-card">
            <div className="review-content">
              <div className="rating">★★★★★</div>
              <blockquote>
                “The variety and freshness of the fruits are outstanding! My family loves the weekly basket.”
              </blockquote>
            </div>
            <div className="review-author">
              <div className="author-avatar">JS</div>
              <div className="author-info">
                <strong>John Smith</strong>
                <span>Family Plan Subscriber</span>
              </div>
            </div>
          </div>
          
          <div className="review-card">
            <div className="review-content">
              <div className="rating">★★★★★</div>
              <blockquote>
                “Great place to shop for organic produce. Fair prices and excellent quality every time.”
              </blockquote>
            </div>
            <div className="review-author">
              <div className="author-avatar">ER</div>
              <div className="author-info">
                <strong>Emily Roberts</strong>
                <span>Vegetarian Chef</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready for Fresher Groceries?</h2>
          <p>Join our community of health-conscious shoppers today</p>
          <button className="btn primary large" onClick={() => navigate('/register')}>
            Create Your Account
          </button>
        </div>
      </section>

      {/* Admin Dashboard */}
      <div className="admin-dashboard">
        <button className="admin-button" onClick={() => navigate('/admin_dashboard')}>
          Admin Dashboard
        </button>
      </div>
    </div>
  );
};

export default Home;
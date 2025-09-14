// components/LandingPage.js (updated)
import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Shorten Your URLs with <span className="brand">Sho.<span>rt</span></span></h1>
          <p>Create shortened URLs that are easy to share and track. Perfect for social media, marketing campaigns, and more.</p>
          <div className="cta-buttons">
            <Link to="/signup" className="cta-btn primary">Get Started</Link>
            <Link to="/login" className="cta-btn secondary">Login</Link>
            <Link to="/guest" className="cta-btn tertiary">Try as Guest</Link>
          </div>
        </div>
        <div className="hero-image">
        </div>
      </div>
      
      <div className="features-section">
        <h2>Why Choose Sho.rt?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast & Simple</h3>
            <p>Shorten your URLs in seconds with our easy-to-use platform.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Detailed Analytics</h3>
            <p>Track clicks, geographic data, and referral sources for your shortened URLs.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Reliable</h3>
            <p>Our service ensures your links are safe and always accessible.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Try Before Signing Up</h3>
            <p>Test our service with up to 5 shortened URLs as a guest user.</p>
          </div>
        </div>
      </div>
      
      <div className="pricing-section">
        <h2>Flexible Options</h2>
        <div className="pricing-cards">
          <div className="pricing-card">
            <h3>Guest Access</h3>
            <div className="price">Free</div>
            <ul>
              <li>Create up to 5 shortened URLs</li>
              <li>Basic functionality</li>
              <li>No analytics tracking</li>
              <li>URLs stored in browser only</li>
            </ul>
            <Link to="/guest" className="cta-btn tertiary">Try as Guest</Link>
          </div>
          <div className="pricing-card featured">
            <h3>Registered User</h3>
            <div className="price">Free</div>
            <ul>
              <li>Unlimited shortened URLs</li>
              <li>Detailed analytics & tracking</li>
              <li>Full history access</li>
              <li>Advanced features</li>
            </ul>
            <Link to="/signup" className="cta-btn primary">Sign Up Now</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
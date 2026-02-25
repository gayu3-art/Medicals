import React from 'react';
import './Home.css';
import banner from '../assets/images/banner.png';

const Home = () => {
  return (
    <div className="home-page">
      
      {/* Hero Section */}
      <div
        className="hero-container"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="hero-overlay"></div>
        <div className="content-wrapper">
          <h1 className="hero-title">
            Your Health, <br />Our Priority
          </h1>
          <p className="hero-subtitle">
            Providing trusted healthcare solutions in Anjarakandy for over a decade.
            Quality medicines, essential care products, and expert guidance.
          </p>
          <div className="hero-cta">
            <a href="/medicines" className="cta-primary">Browse Medicines</a>
            <a href="/contact" className="cta-secondary">Contact Us</a>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">
            Dedicated to providing the best healthcare experience with trust and care.
          </p>
        </div>

        <div className="section-container">
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Home Delivery</h3>
            <p>Get medicines delivered safely to your doorstep.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">👨‍⚕️</div>
            <h3>Expert Guidance</h3>
            <p>Professional advice from experienced pharmacists.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>100% Genuine</h3>
            <p>Authentic medicines sourced from trusted manufacturers.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="section-header">
          <h2 className="section-title">About Us</h2>
        </div>

        <div className="about-content">
          <p>
            We are a trusted pharmacy serving the Anjarakandy community for more than
            10 years. Our mission is to provide high-quality medicines, healthcare
            products, and reliable medical guidance. We focus on customer care,
            safety, and affordability to ensure better health for everyone.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="section-header">
          <h2 className="section-title">Contact Information</h2>
        </div>

        <div className="contact-container">
          <div className="contact-item">
            <span>📍</span>
            <p>Anjarakandy, Kannur, Kerala</p>
          </div>

          <div className="contact-item">
            <span>📞</span>
            <p>9895418993</p>
          </div>

          <div className="contact-item">
            <span>✉️</span>
            <p>sangeethamedicals@gmail.com</p>
          </div>

          <div className="contact-item">
            <span>⏰</span>
            <p>Open 9:00 AM - 9:30 PM</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;

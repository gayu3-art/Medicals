import React, { useState } from 'react';
import './Contact.css';
import '../components/Banner.css';

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <div className="contact-page">
            {/* Hero Banner */}
            <div className="page-banner contact-banner">
                <div className="banner-overlay"></div>
                <div className="deco-circle c1"></div>
                <div className="deco-circle c2"></div>
                <div className="deco-circle c3"></div>
                <div className="banner-content">
                    <span className="banner-tag">📞 Reach Out</span>
                    <h1>We're Here<br />To Help You</h1>
                    <p>Expert health advice is just a message or a call away.</p>
                </div>
            </div>

            <header className="contact-header">
                <h1>Get In Touch</h1>
                <p>Fill in the form below or visit us at Anjarakandy.</p>
            </header>

            <div className="contact-content">
                <div className="contact-info-cards">
                    <div className="info-card">
                        <span className="info-icon">📍</span>
                        <h3>Our Location</h3>
                        <p>Main Road, Anjarakandy<br />Kannur, Kerala 670612</p>
                    </div>
                    <div className="info-card">
                        <span className="info-icon">📞</span>
                        <h3>Call Us</h3>
                        <p>9895418993<br />9349584560</p>
                    </div>
                    <div className="info-card">
                        <span className="info-icon">✉️</span>
                        <h3>Email Us</h3>
                        <p>info@sangeethamedicals.com<br />support@sangeetha.com</p>
                    </div>
                </div>

                <div className="contact-form-container">
                    {submitted ? (
                        <div className="success-message">
                            <span className="check-icon">✓</span>
                            <h2>Message Sent!</h2>
                            <p>We'll get back to you as soon as possible.</p>
                        </div>
                    ) : (
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <h2>Send us a Message</h2>
                            <div className="form-group">
                                <input type="text" placeholder="Your Name" required />
                            </div>
                            <div className="form-group">
                                <input type="email" placeholder="Email Address" required />
                            </div>
                            <div className="form-group">
                                <textarea placeholder="How can we help you?" rows="5" required></textarea>
                            </div>
                            <button type="submit" className="submit-btn">Send Message</button>
                        </form>
                    )}
                </div>
            </div>

            <div className="map-placeholder">
                <p>📍 Our Physical Presence in Anjarakandy</p>
            </div>
        </div>
    );
};

export default Contact;

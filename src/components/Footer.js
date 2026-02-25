import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">

                    {/* Brand */}
                    <div className="footer-brand">
                        <h2>Sangeetha Medicals</h2>
                        <p>Your trusted neighborhood pharmacy in Anjarakandy, Kerala. Serving your health needs with care and commitment since 2012.</p>
                        <div className="footer-hours">
                            <span>⏰</span>
                            <span>Open Daily: 9:00 AM – 9:30 PM</span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <Link to="/">Home</Link>
                        <Link to="/medicines">Medicines</Link>
                        <Link to="/about">About Us</Link>
                        <Link to="/contact">Contact</Link>
                        <Link to="/cart">Cart</Link>
                    </div>

                    {/* Categories */}
                    <div className="footer-links">
                        <h4>Categories</h4>
                        <span>Pain Relief</span>
                        <span>Antibiotics</span>
                        <span>Supplements</span>
                        <span>Skincare</span>
                        <span>Gastric Care</span>
                    </div>

                    {/* Contact */}
                    <div className="footer-contact">
                        <h4>Contact Us</h4>
                        <p>📍 Main Road, Anjarakandy, Kannur, Kerala 670612</p>
                        <p>📞 9895418993</p>
                        <p>✉️ sangeethamedicals@gmail.com</p>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>© 2026 Sangeetha Medicals. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

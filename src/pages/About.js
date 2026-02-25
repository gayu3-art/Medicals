import React from 'react';
import './About.css';
import '../components/Banner.css';

const About = () => {
    return (
        <div className="about-page">
            {/* Hero Banner */}
            <div className="page-banner about-banner">
                <div className="banner-overlay"></div>
                <div className="deco-circle c1"></div>
                <div className="deco-circle c2"></div>
                <div className="deco-circle c3"></div>
                <div className="banner-content">
                    <span className="banner-tag">🏥 Who We Are</span>
                    <h1>Serving Health<br />Since 2012</h1>
                    <p>A trusted pharmacy, deeply rooted in the heart of Anjarakandy.</p>
                </div>
            </div>

            <header className="about-header">
                <h1>Serving Health Since 2012</h1>
                <p>Your local pharmacy dedicated to care, trust, and community well-being.</p>
            </header>

            <section className="about-vision">
                <div className="vision-container">
                    <div className="vision-text">
                        <h2>Our Mission</h2>
                        <p>
                            At Sangeetha Medicals, we believe healthcare should be accessible,
                            affordable, and personal. For over a decade, we have been more than
                            just a pharmacy; we are your neighbors and healthcare partners.
                        </p>
                        <div className="stats-grid">
                            <div className="stat-item">
                                <h3>10+</h3>
                                <p>Years Experience</p>
                            </div>
                            <div className="stat-item">
                                <h3>5k+</h3>
                                <p>Happy Customers</p>
                            </div>
                            <div className="stat-item">
                                <h3>100%</h3>
                                <p>Genuine Meds</p>
                            </div>
                        </div>
                    </div>
                    <div className="vision-image">
                        <span className="big-icon">🏥</span>
                    </div>
                </div>
            </section>

            <section className="about-values">
                <div className="values-header">
                    <h2>Our Core Values</h2>
                </div>
                <div className="values-grid">
                    <div className="value-card">
                        <h3>Quality First</h3>
                        <p>We never compromise on the quality of medicines we provide to our customers.</p>
                    </div>
                    <div className="value-card">
                        <h3>Community Care</h3>
                        <p>We are deeply rooted in Anjarakandy and committed to its health and growth.</p>
                    </div>
                    <div className="value-card">
                        <h3>Expert Advice</h3>
                        <p>Our pharmacists provide more than just pills; they provide peace of mind.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;

import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount } = useCart();
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-header">

          {/* Logo */}
          <Link to="/" className="logo-link">
            <div className="logo-text">
              <span className="logo-name">Sangeetha Medicals</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="desktop-menu">
            <Link to="/" className={`nav-link ${isActive('/') ? 'active-link' : ''}`}>Home</Link>
            <Link to="/medicines" className={`nav-link ${isActive('/medicines') ? 'active-link' : ''}`}>Medicines</Link>
            <Link to="/about" className={`nav-link ${isActive('/about') ? 'active-link' : ''}`}>About</Link>
            <Link to="/contact" className={`nav-link ${isActive('/contact') ? 'active-link' : ''}`}>Contact</Link>
            <Link to="/cart" className="cart-button">
              🛒 Cart
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            <svg className="hamburger-icon" viewBox="0 0 24 24" fill="none">
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <>
                  <path d="M4 6h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </>
              )}
            </svg>
            {cartCount > 0 && <span className="mobile-cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-nav-link" onClick={toggleMenu}>Home</Link>
          <Link to="/medicines" className="mobile-nav-link" onClick={toggleMenu}>Medicines</Link>
          <Link to="/about" className="mobile-nav-link" onClick={toggleMenu}>About</Link>
          <Link to="/contact" className="mobile-nav-link" onClick={toggleMenu}>Contact</Link>
          <Link to="/cart" className="mobile-cart-link" onClick={toggleMenu}>
            🛒 Cart {cartCount > 0 && `(${cartCount})`}
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

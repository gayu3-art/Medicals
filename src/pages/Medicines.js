import React, { useState } from 'react';
import { medicines } from '../assets/data';
import { useCart } from '../context/CartContext';
import './Medicines.css';
import '../components/Banner.css';

const Medicines = () => {
    const [filter, setFilter] = useState('All');
    const { addToCart } = useCart();

    const categories = ['All', ...new Set(medicines.map(m => m.category))];

    const filteredMedicines = filter === 'All'
        ? medicines
        : medicines.filter(m => m.category === filter);

    return (
        <div className="medicines-page">
            {/* Hero Banner */}
            <div className="page-banner medicines-banner">
                <div className="banner-overlay"></div>
                <div className="deco-circle c1"></div>
                <div className="deco-circle c2"></div>
                <div className="deco-circle c3"></div>
                <div className="banner-content">
                    <span className="banner-tag">💊 Our Products</span>
                    <h1>Health<br />Essentials</h1>
                    <p>Quality medicines and healthcare products you can trust.</p>
                </div>
            </div>

            <header className="medicines-header">
                <h1>Health Essentials</h1>
                <p>Browse our wide range of quality medicines and healthcare products.</p>
            </header>

            <div className="filter-container">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`filter-btn ${filter === cat ? 'active' : ''}`}
                        onClick={() => setFilter(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="medicines-grid">
                {filteredMedicines.map(med => (
                    <div key={med.id} className="medicine-card">
                        <div className="medicine-icon">{med.image}</div>
                        <div className="medicine-info">
                            <span className="medicine-category">{med.category}</span>
                            <h3>{med.name}</h3>
                            <p>{med.description}</p>
                            <div className="medicine-footer">
                                <span className="medicine-price">₹{med.price}</span>
                                <button
                                    className="add-to-cart-btn"
                                    onClick={() => addToCart(med)}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Medicines;

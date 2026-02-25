import React from 'react';
import { useCart } from '../context/CartContext';
import './Cart.css';
import '../components/Banner.css';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

    const handleOrder = () => {
        alert('Thank you for your order! We will contact you shortly for delivery.');
        clearCart();
    };

    if (cart.length === 0) {
        return (
            <div className="cart-empty">
                <div className="empty-content">
                    <span className="empty-icon">🛒</span>
                    <h2>Your cart is empty</h2>
                    <p>Add some medicines to your cart to get started.</p>
                    <a href="/medicines" className="browse-btn">Browse Medicines</a>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            {/* Hero Banner */}
            <div className="page-banner cart-banner">
                <div className="banner-overlay"></div>
                <div className="deco-circle c1"></div>
                <div className="deco-circle c2"></div>
                <div className="deco-circle c3"></div>
                <div className="banner-content">
                    <span className="banner-tag">🛒 Your Selection</span>
                    <h1>Shopping<br />Cart</h1>
                    <p>Review your medicines and place your order below.</p>
                </div>
            </div>

            <div className="cart-container">
                <header className="cart-header">
                    <h1>Your Shopping Cart</h1>
                    <p>Review your items and proceed to order.</p>
                </header>

                <div className="cart-content">
                    <div className="cart-items">
                        {cart.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="item-icon">{item.image}</div>
                                <div className="item-details">
                                    <h3>{item.name}</h3>
                                    <p className="item-category">{item.category}</p>
                                </div>
                                <div className="item-quantity">
                                    <button onClick={() => updateQuantity(item.id, -1)}>−</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                                </div>
                                <div className="item-price">
                                    ₹{item.price * item.quantity}
                                </div>
                                <button
                                    className="remove-btn"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Order Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>₹{cartTotal}</span>
                        </div>
                        <div className="summary-row">
                            <span>Delivery</span>
                            <span className="free">FREE</span>
                        </div>
                        <div className="summary-total">
                            <span>Total Amount</span>
                            <span>₹{cartTotal}</span>
                        </div>
                        <button className="checkout-btn" onClick={handleOrder}>
                            Proceed to Order
                        </button>
                        <p className="summary-note">Payment will be collected at the time of delivery.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;

import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import OrderForm from './OrderForm';

const Cart = () => {
    const { cart, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCart();
    const [showOrderForm, setShowOrderForm] = useState(false);

    if (cart.items.length === 0) {
        return (
            <div className="cart empty-cart">
                <h3>Your Cart</h3>
                <p>Your cart is empty</p>
            </div>
        );
    }

    return (
        <div className="cart">
            <h3>Your Cart ({getTotalItems()} items)</h3>
            
            <div className="cart-items">
                {cart.items.map(item => {
                    // Convert price to number
                    const price = parseFloat(item.price) || 0;
                    const quantity = parseInt(item.quantity) || 0;
                    
                    return (
                        <div key={item.id} className="cart-item">
                            <div className="cart-item-info">
                                <h4>{item.name}</h4>
                                <p>${price.toFixed(2)} each</p>
                            </div>
                            <div className="cart-item-controls">
                                <button 
                                    onClick={() => updateQuantity(item.id, quantity - 1)}
                                    className="quantity-btn"
                                >
                                    -
                                </button>
                                <span className="quantity">{quantity}</span>
                                <button 
                                    onClick={() => updateQuantity(item.id, quantity + 1)}
                                    className="quantity-btn"
                                >
                                    +
                                </button>
                                <button 
                                    onClick={() => removeItem(item)}
                                    className="remove-btn"
                                >
                                    Remove
                                </button>
                            </div>
                            <div className="cart-item-total">
                                ${(price * quantity).toFixed(2)}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="cart-total">
                <h3>Total: ${getTotalPrice().toFixed(2)}</h3>
                <button 
                    onClick={() => setShowOrderForm(true)}
                    className="checkout-btn"
                >
                    Proceed to Checkout
                </button>
            </div>

            {showOrderForm && (
                <OrderForm onClose={() => setShowOrderForm(false)} />
            )}
        </div>
    );
};

export default Cart;
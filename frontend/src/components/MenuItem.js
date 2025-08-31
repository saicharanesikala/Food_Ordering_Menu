import React from 'react';
import { useCart } from '../context/CartContext';

const MenuItem = ({ item }) => {
    const { addItem } = useCart();

    const handleAddToCart = () => {
        addItem(item);
    };

    // Convert price to number and handle potential null/undefined values
    const price = parseFloat(item.price) || 0;

    return (
        <div className="menu-item">
            <img src={item.image_url} alt={item.name} />
            <div className="menu-item-content">
                <h3>{item.name}</h3>
                <p className="description">{item.description}</p>
                <p className="category">{item.category}</p>
                <div className="menu-item-footer">
                    <span className="price">${price.toFixed(2)}</span>
                    <button onClick={handleAddToCart} className="add-to-cart-btn">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MenuItem;
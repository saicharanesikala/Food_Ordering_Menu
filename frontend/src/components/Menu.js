import React, { useState, useEffect } from 'react';
import { menuAPI } from '../services/api';
import MenuItem from './MenuItem';

const Menu = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = ['all', 'Pizza', 'Burgers', 'Salads', 'Pasta', 'Beverages'];

    useEffect(() => {
        fetchMenuItems();
    }, []);

    const fetchMenuItems = async () => {
        try {
            const response = await menuAPI.getAllItems();
            setMenuItems(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load menu items');
            setLoading(false);
        }
    };

    const filteredItems = selectedCategory === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === selectedCategory);

    if (loading) return <div className="loading">Loading menu...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="menu">
            <h2>Our Menu</h2>
            
            <div className="category-filter">
                {categories.map(category => (
                    <button
                        key={category}
                        className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                ))}
            </div>

            <div className="menu-grid">
                {filteredItems.map(item => (
                    <MenuItem key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
};

export default Menu;
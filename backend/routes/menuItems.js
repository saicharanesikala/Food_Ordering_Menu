const express = require('express');
const db = require('../config/database');
const router = express.Router();

// Get all menu items
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM menu_items WHERE available = TRUE ORDER BY category, name'
        );
        res.json(rows);
    } catch (error) {
        console.error('Error fetching menu items:', error);
        res.status(500).json({ error: 'Failed to fetch menu items' });
    }
});

// Get menu items by category
router.get('/category/:category', async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM menu_items WHERE category = ? AND available = TRUE',
            [req.params.category]
        );
        res.json(rows);
    } catch (error) {
        console.error('Error fetching menu items by category:', error);
        res.status(500).json({ error: 'Failed to fetch menu items' });
    }
});

// Get single menu item
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM menu_items WHERE id = ?',
            [req.params.id]
        );
        
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Menu item not found' });
        }
        
        res.json(rows[0]);
    } catch (error) {
        console.error('Error fetching menu item:', error);
        res.status(500).json({ error: 'Failed to fetch menu item' });
    }
});

module.exports = router;

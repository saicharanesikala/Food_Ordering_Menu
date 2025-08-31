const express = require('express');
const db = require('../config/database');
const router = express.Router();

// Create new order (existing code stays the same)
router.post('/', async (req, res) => {
    const connection = await db.getConnection();
    
    try {
        await connection.beginTransaction();
        
        const { customerName, customerPhone, customerEmail, items, totalAmount } = req.body;
        
        // Insert order
        const [orderResult] = await connection.execute(
            'INSERT INTO orders (customer_name, customer_phone, customer_email, total_amount) VALUES (?, ?, ?, ?)',
            [customerName, customerPhone, customerEmail, totalAmount]
        );
        
        const orderId = orderResult.insertId;
        
        // Insert order items
        for (const item of items) {
            await connection.execute(
                'INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, item.id, item.quantity, item.price]
            );
        }
        
        await connection.commit();
        
        res.status(201).json({ 
            message: 'Order created successfully', 
            orderId: orderId 
        });
        
    } catch (error) {
        await connection.rollback();
        console.error('Error creating order:', error);
        res.status(500).json({ error: 'Failed to create order' });
    } finally {
        connection.release();
    }
});

// Get order by ID (existing code stays the same)
router.get('/:id', async (req, res) => {
    try {
        const [orderRows] = await db.execute(
            `SELECT o.*, 
             GROUP_CONCAT(
                CONCAT(mi.name, ':', oi.quantity, ':', oi.price) SEPARATOR '|'
             ) as items
             FROM orders o
             LEFT JOIN order_items oi ON o.id = oi.order_id
             LEFT JOIN menu_items mi ON oi.menu_item_id = mi.id
             WHERE o.id = ?
             GROUP BY o.id`,
            [req.params.id]
        );
        
        if (orderRows.length === 0) {
            return res.status(404).json({ error: 'Order not found' });
        }
        
        const order = orderRows[0];
        
        // Parse items
        if (order.items) {
            order.items = order.items.split('|').map(item => {
                const [name, quantity, price] = item.split(':');
                return { name, quantity: parseInt(quantity), price: parseFloat(price) };
            });
        } else {
            order.items = [];
        }
        
        res.json(order);
    } catch (error) {
        console.error('Error fetching order:', error);
        res.status(500).json({ error: 'Failed to fetch order' });
    }
});

// NEW: Get all orders (Order History)
router.get('/', async (req, res) => {
    try {
        const [orders] = await db.execute(`
            SELECT 
                o.id,
                o.customer_name,
                o.customer_phone,
                o.customer_email,
                o.total_amount,
                o.status,
                o.created_at,
                COUNT(oi.id) as item_count
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            GROUP BY o.id
            ORDER BY o.created_at DESC
        `);
        
        res.json(orders);
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ error: 'Failed to fetch orders' });
    }
});

// NEW: Get orders by phone number
router.get('/customer/:phone', async (req, res) => {
    try {
        const [orders] = await db.execute(`
            SELECT 
                o.id,
                o.customer_name,
                o.customer_phone,
                o.customer_email,
                o.total_amount,
                o.status,
                o.created_at,
                GROUP_CONCAT(
                    CONCAT(mi.name, ':', oi.quantity, ':', oi.price) SEPARATOR '|'
                ) as items
            FROM orders o
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN menu_items mi ON oi.menu_item_id = mi.id
            WHERE o.customer_phone = ?
            GROUP BY o.id
            ORDER BY o.created_at DESC
        `, [req.params.phone]);
        
        // Parse items for each order
        const ordersWithItems = orders.map(order => {
            if (order.items) {
                order.items = order.items.split('|').map(item => {
                    const [name, quantity, price] = item.split(':');
                    return { name, quantity: parseInt(quantity), price: parseFloat(price) };
                });
            } else {
                order.items = [];
            }
            return order;
        });
        
        res.json(ordersWithItems);
    } catch (error) {
        console.error('Error fetching customer orders:', error);
        res.status(500).json({ error: 'Failed to fetch customer orders' });
    }
});

module.exports = router;
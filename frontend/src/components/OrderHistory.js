import React, { useState, useEffect } from 'react';
import { orderAPI } from '../services/api';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchPhone, setSearchPhone] = useState('');
    const [viewMode, setViewMode] = useState('all'); // 'all' or 'customer'

    useEffect(() => {
        if (viewMode === 'all') {
            fetchAllOrders();
        }
    }, [viewMode]);

    const fetchAllOrders = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await orderAPI.getAllOrders();
            setOrders(response.data);
        } catch (err) {
            setError('Failed to fetch orders');
            console.error('Error fetching orders:', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchCustomerOrders = async () => {
        if (!searchPhone.trim()) {
            setError('Please enter a phone number');
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const response = await orderAPI.getOrdersByPhone(searchPhone);
            setOrders(response.data);
            if (response.data.length === 0) {
                setError('No orders found for this phone number');
            }
        } catch (err) {
            setError('Failed to fetch customer orders');
            console.error('Error fetching customer orders:', err);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString();
    };

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'pending': return 'status-pending';
            case 'confirmed': return 'status-confirmed';
            case 'preparing': return 'status-preparing';
            case 'ready': return 'status-ready';
            case 'delivered': return 'status-delivered';
            default: return 'status-pending';
        }
    };

    return (
        <div className="order-history">
            <div className="order-history-header">
                <h2>Order History</h2>
                
                <div className="view-mode-tabs">
                    <button 
                        className={`tab-btn ${viewMode === 'all' ? 'active' : ''}`}
                        onClick={() => setViewMode('all')}
                    >
                        All Orders
                    </button>
                    <button 
                        className={`tab-btn ${viewMode === 'customer' ? 'active' : ''}`}
                        onClick={() => setViewMode('customer')}
                    >
                        Search by Phone
                    </button>
                </div>

                {viewMode === 'customer' && (
                    <div className="customer-search">
                        <input
                            type="tel"
                            placeholder="Enter phone number"
                            value={searchPhone}
                            onChange={(e) => setSearchPhone(e.target.value)}
                            className="phone-search-input"
                        />
                        <button onClick={fetchCustomerOrders} className="search-btn">
                            Search Orders
                        </button>
                    </div>
                )}
            </div>

            {loading && <div className="loading">Loading orders...</div>}
            {error && <div className="error">{error}</div>}

            <div className="orders-list">
                {orders.map((order) => (
                    <div key={order.id} className="order-card">
                        <div className="order-header">
                            <div className="order-info">
                                <h3>Order #{order.id}</h3>
                                <p className="customer-name">{order.customer_name}</p>
                                <p className="order-phone">{order.customer_phone}</p>
                                <p className="order-date">{formatDate(order.created_at)}</p>
                            </div>
                            <div className="order-summary">
                                <span className={`status-badge ${getStatusBadgeClass(order.status)}`}>
                                    {order.status.toUpperCase()}
                                </span>
                                <div className="order-total">${parseFloat(order.total_amount).toFixed(2)}</div>
                            </div>
                        </div>

                        {order.items && (
                            <div className="order-items">
                                <h4>Items Ordered:</h4>
                                <ul>
                                    {order.items.map((item, index) => (
                                        <li key={index} className="order-item">
                                            <span className="item-name">{item.name}</span>
                                            <span className="item-quantity">x{item.quantity}</span>
                                            <span className="item-price">${parseFloat(item.price).toFixed(2)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {orders.length === 0 && !loading && !error && (
                <div className="no-orders">
                    <p>No orders found</p>
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const menuAPI = {
    getAllItems: () => api.get('/menu-items'),
    getItemsByCategory: (category) => api.get(`/menu-items/category/${category}`),
    getItem: (id) => api.get(`/menu-items/${id}`),
};

export const orderAPI = {
    createOrder: (orderData) => api.post('/orders', orderData),
    getOrder: (id) => api.get(`/orders/${id}`),
    getAllOrders: () => api.get('/orders'),
    getOrdersByPhone: (phone) => api.get(`/orders/customer/${phone}`),
};

export default api;
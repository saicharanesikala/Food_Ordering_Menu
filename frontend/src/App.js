import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Menu from './components/Menu';
import Cart from './components/Cart';
import OrderHistory from './components/OrderHistory';
import './App.css';

function App() {
    const [activeTab, setActiveTab] = useState('menu');

    return (
        <CartProvider>
            <div className="App">
                <header className="app-header">
                    <h1>🍕 Restaurant Menu</h1>
                    <nav className="app-nav">
                        <button 
                            className={`nav-btn ${activeTab === 'menu' ? 'active' : ''}`}
                            onClick={() => setActiveTab('menu')}
                        >
                            Menu
                        </button>
                        <button 
                            className={`nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
                            onClick={() => setActiveTab('orders')}
                        >
                            Order History
                        </button>
                    </nav>
                </header>
                
                {activeTab === 'menu' && (
                    <div className="app-content">
                        <main className="menu-section">
                            <Menu />
                        </main>
                        
                        <aside className="cart-section">
                            <Cart />
                        </aside>
                    </div>
                )}
                
                {activeTab === 'orders' && (
                    <div className="app-content-full">
                        <OrderHistory />
                    </div>
                )}
            </div>
        </CartProvider>
    );
}

export default App;
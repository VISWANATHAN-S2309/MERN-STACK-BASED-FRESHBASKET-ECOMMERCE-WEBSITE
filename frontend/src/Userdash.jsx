// src/components/Userdash.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Userdash.css';

const Userdash = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('Please login to view your orders');
          setLoading(false);
          return;
        }

        // FIX: Added backend URL prefix
         const response = await fetch('http://localhost:5000/api/user/orders', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch orders');
        }
        
        const data = await response.json();
        setOrders(data);
      } catch (err) {
        setError(err.message || 'An error occurred while loading orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);


  const getStatusInfo = (status) => {
    switch(status) {
      case 'pending':
        return { text: 'Processing', class: 'pending', icon: '🔄' };
      case 'shipped':
        return { text: 'Shipped', class: 'shipped', icon: '🚚' };
      case 'delivered':
        return { text: 'Delivered', class: 'delivered', icon: '✅' };
      case 'cancelled':
        return { text: 'Cancelled', class: 'cancelled', icon: '❌' };
      default:
        return { text: 'Processing', class: 'pending', icon: '🔄' };
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="user-dashboard-container">
      <div className="dashboard-header">
        <h1>Your Order Dashboard</h1>
        <p>View and track your recent purchases</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading your orders...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="empty-orders">
          <div className="empty-icon">📦</div>
          <h2>No Orders Yet</h2>
          <p>You haven't placed any orders. Start shopping to see your order history here.</p>
          <Link to="/shop" className="btn btn-primary">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="orders-container">
          <div className="orders-header">
            <h2>Your Order History</h2>
            <div className="sort-options">
              <span>Sort by:</span>
              <select>
                <option>Most Recent</option>
                <option>Oldest First</option>
                <option>Price: High to Low</option>
                <option>Price: Low to High</option>
              </select>
            </div>
          </div>

          <div className="orders-list">
            {orders.map(order => {
              const statusInfo = getStatusInfo(order.status);
              
              return (
                <div key={order._id} className="order-card">
                  <div className="order-header">
                    <div className="order-meta">
                      <div className="order-id">Order #{order.orderId || order._id.substring(18, 24).toUpperCase()}</div>
                      <div className="order-date">Placed on {formatDate(order.order_date)}</div>
                    </div>
                    <div className={`order-status ${statusInfo.class}`}>
                      <span className="status-icon">{statusInfo.icon}</span>
                      <span className="status-text">{statusInfo.text}</span>
                    </div>
                  </div>
                  
                  <div className="order-details">
                    <div className="order-items">
                      <h3>Items:</h3>
                      <div className="items-list">
                        {order.items.map((item, index) => (
                          <div key={index} className="order-item">
                            {item.image && (
                              <img 
                                src={item.image} 
                                alt={item.name} 
                                className="item-image" 
                              />
                            )}
                            <div className="item-info">
                              <div className="item-name">{item.name}</div>
                              <div className="item-quantity-price">
                                <span>{item.quantity} × ${item.price.toFixed(2)}</span>
                                <span>${(item.quantity * item.price).toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="order-summary">
                      <div className="summary-row">
                        <span>Subtotal:</span>
                        <span>${order.total_price.toFixed(2)}</span>
                      </div>
                      <div className="summary-row">
                        <span>Delivery:</span>
                        <span>Free</span>
                      </div>
                      <div className="summary-row total">
                        <span>Total:</span>
                        <span>${order.total_price.toFixed(2)}</span>
                      </div>
                      
                      {order.trackingNumber && (
                        <div className="tracking-info">
                          <h3>Tracking Information</h3>
                          <p>Tracking Number: {order.trackingNumber}</p>
                          {order.status === 'shipped' && order.estimatedDelivery && (
                            <p>Estimated Delivery: {formatDate(order.estimatedDelivery)}</p>
                          )}
                          {order.status === 'delivered' && order.deliveryDate && (
                            <p>Delivered on: {formatDate(order.deliveryDate)}</p>
                          )}
                        </div>
                      )}
                      
                      <div className="order-actions">
                        <button className="btn btn-outline">
                          View Details
                        </button>
                        <button className="btn btn-primary">
                          Track Order
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Userdash;
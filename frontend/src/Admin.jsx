// src/components/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import './Admin.css';

const Admin = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState({});
  const [trackingInfo, setTrackingInfo] = useState({});
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('Please login to access admin dashboard');
          setLoading(false);
          return;
        }

        const response = await fetch('http://localhost:5000/api/admin/orders', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch orders');
        }
        
        const data = await response.json();
        setOrders(data);
        
        // Initialize status dropdowns and tracking info
        const statusState = {};
        const trackingState = {};
        data.forEach(order => {
          statusState[order._id] = order.status;
          trackingState[order._id] = {
            trackingNumber: order.trackingNumber || '',
            estimatedDelivery: order.estimatedDelivery ? 
              new Date(order.estimatedDelivery).toISOString().split('T')[0] : '',
            deliveryDate: order.deliveryDate ? 
              new Date(order.deliveryDate).toISOString().split('T')[0] : ''
          };
        });
        setSelectedStatus(statusState);
        setTrackingInfo(trackingState);
      } catch (err) {
        setError(err.message || 'An error occurred while loading orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleStatusChange = (orderId, value) => {
    setSelectedStatus(prev => ({
      ...prev,
      [orderId]: value
    }));
  };

  const handleTrackingChange = (orderId, field, value) => {
    setTrackingInfo(prev => ({
      ...prev,
      [orderId]: {
        ...prev[orderId],
        [field]: value
      }
    }));
  };

  const updateOrderStatus = async (orderId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please login to update orders');
        return;
      }

      const status = selectedStatus[orderId];
      const trackingData = trackingInfo[orderId];
      
      const updateData = { 
        status,
        trackingNumber: trackingData.trackingNumber,
        estimatedDelivery: trackingData.estimatedDelivery || undefined,
        deliveryDate: trackingData.deliveryDate || undefined
      };

      const response = await fetch(`http://localhost:5000/api/admin/orders/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updateData)
      });

      if (!response.ok) {
        throw new Error('Failed to update order status');
      }

      // Update local state
      setOrders(prev => prev.map(order => 
        order._id === orderId ? { 
          ...order, 
          status,
          trackingNumber: trackingData.trackingNumber,
          estimatedDelivery: trackingData.estimatedDelivery,
          deliveryDate: trackingData.deliveryDate
        } : order
      ));
      
      alert('Order status updated successfully!');
    } catch (err) {
      setError(err.message || 'An error occurred while updating order');
    }
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'pending': return 'status-pending';
      case 'shipped': return 'status-shipped';
      case 'delivered': return 'status-delivered';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return '⏳';
      case 'shipped': return '🚚';
      case 'delivered': return '✅';
      case 'cancelled': return '❌';
      default: return '';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'pending': return 'Processing';
      case 'shipped': return 'Shipped';
      case 'delivered': return 'Delivered';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchesSearch = 
      order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.user && order.user.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (order.user && order.user.email.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const statusCounts = {
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Admin Dashboard</h1>
          <p>Manage all customer orders</p>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-value">{orders.length}</div>
            <div className="stat-label">Total Orders</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{statusCounts.pending}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{statusCounts.shipped}</div>
            <div className="stat-label">Shipped</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{statusCounts.delivered}</div>
            <div className="stat-label">Delivered</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{statusCounts.cancelled}</div>
            <div className="stat-label">Cancelled</div>
          </div>
        </div>

        <div className="filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search orders by ID, name, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <i className="fas fa-search"></i>
          </div>
          
          <div className="status-filters">
            <button 
              className={filterStatus === 'all' ? 'active' : ''}
              onClick={() => setFilterStatus('all')}
            >
              All ({statusCounts.all})
            </button>
            <button 
              className={filterStatus === 'pending' ? 'active' : ''}
              onClick={() => setFilterStatus('pending')}
            >
              Pending ({statusCounts.pending})
            </button>
            <button 
              className={filterStatus === 'shipped' ? 'active' : ''}
              onClick={() => setFilterStatus('shipped')}
            >
              Shipped ({statusCounts.shipped})
            </button>
            <button 
              className={filterStatus === 'delivered' ? 'active' : ''}
              onClick={() => setFilterStatus('delivered')}
            >
              Delivered ({statusCounts.delivered})
            </button>
            <button 
              className={filterStatus === 'cancelled' ? 'active' : ''}
              onClick={() => setFilterStatus('cancelled')}
            >
              Cancelled ({statusCounts.cancelled})
            </button>
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading orders...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="empty-orders">
            <div className="empty-icon">📦</div>
            <h2>No Orders Found</h2>
            <p>Try adjusting your filters or search terms</p>
          </div>
        ) : (
          <div className="orders-table-container">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Tracking Info</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map(order => (
                  <tr key={order._id}>
                    <td className="order-id">#{order.orderId}</td>
                    <td className="customer-info">
                      {order.user ? (
                        <div>
                          <div className="customer-name">{order.user.name}</div>
                          <div className="customer-email">{order.user.email}</div>
                          <div className="customer-address">{order.delivery_address}</div>
                        </div>
                      ) : (
                        <div>User not available</div>
                      )}
                    </td>
                    <td className="order-date">{formatDate(order.order_date)}</td>
                    <td className="order-items">
                      <div className="items-list">
                        {order.items.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="item-preview">
                            <div className="item-name">{item.name}</div>
                            <div className="item-quantity">x{item.quantity}</div>
                          </div>
                        ))}
                        {order.items.length > 3 && (
                          <div className="more-items">+{order.items.length - 3} more</div>
                        )}
                      </div>
                    </td>
                    <td className="order-total">${order.total_price.toFixed(2)}</td>
                    <td className={`order-status ${getStatusClass(order.status)}`}>
                      <span className="status-icon">{getStatusIcon(order.status)}</span>
                      <span className="status-text">{getStatusText(order.status)}</span>
                    </td>
                    <td className="tracking-info">
                      <div className="tracking-input">
                        <label>Tracking #</label>
                        <input
                          type="text"
                          value={trackingInfo[order._id]?.trackingNumber || ''}
                          onChange={(e) => handleTrackingChange(order._id, 'trackingNumber', e.target.value)}
                          placeholder="Enter tracking number"
                        />
                      </div>
                      <div className="tracking-input">
                        <label>Est. Delivery</label>
                        <input
                          type="date"
                          value={trackingInfo[order._id]?.estimatedDelivery || ''}
                          onChange={(e) => handleTrackingChange(order._id, 'estimatedDelivery', e.target.value)}
                        />
                      </div>
                    </td>
                    <td className="order-actions">
                      <select
                        value={selectedStatus[order._id] || order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className="status-select"
                      >
                        <option value="pending">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <button
                        className="update-btn"
                        onClick={() => updateOrderStatus(order._id)}
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
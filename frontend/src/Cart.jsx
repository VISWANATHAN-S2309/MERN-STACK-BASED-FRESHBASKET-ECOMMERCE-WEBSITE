// src/components/Cart.js
import React, { useState, useEffect } from 'react';
import { Link,useNavigate} from 'react-router-dom';
import './Cart.css';

const Cart = () => {
    const navigate = useNavigate(); // Navigation hook
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [deliveryAddress, setDeliveryAddress] = useState('default');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  useEffect(() => {
    const handleCartUpdate = () => {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    };

    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleQuantityChange = (id, increment) => {
    setCartItems(cartItems.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + increment;
        if (newQuantity >= 1) {
          return { ...item, quantity: newQuantity };
        }
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  setError(null);
  
  const token = localStorage.getItem('token');
  if (!token) {
    setError('Please login to place an order');
    setIsSubmitting(false);
    return;
  }

  try {
    const orderData = {
      address: deliveryAddress,
      payment: paymentMethod,
      total_price: totalAmount * 0.9, // Apply 10% discount
      items: cartItems.map(item => ({
        itemId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      }))
      
    };
    
    const response = await fetch('http://localhost:5000/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(orderData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `Request failed: ${response.status} ${response.statusText}`;
      
      try {
        const errorData = JSON.parse(errorText);
        errorMessage = errorData.error || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }
      
      throw new Error(errorMessage);
    }

    const data = await response.json();
    
    // Clear cart after successful order
    setCartItems([]);
    localStorage.removeItem('cart');
    alert('Order placed successfully!');
     setCartItems([]);
      localStorage.removeItem('cart');
      
      // Redirect to user dashboard
      navigate('/user_dashboard'); // ADDED NAVIGATION
  } catch (err) {
    setError(err.message || 'An error occurred while placing your order');
    console.error('Order submission error:', err);
  } finally {
    setIsSubmitting(false);
  }
};
  return (
    <div className="cart-container">
      <div className="cart-header">
        <div className="cart-header-content">
          <h1>Your Shopping Cart</h1>
          <p>{cartItems.length} items in your cart</p>
          <div className="progress-steps">
            <div className="step active">
              <span>1</span>
              <p>Cart</p>
            </div>
            <div className="step">
              <span>2</span>
              <p>Checkout</p>
            </div>
            <div className="step">
              <span>3</span>
              <p>Confirmation</p>
            </div>
          </div>
        </div>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h2>Your cart is empty</h2>
              <p>Looks like you haven't added anything to your cart yet</p>
              <Link to="/shop" className="btn btn-primary">Browse Items</Link>
            </div>
          ) : (
            <>
              <div className="cart-table-header">
                <div>Product</div>
                <div>Price</div>
                <div>Quantity</div>
                <div>Total</div>
                <div></div>
              </div>
              
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="product-info">
                    <img src={item.image} alt={item.name} className="product-image" />
                    <div>
                      <h3>{item.name}</h3>
                      <button 
                        className="remove-btn"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="price">${item.price.toFixed(2)}</div>
                  <div className="quantity">
                    <button 
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, -1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="total">${(item.price * item.quantity).toFixed(2)}</div>
                  <div className="remove">
                    <button 
                      className="remove-icon"
                      onClick={() => removeItem(item.id)}
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-summary">
            <div className="summary-card">
              <h2>Order Summary</h2>
              
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              
              <div className="summary-row">
                <span>Delivery</span>
                <span>Free</span>
              </div>
              
              <div className="summary-row discount">
                <span>Discount (WELCOME10)</span>
                <span>-${(totalAmount * 0.1).toFixed(2)}</span>
              </div>
              
              <div className="summary-row total">
                <span>Total</span>
                <span>${(totalAmount * 0.9).toFixed(2)}</span>
              </div>
              
              <div className="coupon">
                <input type="text" placeholder="Enter coupon code" />
                <button className="btn btn-outline">Apply</button>
              </div>
              
              <form onSubmit={handleSubmit} className="checkout-form">
                <h3>Checkout Details</h3>
                
                {error && <div className="alert alert-danger">{error}</div>}
                
                <div className="form-group">
                  <label>Delivery Address</label>
                  <select 
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="form-select"
                  >
                    <option value="default">Default Address (Registered)</option>
                    <option value="home">Home Address</option>
                    <option value="work">Work Address</option>
                    <option value="other">Other Address</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Payment Method</label>
                  <select 
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="form-select"
                  >
                    <option value="cod">Cash on Delivery</option>
                    <option value="card">Credit/Debit Card</option>
                    <option value="paypal">PayPal</option>
                    <option value="apple">Apple Pay</option>
                  </select>
                </div>
                
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span> Processing...
                    </>
                  ) : (
                    `Place Order - $${(totalAmount * 0.9).toFixed(2)}`
                  )}
                </button>
              </form>
            </div>
            
            <div className="secure-checkout">
              <div className="secure-icons">
                <i className="fas fa-lock"></i>
                <span>Secure Checkout</span>
              </div>
              <p>All transactions are secure and encrypted</p>
              <div className="payment-methods">
                <i className="fab fa-cc-visa"></i>
                <i className="fab fa-cc-mastercard"></i>
                <i className="fab fa-cc-amex"></i>
                <i className="fab fa-cc-paypal"></i>
                <i className="fab fa-apple-pay"></i>
              </div>
            </div>
          </div>
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="continue-shopping">
          <Link to="/shop">
            <i className="fas fa-arrow-left"></i> Continue Shopping
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
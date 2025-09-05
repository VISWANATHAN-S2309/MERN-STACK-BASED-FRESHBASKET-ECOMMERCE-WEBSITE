// src/components/Shop.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Shop.css';

const Shop = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showSuccess, setShowSuccess] = useState(true);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Simulate fetching products and categories
  useEffect(() => {
    const mockProducts = [
      { id: 1, name: 'Organic Apples', price: 2.99, image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'fruits', rating: 4.8 },
      { id: 2, name: 'Fresh Bananas', price: 1.49, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'fruits', rating: 4.5 },
      { id: 3, name: 'Juicy Oranges', price: 3.25, image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'fruits', rating: 4.7 },
      { id: 4, name: 'Crisp Carrots', price: 1.99, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'vegetables', rating: 4.6 },
      { id: 5, name: 'Leafy Spinach', price: 2.49, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'vegetables', rating: 4.4 },
      { id: 6, name: 'Sweet Potatoes', price: 2.79, image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'vegetables', rating: 4.9 },
      { id: 7, name: 'Fresh Milk', price: 3.49, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'dairy', rating: 4.7 },
      { id: 8, name: 'Organic Eggs', price: 4.99, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'dairy', rating: 4.8 },
      { id: 9, name: 'Artisan Bread', price: 3.99, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'bakery', rating: 4.9 },
      { id: 10, name: 'Croissants', price: 2.99, image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'bakery', rating: 4.6 },
      { id: 11, name: 'Fresh Salmon', price: 12.99, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'seafood', rating: 4.8 },
      { id: 12, name: 'Shrimp', price: 15.99, image: 'https://images.unsplash.com/photo-1605209671177-1a4b1f3e1c0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'seafood', rating: 4.7 },
      { id: 13, name: 'Avocados', price: 1.99, image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'fruits', rating: 4.5 },
      { id: 14, name: 'Strawberries', price: 4.99, image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'fruits', rating: 4.9 },
      { id: 15, name: 'Broccoli', price: 1.79, image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', category: 'vegetables', rating: 4.3 },
    ];

    const mockCategories = [
      { id: 'fruits', name: 'Fresh Fruits', icon: '🍎', count: 28 },
      { id: 'vegetables', name: 'Organic Vegetables', icon: '🥬', count: 32 },
      { id: 'dairy', name: 'Dairy Products', icon: '🥛', count: 15 },
      { id: 'bakery', name: 'Bakery Items', icon: '🍞', count: 22 },
      { id: 'meat', name: 'Meat & Poultry', icon: '🍗', count: 18 },
      { id: 'seafood', name: 'Fresh Seafood', icon: '🐟', count: 12 },
      { id: 'beverages', name: 'Beverages', icon: '🧃', count: 24 },
      { id: 'snacks', name: 'Healthy Snacks', icon: '🍿', count: 36 },
    ];

    setFeaturedProducts(mockProducts);
    setCategories(mockCategories);
    
    // Hide success message after 3 seconds
    const timer = setTimeout(() => setShowSuccess(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Add to cart function
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    let newCart;
    
    if (existingItem) {
      newCart = cart.map(item => 
        item.id === product.id ? {...item, quantity: item.quantity + 1} : item
      );
    } else {
      newCart = [...cart, {...product, quantity: 1}];
    }
    
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    
    // Dispatch event for real-time updates
    const event = new Event('cartUpdated');
    window.dispatchEvent(event);
  };

  // Render star rating
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={`star ${i <= rating ? 'filled' : ''}`}>
          ★
        </span>
      );
    }
    return stars;
  };

  // Floating cart button styles
  const floatingCartButtonStyle = {
    position: 'fixed',
    top: '20px',
    right: '20px',
    backgroundColor: '#4CAF50',
    color: 'white',
    borderRadius: '50%',
    width: '60px',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
    boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
    textDecoration: 'none'
  };

  const cartCountStyle = {
    position: 'absolute',
    top: '-5px',
    right: '-5px',
    backgroundColor: 'red',
    color: 'white',
    borderRadius: '50%',
    width: '25px',
    height: '25px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px'
  };

  return (
    <div className="shop-container">
      {/* Floating Cart Button */}
      <Link to="/cart" style={floatingCartButtonStyle}>
        <i className="fas fa-shopping-cart"></i>
        {cart.length > 0 && <span style={cartCountStyle}>{cart.length}</span>}
      </Link>

      {/* Hero Section */}
      <div className="hero-container">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Farm Fresh Groceries</h1>
          <p className="hero-subtitle">Organic produce delivered to your doorstep</p>
          <div className="hero-search">
            <input type="text" placeholder="Search for fruits, vegetables, dairy..." />
            <button><i className="fas fa-search"></i> Search</button>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">100%</span>
              <span className="stat-label">Organic</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">24h</span>
              <span className="stat-label">Delivery</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">500+</span>
              <span className="stat-label">Products</span>
            </div>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="success-message">
          <div className="success-content">
            <i className="fas fa-check-circle"></i>
            <div>
              <p className="success-title">Login Successful!</p>
              <p>Welcome back to FreshBasket</p>
            </div>
            <button className="close-btn" onClick={() => setShowSuccess(false)}>
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="shop-main">
        {/* Categories Section */}
        <section className="categories-section">
          <div className="section-header">
            <h2 className="section-title">Browse Categories</h2>
            <Link to="/categories" className="view-all">View All <i className="fas fa-arrow-right"></i></Link>
          </div>
          <div className="categories-grid">
            {categories.map(category => (
              <div key={category.id} className="category-card">
                <div className="category-icon">{category.icon}</div>
                <div className="category-info">
                  <h3 className="category-name">{category.name}</h3>
                  <p className="category-count">{category.count} items</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="featured-products">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <div className="sort-filter">
              <span>Sort by:</span>
              <select>
                <option>Popularity</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Rating</option>
              </select>
            </div>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-badge">Fresh</div>
                <div className="product-image-container">
                  <img src={product.image} alt={product.name} className="product-image" />
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-rating">
                    {renderStars(product.rating)}
                    <span>({product.rating})</span>
                  </div>
                  <div className="product-footer">
                    <p className="product-price">${product.price.toFixed(2)}</p>
                    <button 
                      className="add-to-cart"
                      onClick={() => addToCart(product)}
                    >
                      <i className="fas fa-plus"></i> Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="pagination">
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <button><i className="fas fa-chevron-right"></i></button>
          </div>
        </section>

        {/* Special Offers */}
        <section className="special-offers">
          <div className="offer-card discount">
            <div className="offer-content">
              <span className="offer-tag">Limited Time</span>
              <h3>Weekend Special!</h3>
              <p>Get 20% off on all organic fruits</p>
              <div className="countdown">
                <div className="countdown-item">
                  <span>02</span>
                  <span>Days</span>
                </div>
                <div className="countdown-item">
                  <span>12</span>
                  <span>Hours</span>
                </div>
                <div className="countdown-item">
                  <span>45</span>
                  <span>Min</span>
                </div>
              </div>
              <button className="offer-button">Shop Now</button>
            </div>
          </div>
          <div className="offer-card delivery">
            <div className="offer-content">
              <h3>Free Delivery</h3>
              <p>On orders over $50</p>
              <button className="offer-button">Learn More</button>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="testimonials">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="rating">★★★★★</div>
                <p>"The quality of fruits and vegetables is exceptional. Delivery was fast and packaging was eco-friendly!"</p>
                <div className="customer">
                  <div className="avatar"></div>
                  <div>
                    <h4>Sarah Johnson</h4>
                    <span>Verified Customer</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="rating">★★★★★</div>
                <p>"I've been using FreshBasket for 6 months now and I'm consistently impressed with their service and product quality."</p>
                <div className="customer">
                  <div className="avatar"></div>
                  <div>
                    <h4>Michael Chen</h4>
                    <span>Regular Customer</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <div className="rating">★★★★☆</div>
                <p>"Great selection of organic products. The mobile app makes ordering so convenient. Highly recommend!"</p>
                <div className="customer">
                  <div className="avatar"></div>
                  <div>
                    <h4>Emma Rodriguez</h4>
                    <span>New Customer</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="newsletter-content">
          <div>
            <h3>Subscribe to Our Newsletter</h3>
            <p>Get the latest updates on new products and special promotions</p>
          </div>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address" />
            <button>Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="shop-footer">
        <div className="footer-content">
          <div className="footer-section">
            <div className="logo">
              <span className="logo-icon">🍏</span>
              <span className="logo-text">FreshBasket</span>
            </div>
            <p>Farm-fresh produce delivered to your doorstep. We guarantee quality and freshness.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-pinterest"></i></a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Categories</h4>
            <ul>
              <li><Link to="/fruits">Fresh Fruits</Link></li>
              <li><Link to="/vegetables">Organic Vegetables</Link></li>
              <li><Link to="/dairy">Dairy Products</Link></li>
              <li><Link to="/bakery">Bakery Items</Link></li>
              <li><Link to="/meat">Meat & Poultry</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Us</h4>
            <ul className="contact-info">
              <li><i className="fas fa-map-marker-alt"></i> 123 Green Street, Farmville</li>
              <li><i className="fas fa-phone"></i> (555) 123-4567</li>
              <li><i className="fas fa-envelope"></i> info@freshbasket.com</li>
              <li><i className="fas fa-clock"></i> Mon-Sat: 8AM - 8PM</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2023 FreshBasket. All rights reserved.</p>
          <div className="payment-methods">
            <i className="fab fa-cc-visa"></i>
            <i className="fab fa-cc-mastercard"></i>
            <i className="fab fa-cc-amex"></i>
            <i className="fab fa-cc-paypal"></i>
            <i className="fab fa-cc-apple-pay"></i>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Shop;
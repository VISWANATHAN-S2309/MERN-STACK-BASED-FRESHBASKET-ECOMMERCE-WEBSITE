import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './Home';
import Login from './Login';
import Register from './Register';
import Cart from './Cart';
import Shop from './Shop';
import Admin from './Admin';
import Userdash from './Userdash';

import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/admin_dashboard" element={<Admin />} />
        <Route path="/user_dashboard" element={<Userdash />} />
      </Routes>
    </Router>
  );
}

export default App;

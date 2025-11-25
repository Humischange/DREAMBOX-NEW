import React from 'react';
import { MemoryRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DesignStudio from './pages/DesignStudio';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="design-studio" element={<DesignStudio />} />
          <Route path="products" element={<ProductList />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="profile" element={<Profile />} />
          <Route path="cart" element={<Cart />} />
          <Route path="buy-credits" element={<div className="p-10 text-center text-gray-500">Credit Purchase Page Placeholder</div>} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<div className="p-10 text-center text-gray-500">Register Page Placeholder</div>} />
      </Routes>
    </Router>
  );
}

export default App;
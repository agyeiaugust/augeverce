import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartCount }) => {
  return (
    <header style={{ padding: '1rem', background: '#222', color: '#fff' }}>
      <h1>E-Shop</h1>
      <nav>
        <Link to="/" style={{ margin: '0 1rem', color: '#fff' }}>Home</Link>
        <Link to="/products" style={{ margin: '0 1rem', color: '#fff' }}>Products</Link>
        <Link to="/cart" style={{ margin: '0 1rem', color: '#fff' }}>
          Cart ({cartCount})
        </Link>
        <Link to="/checkout" style={{ margin: '0 1rem', color: '#fff' }}>Checkout</Link>
      </nav>
    </header>
  );
};

export default Header;

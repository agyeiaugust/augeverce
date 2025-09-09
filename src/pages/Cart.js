import React from 'react';
import { Link } from 'react-router-dom';

const Cart = ({ cartItems }) => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <ul>
          {cartItems.map((item, index) => (
            <li key={index}>{item.name} - ${item.price}</li>
          ))}
        </ul>
      )}
      <Link to="/checkout">
        <button disabled={cartItems.length === 0}>Proceed to Checkout</button>
      </Link>
    </div>
  );
};

export default Cart;

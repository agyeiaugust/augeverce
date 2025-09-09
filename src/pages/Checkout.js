import React from 'react';

const Checkout = ({ cartItems }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Checkout</h2>
      <p>Total Items: {cartItems.length}</p>
      <p>Total Price: ${total}</p>
      <button>Confirm Purchase</button>
    </div>
  );
};

export default Checkout;

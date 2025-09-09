import React from 'react';
import { Link } from 'react-router-dom';

const mockProducts = [
  { id: 1, name: 'Laptop', price: 1200 },
  { id: 2, name: 'Headphones', price: 150 },
  { id: 3, name: 'Phone', price: 900 }
];

const Products = ({ addToCart }) => {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Products</h2>
      {mockProducts.map(product => (
        <div key={product.id} style={{ marginBottom: '1rem' }}>
          <h4>{product.name}</h4>
          <p>${product.price}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
          <Link to={`/products/${product.id}`} style={{ marginLeft: '1rem' }}>Details</Link>
        </div>
      ))}
    </div>
  );
};

export default Products;

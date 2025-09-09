import React from 'react';
import { useParams } from 'react-router-dom';

const mockProducts = [
  { id: 1, name: 'Laptop', price: 1200, description: 'High performance laptop.' },
  { id: 2, name: 'Headphones', price: 150, description: 'Noise-cancelling headphones.' },
  { id: 3, name: 'Phone', price: 900, description: 'Latest smartphone model.' }
];

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();
  const product = mockProducts.find(p => p.id === parseInt(id));

  if (!product) return <p>Product not found.</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p><strong>${product.price}</strong></p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductDetails;

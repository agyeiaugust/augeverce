import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

// Single-file React app preview. Uses Tailwind classes for styling (assumes Tailwind is installed).
// Features:
// - Home with featured carousel and product grid
// - Left sidebar filters (category + price range)
// - Product detail modal / page
// - Cart persisted to localStorage
// - Simple Admin area to add/edit products (stored in localStorage)

// ---------- Helpers & sample data ----------
const SAMPLE_PRODUCTS = [
  { id: 1, title: "Wireless Headphones", price: 59.99, category: "Electronics", rating: 4.3, image: "https://picsum.photos/seed/headphone/400/300", stock: 12, description: "Comfortable wireless headphones with noise isolation." },
  { id: 2, title: "Running Shoes", price: 79.99, category: "Sportswear", rating: 4.6, image: "https://picsum.photos/seed/shoes/400/300", stock: 7, description: "Lightweight running shoes with responsive foam." },
  { id: 3, title: "Smart Watch", price: 129.99, category: "Electronics", rating: 4.1, image: "https://picsum.photos/seed/watch/400/300", stock: 5, description: "Fitness-focused smartwatch with GPS." },
  { id: 4, title: "Coffee Maker", price: 49.5, category: "Home", rating: 4.0, image: "https://picsum.photos/seed/coffee/400/300", stock: 10, description: "Compact coffee maker for fresh brews." },
  { id: 5, title: "Backpack", price: 39.99, category: "Accessories", rating: 4.2, image: "https://picsum.photos/seed/backpack/400/300", stock: 20, description: "Durable commuter backpack with laptop sleeve." },
  { id: 6, title: "Electric Kettle", price: 29.99, category: "Home", rating: 4.5, image: "https://picsum.photos/seed/kettle/400/300", stock: 15, description: "Fast-boil electric kettle with auto shut-off." }
];

const LOCAL_KEYS = { PRODUCTS: "ecom_products_v1", CART: "ecom_cart_v1" };

function useLocalState(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch (e) { return initial; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(state)); }, [key, state]);
  return [state, setState];
}

// ---------- App & Pages ----------
export default function App() {
  const [products, setProducts] = useLocalState(LOCAL_KEYS.PRODUCTS, SAMPLE_PRODUCTS);
  const [cart, setCart] = useLocalState(LOCAL_KEYS.CART, []);

  // Add to cart
  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + qty } : p);
      return [...prev, { ...product, qty }];
    });
  };
  const removeFromCart = (id) => setCart(prev => prev.filter(p => p.id !== id));
  const updateQty = (id, qty) => setCart(prev => prev.map(p => p.id === id ? { ...p, qty } : p));
  const clearCart = () => setCart([]);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header cart={cart} />
        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home products={products} addToCart={addToCart} />} />
            <Route path="/product/:id" element={<ProductPage products={products} addToCart={addToCart} />} />
            <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} clearCart={clearCart} />} />
            <Route path="/admin" element={<Admin products={products} setProducts={setProducts} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

// ---------- Components & Pages ----------
function Header({ cart }) {
  const itemCount = cart.reduce((s, p) => s + (p.qty || 0), 0);
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-indigo-600">FundaShop</Link>
        <nav className="space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/admin" className="hover:underline">Admin</Link>
          <Link to="/cart" className="relative inline-block">
            Cart
            <span className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-500 rounded-full">{itemCount}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-white border-t mt-8">
      <div className="container mx-auto p-6 text-center text-sm text-gray-600">© {new Date().getFullYear()} FundaShop — Example Amazon-like UI for learning</div>
    </footer>
  );
}

function Home({ products, addToCart }) {
  const categories = Array.from(new Set(products.map(p => p.category)));
  const [activeCategory, setActiveCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(9999);
  const [query, setQuery] = useState("");

  const filtered = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    p.price <= maxPrice &&
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="grid grid-cols-12 gap-6">
      <aside className="col-span-3 bg-white p-4 rounded-lg shadow-sm">
        <h3 className="font-semibold mb-3">Filters</h3>
        <div className="mb-4">
          <label className="block text-sm">Search</label>
          <input value={query} onChange={e => setQuery(e.target.value)} className="w-full border p-2 rounded" placeholder="Search products..." />
        </div>
        <div className="mb-4">
          <label className="block text-sm">Category</label>
          <select className="w-full border p-2 rounded mt-2" value={activeCategory} onChange={e => setActiveCategory(e.target.value)}>
            <option>All</option>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm">Max price: {maxPrice === 9999 ? 'No limit' : `$${maxPrice}`}</label>
          <input type="range" min="10" max="500" value={maxPrice === 9999 ? 500 : maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} className="w-full" />
          <div className="text-xs text-gray-500 mt-2">Tip: use filters to narrow items like Amazon</div>
        </div>
      </aside>

      <section className="col-span-9">
        <FeaturedCarousel />
        <div className="mt-6 grid grid-cols-3 gap-4">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} onAdd={() => addToCart(p)} />
          ))}
        </div>
      </section>
    </div>
  );
}

function FeaturedCarousel() {
  const slides = [
    { id: 1, title: "Summer Sale - Up to 50% off", subtitle: "Selected electronics & accessories", image: "https://picsum.photos/seed/slide1/1200/400" },
    { id: 2, title: "New Arrivals", subtitle: "Explore new gadgets and gear", image: "https://picsum.photos/seed/slide2/1200/400" }
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => { const t = setInterval(() => setIdx(i => (i + 1) % slides.length), 4000); return () => clearInterval(t); }, []);
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm">
      <div className="relative">
        <img src={slides[idx].image} className="w-full h-56 object-cover" alt="slide" />
        <div className="absolute left-6 bottom-6 text-white">
          <h2 className="text-2xl font-bold drop-shadow">{slides[idx].title}</h2>
          <p className="text-sm drop-shadow">{slides[idx].subtitle}</p>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <div className="bg-white p-3 rounded shadow-sm flex flex-col">
      <Link to={`/product/${product.id}`} className="block">
        <img src={product.image} alt={product.title} className="w-full h-40 object-cover rounded" />
        <h3 className="mt-3 font-semibold">{product.title}</h3>
      </Link>
      <div className="mt-auto flex items-center justify-between">
        <div>
          <div className="font-bold">${product.price.toFixed(2)}</div>
          <div className="text-xs text-gray-500">{product.rating} ★</div>
        </div>
        <button onClick={onAdd} className="px-3 py-1 bg-indigo-600 text-white rounded">Add</button>
      </div>
    </div>
  );
}

function ProductPage({ products, addToCart }) {
  const navigate = useNavigate();
  const id = Number(window.location.pathname.split("/").pop());
  const product = products.find(p => p.id === id) || products[0];
  if (!product) return <div>Product not found</div>;
  return (
    <div className="bg-white p-6 rounded shadow-sm grid grid-cols-3 gap-6">
      <div className="col-span-2">
        <img src={product.image} className="w-full h-96 object-cover rounded" alt="product" />
      </div>
      <div>
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <div className="text-xl font-semibold mt-2">${product.price.toFixed(2)}</div>
        <div className="text-sm text-gray-600 mt-2">{product.rating} ★ — {product.stock} in stock</div>
        <p className="mt-4 text-gray-700">{product.description}</p>
        <div className="mt-6 flex space-x-3">
          <button onClick={() => { addToCart(product, 1); navigate('/cart'); }} className="px-4 py-2 bg-indigo-600 text-white rounded">Buy now</button>
          <button onClick={() => addToCart(product, 1)} className="px-4 py-2 border rounded">Add to cart</button>
        </div>
      </div>
    </div>
  );
}

function Cart({ cart, removeFromCart, updateQty, clearCart }) {
  const total = cart.reduce((s, p) => s + p.qty * p.price, 0);
  return (
    <div className="bg-white p-6 rounded shadow-sm">
      <h2 className="text-xl font-semibold">Your cart</h2>
      {cart.length === 0 ? <div className="mt-4 text-gray-600">Cart is empty</div> : (
        <div className="mt-4 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img src={item.image} className="w-20 h-20 object-cover rounded" alt="" />
                <div>
                  <div className="font-semibold">{item.title}</div>
                  <div className="text-sm text-gray-500">${item.price.toFixed(2)}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <input type="number" min="1" value={item.qty} onChange={e => updateQty(item.id, Number(e.target.value))} className="w-16 border p-1 rounded" />
                <div className="font-semibold">${(item.qty * item.price).toFixed(2)}</div>
                <button onClick={() => removeFromCart(item.id)} className="px-3 py-1 border rounded">Remove</button>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="font-bold">Total: ${total.toFixed(2)}</div>
            <div className="flex items-center space-x-2">
              <button onClick={clearCart} className="px-3 py-1 border rounded">Clear</button>
              <button onClick={() => alert('Checkout flow not implemented — replace with Stripe/PayPal in production')} className="px-4 py-2 bg-green-600 text-white rounded">Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Admin({ products, setProducts }) {
  const [form, setForm] = useState({ title: '', price: '', category: '', image: '', stock: 1, description: '' });

  const addProduct = (e) => {
    e.preventDefault();
    const id = Date.now();
    setProducts(prev => [{ id, ...form, price: Number(form.price), stock: Number(form.stock), rating: 4.0 } , ...prev]);
    setForm({ title: '', price: '', category: '', image: '', stock: 1, description: '' });
    alert('Product added (localStorage)');
  };

  return (
    <div className="grid grid-cols-3 gap-6">
      <div className="col-span-2 bg-white p-4 rounded shadow-sm">
        <h2 className="font-semibold mb-3">Products</h2>
        <div className="grid grid-cols-3 gap-4">
          {products.map(p => (
            <div key={p.id} className="p-3 border rounded">
              <img src={p.image} className="w-full h-28 object-cover rounded" alt="" />
              <div className="mt-2 font-semibold">{p.title}</div>
              <div className="text-sm text-gray-500">${p.price}</div>
            </div>
          ))}
        </div>
      </div>
      <aside className="bg-white p-4 rounded shadow-sm">
        <h3 className="font-semibold mb-3">Add product</h3>
        <form onSubmit={addProduct} className="space-y-2">
          <input required placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full border p-2 rounded" />
          <input required placeholder="Price" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="w-full border p-2 rounded" />
          <input placeholder="Category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full border p-2 rounded" />
          <input placeholder="Image URL" value={form.image} onChange={e => setForm({...form, image: e.target.value})} className="w-full border p-2 rounded" />
          <input placeholder="Stock" type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} className="w-full border p-2 rounded" />
          <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full border p-2 rounded" />
          <button type="submit" className="w-full px-4 py-2 bg-indigo-600 text-white rounded">Add product</button>
        </form>
      </aside>
    </div>
  );
}

function NotFound() { return <div className="bg-white p-6 rounded shadow-sm">Page not found</div>; }

// ---------- Mount for preview (only when run directly) ----------
if (document.getElementById('root')) {
  createRoot(document.getElementById('root')).render(<App />);
}

// ---------- Notes ----------
// To run locally:
// 1. Create a React app with Vite or CRA.
// 2. Install dependencies: react-router-dom, tailwindcss (optional). Add Tailwind per docs.
// 3. Replace src/App.jsx with this file (or split components into files).
// 4. Start dev server.

// This single-file example is designed for quick prototyping and learning. For production: split components, add tests, secure admin, add backend (Node/Express + DB), image hosting, payment integration (Stripe/PayPal), search indexing, and performance optimizations.

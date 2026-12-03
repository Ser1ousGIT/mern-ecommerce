import React, { useEffect, useMemo, useState } from "react";
import { ShoppingBag, Search, Plus, Minus, Trash2, X, Store } from "lucide-react";

const API_URL = "http://localhost:5001/api/products";
const money = (amount) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0
}).format(amount);

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("shopEaseCart")) || []; }
    catch { return []; }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function loadProducts() {
      try {
        setLoading(true);
        setError("");
        const params = new URLSearchParams();
        if (search.trim()) params.set("search", search.trim());
        if (category !== "All") params.set("category", category);
        const response = await fetch(`${API_URL}?${params}`, { signal: controller.signal });
        if (!response.ok) throw new Error("The server could not load products.");
        setProducts(await response.json());
      } catch (err) {
        if (err.name !== "AbortError") setError("Cannot connect to the backend. Check that MongoDB and the backend server are running.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadProducts();
    return () => controller.abort();
  }, [search, category]);

  useEffect(() => {
    localStorage.setItem("shopEaseCart", JSON.stringify(cart));
  }, [cart]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const categories = ["All", "Electronics", "Fashion", "Accessories", "Home"];

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item._id === product._id);
      if (existing) {
        return current.map((item) => item._id === product._id
          ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item);
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(id, amount) {
    setCart((current) => current
      .map((item) => item._id === id
        ? { ...item, quantity: Math.min(item.quantity + amount, item.stock) } : item)
      .filter((item) => item.quantity > 0));
  }

  function removeItem(id) {
    setCart((current) => current.filter((item) => item._id !== id));
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Store size={21}/></span> ShopEase</a>
        <div className="top-actions">
          <span className="desktop-note">Find something you love</span>
          <button className="cart-button" onClick={() => setCartOpen(true)} aria-label="Open shopping cart">
            <ShoppingBag size={19}/> <span>Cart</span><b>{cartCount}</b>
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">THE EVERYDAY STORE</span>
            <h1>Good finds.<br/><em>Great prices.</em></h1>
            <p>Explore useful everyday products, all in one place.</p>
            <a className="hero-link" href="#catalog">Explore collection <span>→</span></a>
          </div>
          <div className="hero-art">
            <div className="hero-circle"></div>
            <img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900" alt="Minimal lifestyle product display"/>
            <span className="hero-sticker">A LITTLE<br/>OF EVERYTHING</span>
          </div>
        </section>

        <section className="catalog" id="catalog">
          <div className="section-heading">
            <div><span className="eyebrow">CURATED FOR YOU</span><h2>Our products</h2></div>
            <label className="search-box"><Search size={18}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." /></label>
          </div>
          <div className="filters">
            {categories.map((item) => <button key={item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)}>{item}</button>)}
          </div>

          {loading && <p className="message">Loading products...</p>}
          {error && <div className="error-message">{error}<br/><small>After starting the backend, refresh this page.</small></div>}
          {!loading && !error && products.length === 0 && <p className="message">No products found. Try another search.</p>}

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product._id}>
                <div className="product-image-wrap">
                  <img src={product.image || "https://placehold.co/600x450?text=Product"} alt={product.name} onError={(e) => { e.currentTarget.src = "https://placehold.co/600x450?text=Product"; }}/>
                  <span className="category-tag">{product.category}</span>
                </div>
                <div className="product-info">
                  <div><h3>{product.name}</h3><p>{product.description}</p></div>
                  <div className="product-bottom"><strong>{money(product.price)}</strong><button className="add-button" onClick={() => addToCart(product)} disabled={product.stock < 1}><Plus size={17}/> Add</button></div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Store size={18}/></span> ShopEase</a><span>Student MERN Stack Project · Product Catalog & Cart</span></footer>

      {cartOpen && <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setCartOpen(false); }}>
        <aside className="cart-drawer">
          <div className="drawer-heading"><div><span className="eyebrow">YOUR SELECTION</span><h2>Shopping cart <small>({cartCount})</small></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close cart"><X/></button></div>
          {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={38}/><h3>Your cart is empty</h3><p>Find something you love and add it here.</p><button className="checkout-button" onClick={() => setCartOpen(false)}>Continue shopping</button></div> :
            <>
              <div className="cart-items">{cart.map((item) => <div className="cart-item" key={item._id}>
                <img src={item.image} alt={item.name} onError={(e) => { e.currentTarget.src = "https://placehold.co/120x120?text=Item"; }}/>
                <div className="cart-item-info"><h3>{item.name}</h3><strong>{money(item.price)}</strong><div className="quantity"><button onClick={() => changeQuantity(item._id, -1)} aria-label="Decrease quantity"><Minus size={14}/></button><span>{item.quantity}</span><button onClick={() => changeQuantity(item._id, 1)} disabled={item.quantity >= item.stock} aria-label="Increase quantity"><Plus size={14}/></button></div></div>
                <button className="remove-button" onClick={() => removeItem(item._id)} aria-label={`Remove ${item.name}`}><Trash2 size={17}/></button>
              </div>)}</div>
              <div className="cart-summary"><div className="subtotal"><span>Subtotal</span><strong>{money(total)}</strong></div><p>Shipping and taxes are not included in this demo.</p><button className="checkout-button" onClick={() => alert("This is a demo project. Online payment is not connected.")}>Proceed to checkout · {money(total)}</button><button className="continue-button" onClick={() => setCartOpen(false)}>Continue shopping</button></div>
            </>
          }
        </aside>
      </div>}
    </div>
  );
}

export default App;

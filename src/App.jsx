import { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";

function App() {
  // ---------- STATE (the memory of our app) ----------
  const [products, setProducts] = useState([]); // all products from the API
  const [loading, setLoading] = useState(true); // are we still waiting?
  const [error, setError] = useState(""); // error message (empty = no error)
  const [search, setSearch] = useState(""); // text typed in search box
  const [showFavorites, setShowFavorites] = useState(false); // show only favorites?

  // Favorites: we only save the product IDs, e.g. [1, 5, 8]
  // Start with whatever is saved in localStorage (or an empty list)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // ---------- FETCH DATA FROM THE API ----------
  // This runs ONE time when the page opens (because of the empty [] at the end)
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error("Bad response");
        }
        const data = await response.json();
        setProducts(data); // save the products in state
      } catch (err) {
        console.log(err); // helps us see the real problem in the browser console
        setError("Sorry, could not load products. Please try again.");
      } finally {
        setLoading(false); // we are done waiting (success or fail)
      }
    }

    loadProducts();
  }, []);

  // ---------- SAVE FAVORITES TO localStorage ----------
  // This runs every time the favorites list changes
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // ---------- ADD / REMOVE A FAVORITE ----------
  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      // already a favorite -> remove it
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      // not a favorite yet -> add it
      setFavorites([...favorites, id]);
    }
  }

  // ---------- SEARCH + FAVORITES FILTER ----------
  let visibleProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  if (showFavorites) {
    visibleProducts = visibleProducts.filter((product) =>
      favorites.includes(product.id)
    );
  }

  // ---------- WHAT WE SHOW ON THE SCREEN ----------
  return (
    <div className="app">
      <h1>🛍️ Product Store</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={() => setShowFavorites(!showFavorites)}>
          {showFavorites ? "Show All" : `Show Favorites (${favorites.length})`}
        </button>
      </div>

      {loading && <p className="message">Loading products...</p>}

      {error && <p className="message error">{error}</p>}

      {!loading && !error && visibleProducts.length === 0 && (
        <p className="message">No products found.</p>
      )}

      <div className="grid">
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favorites.includes(product.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

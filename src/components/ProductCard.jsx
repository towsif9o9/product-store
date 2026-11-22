// This component shows ONE product card.
// It receives 3 things (called "props") from App.jsx:
//   product          -> the product data (title, price, image...)
//   isFavorite       -> true or false
//   onToggleFavorite -> a function to add/remove the favorite
function ProductCard({ product, isFavorite, onToggleFavorite }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="category">{product.category}</p>
      <p className="price">${product.price}</p>

      <button
        className={isFavorite ? "fav-btn active" : "fav-btn"}
        onClick={() => onToggleFavorite(product.id)}
      >
        {isFavorite ? "❤️ Remove Favorite" : "🤍 Add to Favorites"}
      </button>
    </div>
  );
}

export default ProductCard;

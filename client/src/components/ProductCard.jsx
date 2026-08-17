import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const add = async () => {
    try {
      await addToCart(product);
      toast.success("Added to cart");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to add to cart");
    }
  };

  return (
    <article className="product-card">
      <Link to={`/products/${product._id}`} className="product-image-wrap" aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
        {product.stock === 0 ? (
          <span className="badge out">Out of stock</span>
        ) : product.stock <= 5 ? (
          <span className="badge low-stock">Only {product.stock} left</span>
        ) : product.featured ? (
          <span className="badge featured">Featured</span>
        ) : (product.rating ?? 0) >= 4.7 ? (
          <span className="badge top-rated">Top Rated</span>
        ) : null}
      </Link>
      <div className="product-info">
        <p className="eyebrow">{product.category?.name || "Catalog"}</p>
        <Link to={`/products/${product._id}`} className="product-name" title={product.name}>
          {product.name}
        </Link>
        <div className="rating">
          <Star size={14} fill="#e28a00" color="#e28a00" />
          <span>{(product.rating ?? 0).toFixed(1)}</span>
          <span style={{ color: "var(--muted)" }}>({product.numReviews ?? 0})</span>
        </div>
        <div className="product-bottom">
          <span className="product-price">₹{product.price.toLocaleString("en-IN")}</span>
          <button
            className="round-btn"
            onClick={add}
            disabled={product.stock === 0}
            aria-label={`Add ${product.name} to cart`}
            title={product.stock === 0 ? "Out of stock" : "Add to cart"}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

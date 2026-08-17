import { useEffect, useState } from "react";
import { ChevronRight, Minus, Plus, ShoppingCart, Star, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import { ProductDetailSkeleton } from "../components/SkeletonLoader";
import toast from "react-hot-toast";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState(null);

  useEffect(() => {
    setProduct(null);
    setError(null);
    setQuantity(1);
    api.get(`/products/${id}`)
      .then(({ data }) => {
        setProduct(data.product);
        if (data.product?.category?._id) {
          api.get(`/products?category=${data.product.category._id}&limit=5`)
            .then((res) => {
              setRelatedProducts(
                (res.data.products || [])
                  .filter((p) => p._id !== data.product._id)
                  .slice(0, 4)
              );
            })
            .catch(() => {});
        }
      })
      .catch((err) => setError(err.response?.data?.message || "Product not found"));
  }, [id]);

  if (error) {
    return (
      <main className="section">
        <div className="container empty">
          <h1>Product not found</h1>
          <p>{error}</p>
          <Link className="btn primary" to="/products">Browse products</Link>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="section">
        <div className="container">
          <ProductDetailSkeleton />
        </div>
      </main>
    );
  }

  const add = async () => {
    try {
      await addToCart(product, quantity);
      toast.success(`Added ${quantity} ${quantity === 1 ? "item" : "items"} to cart`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to add to cart");
    }
  };

  return (
    <main className="section">
      <div className="container">
        {/* Breadcrumb Navigation */}
        <nav className="eyebrow" style={{ marginBottom: "28px", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <Link to="/" style={{ color: "var(--muted)" }}>Home</Link>
          <ChevronRight size={12} />
          <Link to="/products" style={{ color: "var(--muted)" }}>Products</Link>
          <ChevronRight size={12} />
          {product.category && (
            <>
              <Link to={`/products?category=${product.category._id}`} style={{ color: "var(--muted)" }}>
                {product.category.name}
              </Link>
              <ChevronRight size={12} />
            </>
          )}
          <span style={{ color: "var(--ink)", fontWeight: "700" }}>{product.name}</span>
        </nav>

        <div className="detail-grid">
          <div className="detail-image-wrap">
            <img src={product.image} alt={product.name} />
            {product.stock === 0 ? (
              <span className="badge out">Out of stock</span>
            ) : product.stock <= 5 ? (
              <span className="badge low-stock">Only {product.stock} left</span>
            ) : product.featured ? (
              <span className="badge featured">Featured</span>
            ) : null}
          </div>

          <div className="detail-copy">
            <p className="eyebrow">{product.category?.name || "Catalog"}</p>
            <h1>{product.name}</h1>

            <div className="rating large">
              <Star size={18} fill="#e28a00" color="#e28a00" />
              <strong>{(product.rating ?? 0).toFixed(1)}</strong>
              <span style={{ color: "var(--muted)" }}>· {product.numReviews ?? 0} verified customer reviews</span>
            </div>

            <div className="detail-price">₹{product.price.toLocaleString("en-IN")}</div>

            <p className="detail-description">{product.description}</p>

            {/* Stock indicator badge */}
            <div className={`stock-badge ${product.stock === 0 ? "out" : product.stock <= 5 ? "low" : "in"}`}>
              {product.stock === 0
                ? "● Currently out of stock"
                : product.stock <= 5
                ? `● Low Stock: Only ${product.stock} units left in warehouse`
                : `● In Stock (${product.stock} units available) — Ready to dispatch`}
            </div>

            {product.stock > 0 && (
              <div className="purchase-row">
                <div className="quantity">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} />
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <button className="btn primary wide" onClick={add} aria-label="Add to cart">
                  <ShoppingCart size={18} /> Add to cart — ₹{(product.price * quantity).toLocaleString("en-IN")}
                </button>
              </div>
            )}

            {/* Specifications & Guarantees */}
            <div className="detail-specs">
              <div className="spec-row">
                <span>Category</span>
                <span>{product.category?.name || "General"}</span>
              </div>
              <div className="spec-row">
                <span>Delivery</span>
                <span><Truck size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} /> Free standard dispatch (2-4 business days)</span>
              </div>
              <div className="spec-row">
                <span>Returns</span>
                <span><RefreshCw size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} /> 7-day hassle-free replacement or return</span>
              </div>
              <div className="spec-row">
                <span>Authenticity</span>
                <span><ShieldCheck size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: "4px" }} /> 100% Genuine brand guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section style={{ marginTop: "80px", paddingTop: "50px", borderTop: "1px solid var(--line)" }}>
            <div className="section-heading">
              <div>
                <p className="eyebrow">EXPLORE MORE</p>
                <h2>Related in {product.category?.name}</h2>
              </div>
              <Link to={`/products?category=${product.category?._id}`} className="text-link">
                View category
              </Link>
            </div>
            <div className="product-grid">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel._id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

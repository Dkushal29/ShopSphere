import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Truck, Sparkles, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/SkeletonLoader";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/products?featured=true"),
      api.get("/categories")
    ]).then(([productsRes, categoriesRes]) => {
      setFeaturedProducts(productsRes.data.products || []);
      setCategories(categoriesRes.data.categories || []);
    }).catch(() => {
      setFeaturedProducts([]);
      setCategories([]);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow"><Sparkles size={14} /> THE NEW STANDARD OF SHOPPING</p>
            <h1>Everything you need. <span>Nothing you don't.</span></h1>
            <p className="hero-copy">
              Thoughtfully curated everyday essentials across electronics, contemporary fashion, home decor, and personal care.
            </p>
            <div className="hero-actions">
              <Link className="btn primary" to="/products">Explore catalog <ArrowRight size={18} /></Link>
              <Link className="btn ghost" to="/products?sort=newest">New arrivals</Link>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-card-top">
              <span>Featured Drop</span>
              <span style={{ color: "var(--ink)", fontWeight: "800" }}>NOVA SERIES</span>
            </div>
            <div className="hero-card-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85"
                alt="Nova Wireless ANC Headphones"
              />
            </div>
            <div className="hero-product">
              <div>
                <span>Nova Wireless ANC</span>
                <strong>₹4,999</strong>
              </div>
              <Link to="/products?search=Nova" className="round-btn" aria-label="Explore Nova Wireless ANC">
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="benefits">
        <div className="container benefit-grid">
          <div>
            <Truck size={24} />
            <div>
              <strong>Express Delivery</strong>
              <span>Fast pan-India dispatch</span>
            </div>
          </div>
          <div>
            <ShieldCheck size={24} />
            <div>
              <strong>Secure Checkout</strong>
              <span>Encrypted mock gateway</span>
            </div>
          </div>
          <div>
            <RefreshCw size={24} />
            <div>
              <strong>7-Day Easy Returns</strong>
              <span>Hassle-free guarantee</span>
            </div>
          </div>
          <div>
            <Sparkles size={24} />
            <div>
              <strong>Curated Quality</strong>
              <span>Handpicked essentials</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CURATED COLLECTIONS</p>
              <h2>Shop by Category</h2>
              <p>Explore distinct departments tailored to your modern lifestyle.</p>
            </div>
            <Link to="/products" className="text-link">View all categories <ArrowRight size={16} /></Link>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <Link key={category._id} to={`/products?category=${category._id}`} className="category-card">
                {category.image && (
                  <img src={category.image} alt={category.name} className="category-card-bg" />
                )}
                <div className="category-card-content">
                  <div className="category-card-top">
                    <h3>{category.name}</h3>
                    <ArrowRight size={18} />
                  </div>
                  <p>{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">HANDPICKED HIGHLIGHTS</p>
              <h2>Featured Products</h2>
              <p>Top-rated selections with verified customer satisfaction.</p>
            </div>
            <Link to="/products" className="text-link">Browse all products <ArrowRight size={16} /></Link>
          </div>
          {loading ? (
            <ProductGridSkeleton count={8} />
          ) : (
            <div className="product-grid">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

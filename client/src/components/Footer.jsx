import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand" style={{ color: "#ffffff", fontSize: "22px" }}>
            Shop<span>Sphere</span>
            <span className="dot" style={{ width: "5px", height: "5px" }} />
          </div>
          <p style={{ maxWidth: "340px", marginTop: "14px" }}>
            A modern, full-stack MERN e-commerce platform designed for speed, clarity, and exceptional user experience.
          </p>
        </div>

        <div>
          <h4>Explore</h4>
          <div className="footer-links">
            <Link to="/products">All Products</Link>
            <Link to="/products?sort=newest">New Arrivals</Link>
            <Link to="/products?sort=rating">Top Rated</Link>
            <Link to="/orders">Order Tracking</Link>
          </div>
        </div>

        <div>
          <h4>Platform Architecture</h4>
          <p>
            Powered by React, Vite, Node.js, Express REST API, and MongoDB Atlas. Built for Novoz Infinity Technical Assessment.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} ShopSphere. All rights reserved.</span>
        <span>Secure Mock Checkout Flow · Production Ready</span>
      </div>
    </footer>
  );
}

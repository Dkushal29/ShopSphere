import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const signOut = () => {
    setOpen(false);
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link className="brand" to="/" aria-label="ShopSphere Home">
          Shop<span>Sphere</span>
          <span className="dot" aria-hidden="true" />
        </Link>

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/products" onClick={() => setOpen(false)}>Products</NavLink>
          {user?.role === "admin" && (
            <NavLink to="/admin" onClick={() => setOpen(false)}>Admin</NavLink>
          )}
          {user ? (
            <>
              <NavLink to="/orders" onClick={() => setOpen(false)}>Orders</NavLink>
              <button className="link-btn" onClick={signOut}>Logout</button>
            </>
          ) : (
            <NavLink to="/login" onClick={() => setOpen(false)}>Login</NavLink>
          )}
        </nav>

        <div className="nav-actions">
          {user && (
            <Link className="icon-btn" to="/profile" title="Profile">
              <User size={20} />
            </Link>
          )}
          <Link className="cart-btn" to="/cart" title="Cart">
            <ShoppingBag size={20} />
            <span>{count}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

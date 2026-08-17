import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();
  const items = cart.items || [];

  if (!items.length) {
    return <main className="section"><div className="container empty"><h1>Your cart is empty.</h1><p>Add something you love and come back here.</p><Link className="btn primary" to="/products">Browse products</Link></div></main>;
  }

  const checkout = () => {
    const token = localStorage.getItem("shopsphere_token");
    if (!token) {
      toast("Please sign in to checkout");
      navigate("/login", { state: { from: "/checkout" } });
    } else {
      navigate("/checkout");
    }
  };

  return (
    <main className="section">
      <div className="container">
        <div className="page-heading"><p className="eyebrow">YOUR BAG</p><h1>Shopping cart</h1></div>
        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => {
              const product = item.product;
              const id = product._id;
              return (
                <div className="cart-item" key={id}>
                  <img src={product.image} alt={product.name} />
                  <div className="cart-item-main">
                    <Link to={`/products/${id}`}><h3>{product.name}</h3></Link>
                    <span>₹{item.price.toLocaleString("en-IN")}</span>
                    <div className="cart-controls">
                      <div className="quantity">
                        <button onClick={() => updateQuantity(id, Math.max(1, item.quantity - 1))}><Minus size={15} /></button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(id, item.quantity + 1).catch((e) => toast.error(e.response?.data?.message || "Unable to update"))}><Plus size={15} /></button>
                      </div>
                      <button
                        className="delete-btn"
                        onClick={async () => {
                          try {
                            await removeFromCart(id);
                            toast.success(`Removed ${product.name} from cart`);
                          } catch (err) {
                            toast.error(err.response?.data?.message || "Failed to remove item");
                          }
                        }}
                      >
                        <Trash2 size={17} /> Remove
                      </button>
                    </div>
                  </div>
                  <strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
                </div>
              );
            })}
          </div>
          <aside className="summary">
            <p className="eyebrow">ORDER SUMMARY</p>
            <div><span>Subtotal</span><strong>₹{cart.total?.toLocaleString("en-IN")}</strong></div>
            <div><span>Delivery</span><strong>Free</strong></div>
            <hr />
            <div className="total"><span>Total</span><strong>₹{cart.total?.toLocaleString("en-IN")}</strong></div>
            <button className="btn primary wide" onClick={checkout}>Proceed to checkout</button>
          </aside>
        </div>
      </div>
    </main>
  );
}

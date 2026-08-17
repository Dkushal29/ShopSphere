import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import api from "../services/api";
import toast from "react-hot-toast";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", phone: "", street: "", city: "", state: "", postalCode: "", country: "India"
  });
  const [submitting, setSubmitting] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { data } = await api.post("/orders", {
        shippingAddress: form,
        paymentMethod: "Mock Payment"
      });
      await clearCart();
      navigate(`/order-success/${data.order._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to place order");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="section">
      <div className="container checkout-grid">
        <div>
          <div className="page-heading"><p className="eyebrow">CHECKOUT</p><h1>Delivery details</h1></div>
          <form className="form form-grid" onSubmit={submit}>
            <label>Full name<input required name="name" value={form.name} onChange={update} /></label>
            <label>Phone<input required name="phone" value={form.phone} onChange={update} /></label>
            <label className="span-2">Street address<input required name="street" value={form.street} onChange={update} /></label>
            <label>City<input required name="city" value={form.city} onChange={update} /></label>
            <label>State<input required name="state" value={form.state} onChange={update} /></label>
            <label>Postal code<input required name="postalCode" value={form.postalCode} onChange={update} /></label>
            <label>Country<input required name="country" value={form.country} onChange={update} /></label>
            <div className="span-2 mock-payment">
              <strong>Payment</strong>
              <span>Mock Payment — no real charge will be made.</span>
            </div>
            <button disabled={submitting || !cart.items?.length} className="btn primary span-2 wide">
              {submitting ? "Placing order..." : "Place order"}
            </button>
          </form>
        </div>
        <aside className="summary">
          <p className="eyebrow">ORDER SUMMARY</p>
          {(cart.items || []).map((item) => (
            <div key={item.product._id}><span>{item.product.name} × {item.quantity}</span><strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong></div>
          ))}
          <hr />
          <div className="total"><span>Total</span><strong>₹{cart.total?.toLocaleString("en-IN")}</strong></div>
        </aside>
      </div>
    </main>
  );
}

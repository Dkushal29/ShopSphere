import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get(`/orders/${id}`)
      .then(({ data }) => setOrder(data.order))
      .catch((err) => setError(err.response?.data?.message || "Order not found"));
  }, [id]);

  if (error) {
    return (
      <main className="section">
        <div className="container empty">
          <h1>Order not found</h1>
          <p>{error}</p>
          <Link className="btn primary" to="/orders">View all orders</Link>
        </div>
      </main>
    );
  }

  if (!order) return <Loader />;

  return (
    <main className="section">
      <div className="container">
        <div className="page-heading"><p className="eyebrow">ORDER #{order._id.slice(-8).toUpperCase()}</p><h1>Order details</h1></div>
        <div className="order-detail-layout">
          <div>
            <div className="order-status-box"><span>Status</span><strong className={`status ${order.orderStatus.toLowerCase()}`}>{order.orderStatus}</strong></div>
            {order.items.map((item) => (
              <div className="cart-item" key={item.product}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-main"><h3>{item.name}</h3><span>₹{item.price.toLocaleString("en-IN")} × {item.quantity}</span></div>
                <strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
              </div>
            ))}
          </div>
          <aside className="summary">
            <p className="eyebrow">DELIVERY</p>
            <p>{order.shippingAddress.name}</p>
            <p>{order.shippingAddress.street}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}</p>
            <p>{order.shippingAddress.country}</p>
            <hr />
            <div className="total"><span>Total</span><strong>₹{order.totalAmount.toLocaleString("en-IN")}</strong></div>
            <Link className="btn ghost wide" to="/orders">Back to orders</Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

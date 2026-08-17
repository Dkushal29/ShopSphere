import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/Loader";

export default function Orders() {
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    api.get("/orders/my-orders")
      .then(({ data }) => setOrders(data.orders || []))
      .catch(() => setOrders([]));
  }, []);

  if (!orders) return <Loader />;

  return (
    <main className="section">
      <div className="container">
        <div className="page-heading"><p className="eyebrow">ACCOUNT</p><h1>My orders</h1></div>
        {!orders.length ? <div className="empty"><h3>No orders yet.</h3><Link className="btn primary" to="/products">Start shopping</Link></div> : (
          <div className="orders-list">
            {orders.map((order) => (
              <Link to={`/orders/${order._id}`} className="order-card" key={order._id}>
                <div>
                  <span className="eyebrow">ORDER #{order._id.slice(-8).toUpperCase()}</span>
                  <h3>{new Date(order.createdAt).toLocaleDateString("en-IN")}</h3>
                </div>
                <div><span className={`status ${order.orderStatus.toLowerCase()}`}>{order.orderStatus}</span><strong>₹{order.totalAmount.toLocaleString("en-IN")}</strong></div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

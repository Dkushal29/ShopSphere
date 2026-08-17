import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IndianRupee, Package, ShoppingCart, Users, Plus, ArrowRight } from "lucide-react";
import api from "../../services/api";
import Loader from "../../components/Loader";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get("/admin/dashboard"),
      api.get("/admin/orders")
    ])
      .then(([statsRes, ordersRes]) => {
        setStats(statsRes.data.stats);
        setRecentOrders((ordersRes.data.orders || []).slice(0, 5));
      })
      .catch(() => {
        setStats({ products: 0, orders: 0, customers: 0, revenue: 0 });
        setRecentOrders([]);
      });
  }, []);

  if (!stats) return <Loader />;

  const cards = [
    { label: "Total Revenue", value: `₹${stats.revenue.toLocaleString("en-IN")}`, icon: IndianRupee, note: "Gross sales value" },
    { label: "Total Orders", value: stats.orders, icon: ShoppingCart, note: "Lifetime orders placed" },
    { label: "Active Products", value: stats.products, icon: Package, note: "Live catalog items" },
    { label: "Registered Customers", value: stats.customers, icon: Users, note: "Active buyer accounts" }
  ];

  return (
    <>
      <div className="admin-header">
        <div>
          <p className="eyebrow">OPERATIONS DASHBOARD</p>
          <h1>Store Overview</h1>
        </div>
        <Link className="btn primary" to="/admin/products/new">
          <Plus size={16} /> Add Product
        </Link>
      </div>

      <div className="stat-grid">
        {cards.map(({ label, value, icon: Icon, note }) => (
          <div className="stat-card" key={label}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>{label}</span>
              <Icon size={20} />
            </div>
            <strong>{value}</strong>
            <small style={{ color: "var(--muted)", fontSize: "11px" }}>{note}</small>
          </div>
        ))}
      </div>

      <div className="admin-panel">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <div>
            <p className="eyebrow">RECENT TRANSACTIONS</p>
            <h2>Latest Customer Orders</h2>
          </div>
          <Link to="/admin/orders" className="text-link">
            View all orders <ArrowRight size={15} />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p style={{ color: "var(--muted)", margin: "20px 0" }}>No customer orders placed yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order Ref</th>
                  <th>Customer</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o._id}>
                    <td><strong>#{o._id.slice(-8).toUpperCase()}</strong></td>
                    <td>
                      {o.user?.name || "Guest"}
                      <small>{o.user?.email || "No email"}</small>
                    </td>
                    <td>₹{o.totalAmount.toLocaleString("en-IN")}</td>
                    <td>
                      <span className={`status ${o.orderStatus.toLowerCase()}`}>
                        {o.orderStatus}
                      </span>
                    </td>
                    <td>{new Date(o.createdAt).toLocaleDateString("en-IN")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

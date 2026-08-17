import { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";

const statuses = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const load = () => api.get("/admin/orders").then(({ data }) => setOrders(data.orders || [])).catch(() => setOrders([]));
  useEffect(() => { load(); }, []);

  const update = async (id, status) => {
    try {
      await api.put(`/admin/orders/${id}/status`, { status });
      load();
      toast.success("Order updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  return (
    <>
      <div className="admin-header"><div><p className="eyebrow">OPERATIONS</p><h1>Orders</h1></div></div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>
            {orders.map(o => (
              <tr key={o._id}>
                <td>#{o._id.slice(-8).toUpperCase()}</td>
                <td>{o.user?.name}<small>{o.user?.email}</small></td>
                <td>₹{o.totalAmount.toLocaleString("en-IN")}</td>
                <td><select value={o.orderStatus} onChange={e => update(o._id, e.target.value)}>{statuses.map(s => <option key={s}>{s}</option>)}</select></td>
                <td>{new Date(o.createdAt).toLocaleDateString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Edit3, Plus, Trash2, Search } from "lucide-react";
import api from "../../services/api";
import toast from "react-hot-toast";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const load = () => api.get("/products").then(({ data }) => setProducts(data.products || [])).catch(() => setProducts([]));
  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success("Product deleted successfully");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  const filtered = products.filter(
    (p) =>
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="admin-header">
        <div>
          <p className="eyebrow">INVENTORY MANAGEMENT</p>
          <h1>Product Catalog</h1>
        </div>
        <Link className="btn primary" to="/admin/products/new">
          <Plus size={18} /> Add new product
        </Link>
      </div>

      <div style={{ marginBottom: "20px", maxWidth: "420px" }}>
        <div className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter products by title or category..."
            aria-label="Filter products"
          />
        </div>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product Details</th>
              <th>Category</th>
              <th>Unit Price</th>
              <th>Inventory Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p._id}>
                <td>
                  <div className="table-product">
                    <img src={p.image} alt={p.name} />
                    <div>
                      <strong style={{ display: "block" }}>{p.name}</strong>
                      <small>⭐ {(p.rating ?? 0).toFixed(1)} ({p.numReviews ?? 0} reviews)</small>
                    </div>
                  </div>
                </td>
                <td>{p.category?.name || "General"}</td>
                <td><strong>₹{p.price.toLocaleString("en-IN")}</strong></td>
                <td>
                  <span
                    className={`status ${p.stock === 0 ? "cancelled" : p.stock <= 5 ? "pending" : "confirmed"}`}
                    style={{ fontSize: "11px" }}
                  >
                    {p.stock === 0 ? "Out of Stock" : p.stock <= 5 ? `Low (${p.stock})` : `${p.stock} units`}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    <Link to={`/admin/products/${p._id}/edit`} title="Edit Product" aria-label="Edit">
                      <Edit3 size={17} />
                    </Link>
                    <button onClick={() => remove(p._id)} title="Delete Product" aria-label="Delete">
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

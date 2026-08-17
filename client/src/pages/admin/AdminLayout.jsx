import { Link, NavLink, Outlet } from "react-router-dom";
import { BarChart3, Boxes, ClipboardList, LayoutDashboard, Tags } from "lucide-react";

export default function AdminLayout() {
  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="brand" to="/admin">Shop<span>Sphere</span></Link>
        <p className="eyebrow">ADMIN</p>
        <nav>
          <NavLink end to="/admin"><LayoutDashboard size={17} /> Dashboard</NavLink>
          <NavLink to="/admin/products"><Boxes size={17} /> Products</NavLink>
          <NavLink to="/admin/categories"><Tags size={17} /> Categories</NavLink>
          <NavLink to="/admin/orders"><ClipboardList size={17} /> Orders</NavLink>
        </nav>
      </aside>
      <section className="admin-content"><Outlet /></section>
    </main>
  );
}

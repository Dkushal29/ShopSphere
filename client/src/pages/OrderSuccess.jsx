import { Link, useParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

export default function OrderSuccess() {
  const { id } = useParams();
  return (
    <main className="section">
      <div className="container success">
        <CheckCircle2 size={70} />
        <p className="eyebrow">ORDER CONFIRMED</p>
        <h1>Thank you for your order.</h1>
        <p>Your order <strong>#{id ? id.slice(-8).toUpperCase() : ""}</strong> has been placed successfully.</p>
        <div className="hero-actions">
          <Link className="btn primary" to="/orders">View my orders</Link>
          <Link className="btn ghost" to="/products">Continue shopping</Link>
        </div>
      </div>
    </main>
  );
}

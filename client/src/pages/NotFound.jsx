import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="section">
      <div className="container empty" style={{ minHeight: "55vh", display: "grid", placeContent: "center", textAlign: "center" }}>
        <p className="eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: "6px", margin: "0 auto 12px" }}>
          <Compass size={14} /> 404 ERROR
        </p>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", margin: "0 0 12px" }}>Page Not Found</h1>
        <p style={{ maxWidth: "480px", margin: "0 auto 28px", color: "var(--muted)", fontSize: "16px", lineHeight: "1.6" }}>
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <Link className="btn primary" to="/">
            <ArrowLeft size={16} /> Return to Homepage
          </Link>
          <Link className="btn ghost" to="/products">
            Browse Catalog
          </Link>
        </div>
      </div>
    </main>
  );
}

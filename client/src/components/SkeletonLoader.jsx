import React from "react";

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="product-grid" aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton-image" />
          <div className="skeleton-content">
            <div className="skeleton skeleton-text" style={{ width: "40%", height: "10px" }} />
            <div className="skeleton skeleton-text" style={{ width: "85%", height: "16px" }} />
            <div className="skeleton skeleton-text" style={{ width: "60%", height: "14px" }} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
              <div className="skeleton skeleton-text" style={{ width: "45%", height: "20px" }} />
              <div className="skeleton skeleton-text" style={{ width: "25%", height: "20px" }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="skeleton-detail-grid" aria-busy="true" aria-label="Loading product details">
      <div className="skeleton" style={{ width: "100%", aspectRatio: "1 / 1.05", borderRadius: "16px" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div className="skeleton skeleton-text" style={{ width: "30%", height: "12px" }} />
        <div className="skeleton skeleton-text" style={{ width: "90%", height: "36px" }} />
        <div className="skeleton skeleton-text" style={{ width: "40%", height: "28px" }} />
        <div className="skeleton skeleton-text" style={{ width: "100%", height: "14px" }} />
        <div className="skeleton skeleton-text" style={{ width: "95%", height: "14px" }} />
        <div className="skeleton skeleton-text" style={{ width: "70%", height: "14px" }} />
        <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
          <div className="skeleton" style={{ width: "120px", height: "48px", borderRadius: "8px" }} />
          <div className="skeleton" style={{ flex: 1, height: "48px", borderRadius: "8px" }} />
        </div>
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5, cols = 5 }) {
  return (
    <div style={{ display: "grid", gap: "12px" }} aria-busy="true" aria-label="Loading table data">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="skeleton"
          style={{ height: "48px", width: "100%", borderRadius: "8px" }}
        />
      ))}
    </div>
  );
}

export default ProductGridSkeleton;

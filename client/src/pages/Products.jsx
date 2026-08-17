import { useEffect, useState } from "react";
import { Search, SlidersHorizontal, X, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/SkeletonLoader";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    totalCount: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false
  });

  const search = params.get("search") || "";
  const category = params.get("category") || "";
  const sort = params.get("sort") || "";
  const page = parseInt(params.get("page") || "1", 10);

  useEffect(() => {
    api.get("/categories")
      .then(({ data }) => setCategories(data.categories || []))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    const query = new URLSearchParams();
    if (search) query.set("search", search);
    if (category) query.set("category", category);
    if (sort) query.set("sort", sort);
    query.set("page", page.toString());
    query.set("limit", "12");

    api.get(`/products?${query.toString()}`)
      .then(({ data }) => {
        setProducts(data.products || []);
        if (data.pagination) {
          setPagination(data.pagination);
        } else {
          setPagination({
            page: 1,
            limit: 12,
            totalCount: data.products?.length || 0,
            totalPages: 1,
            hasNextPage: false,
            hasPrevPage: false
          });
        }
      })
      .catch(() => {
        setProducts([]);
        setPagination({ page: 1, limit: 12, totalCount: 0, totalPages: 1, hasNextPage: false, hasPrevPage: false });
      })
      .finally(() => setLoading(false));
  }, [search, category, sort, page]);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    // Reset to page 1 whenever filters change
    if (key !== "page") {
      next.delete("page");
    }
    setParams(next);
  };

  const goToPage = (newPage) => {
    const next = new URLSearchParams(params);
    if (newPage > 1) next.set("page", newPage.toString());
    else next.delete("page");
    setParams(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearAll = () => {
    setParams(new URLSearchParams());
  };

  const hasFilters = Boolean(search || category || sort || page > 1);
  const activeCategoryName = categories.find((c) => c._id === category)?.name;

  return (
    <main className="section">
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">THE COMPLETE CATALOG</p>
          <h1>Discover Products</h1>
          <p>Explore curated essentials, smart electronics, fashion, and lifestyle goods.</p>
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: "flex", gap: "8px", overflowX: "auto", paddingBottom: "16px", marginBottom: "8px" }}>
          <button
            type="button"
            className="btn"
            style={{
              minHeight: "36px",
              padding: "0 14px",
              fontSize: "13px",
              background: !category ? "var(--ink)" : "var(--paper)",
              color: !category ? "#ffffff" : "var(--ink)",
              borderColor: !category ? "var(--ink)" : "var(--line)",
              whiteSpace: "nowrap"
            }}
            onClick={() => update("category", "")}
          >
            All Items
          </button>
          {categories.map((c) => (
            <button
              key={c._id}
              type="button"
              className="btn"
              style={{
                minHeight: "36px",
                padding: "0 14px",
                fontSize: "13px",
                background: category === c._id ? "var(--ink)" : "var(--paper)",
                color: category === c._id ? "#ffffff" : "var(--ink)",
                borderColor: category === c._id ? "var(--ink)" : "var(--line)",
                whiteSpace: "nowrap"
              }}
              onClick={() => update("category", category === c._id ? "" : c._id)}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="filters">
          <div className="search-box">
            <Search size={18} />
            <input
              value={search}
              onChange={(e) => update("search", e.target.value)}
              placeholder="Search by name or keyword..."
              aria-label="Search catalog"
            />
            {search && (
              <button
                type="button"
                onClick={() => update("search", "")}
                style={{ color: "var(--muted)", padding: "4px" }}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <select
            value={category}
            onChange={(e) => update("category", e.target.value)}
            aria-label="Filter by category"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => update("sort", e.target.value)}
            aria-label="Sort products"
          >
            <option value="">Sort by: Featured</option>
            <option value="newest">Newest Arrivals</option>
            <option value="rating">Top Rated First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {/* Results Header & Active Filters Bar */}
        <div className="results-line">
          <span>
            <SlidersHorizontal size={15} /> Showing {products.length} of {pagination.totalCount || products.length} products
            {activeCategoryName && <strong> · {activeCategoryName}</strong>}
            {pagination.totalPages > 1 && <span> (Page {pagination.page} of {pagination.totalPages})</span>}
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                color: "#994500",
                fontSize: "13px",
                fontWeight: "600"
              }}
            >
              <RotateCcw size={13} /> Reset filters
            </button>
          )}
        </div>

        {loading ? (
          <ProductGridSkeleton count={12} />
        ) : products.length > 0 ? (
          <>
            <div className="product-grid">
              {products.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>

            {/* Pagination Controls */}
            {pagination.totalPages > 1 && (
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", marginTop: "40px" }}>
                <button
                  type="button"
                  className="btn"
                  disabled={!pagination.hasPrevPage}
                  onClick={() => goToPage(pagination.page - 1)}
                  style={{ minHeight: "40px", padding: "0 14px" }}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={16} /> Previous
                </button>

                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pNum) => (
                  <button
                    key={pNum}
                    type="button"
                    className="btn"
                    style={{
                      minWidth: "40px",
                      minHeight: "40px",
                      padding: "0 8px",
                      background: pagination.page === pNum ? "var(--ink)" : "var(--paper)",
                      color: pagination.page === pNum ? "#ffffff" : "var(--ink)",
                      borderColor: pagination.page === pNum ? "var(--ink)" : "var(--line)"
                    }}
                    onClick={() => goToPage(pNum)}
                  >
                    {pNum}
                  </button>
                ))}

                <button
                  type="button"
                  className="btn"
                  disabled={!pagination.hasNextPage}
                  onClick={() => goToPage(pagination.page + 1)}
                  style={{ minHeight: "40px", padding: "0 14px" }}
                  aria-label="Next page"
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty">
            <h3>No products found</h3>
            <p>We couldn't find any products matching your current criteria.</p>
            {hasFilters && (
              <button type="button" className="btn primary" onClick={clearAll}>
                <RotateCcw size={16} /> Reset all filters
              </button>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

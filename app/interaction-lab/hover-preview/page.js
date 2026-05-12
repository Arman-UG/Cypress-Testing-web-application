"use client";

import { useRef, useState } from "react";

const products = [
  {
    id: 1,
    name: "iPhone 15",
    price: "₹79,999",
    category: "Smartphone",
    rating: 4.8,
    reviews: 2341,
    badge: "Best Seller",
    description: "Latest Apple flagship with Dynamic Island, 48MP camera, and A16 Bionic chip.",
  },
  {
    id: 2,
    name: "MacBook Pro",
    price: "₹1,49,999",
    category: "Laptop",
    rating: 4.9,
    reviews: 876,
    badge: "Pro Pick",
    description: "M3 Pro chip, 18-hour battery life, and a stunning Liquid Retina XDR display.",
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: "₹3,999",
    category: "Peripheral",
    rating: 4.6,
    reviews: 5120,
    badge: "Top Rated",
    description: "25K DPI optical sensor, 8 programmable buttons, and per-key RGB lighting.",
  },
];

function StarRating({ rating }) {
  return (
    <div style={{ display: "flex", gap: "2px", alignItems: "center" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            color: star <= Math.round(rating) ? "#f59e0b" : "#d1d5db",
            fontSize: "14px",
          }}
        >
          ★
        </span>
      ))}
      <span style={{ fontSize: "12px", color: "#94a3b8", marginLeft: "4px" }}>
        ({rating})
      </span>
    </div>
  );
}

function ProductCard({ product, onQuickView }) {
  const [showPreview, setShowPreview] = useState(false);
  const enterTimeout = useRef(null);
  // Tracks whether mouse is over card OR preview
  const isInsideZone = useRef(false);

  const handleZoneEnter = () => {
    isInsideZone.current = true;
    enterTimeout.current = setTimeout(() => {
      setShowPreview(true);
    }, 700);
  };

  const handleZoneLeave = () => {
    isInsideZone.current = false;
    clearTimeout(enterTimeout.current);
    // Small delay so moving between card ↔ preview doesn't flicker
    setTimeout(() => {
      if (!isInsideZone.current) {
        setShowPreview(false);
      }
    }, 80);
  };

  return (
    // Shared hover zone wraps BOTH the card and the preview
    <div
      data-testid={`hover-zone-${product.id}`}
      onMouseEnter={handleZoneEnter}
      onMouseLeave={handleZoneLeave}
      style={{ position: "relative", width: "240px" }}
    >
      {/* ── Product Card ── */}
      <div
        data-testid={`product-${product.id}`}
        style={{
          width: "100%",
          padding: "20px",
          border: `1px solid ${showPreview ? "#6366f1" : "#e2e8f0"}`,
          borderRadius: "12px",
          cursor: "pointer",
          background: showPreview ? "#fafafa" : "#fff",
          boxShadow: showPreview
            ? "0 8px 24px rgba(99,102,241,0.12)"
            : "0 2px 8px rgba(0,0,0,0.05)",
          transition: "all 0.2s ease",
          boxSizing: "border-box",
        }}
      >
        {/* Badge */}
        <span
          data-testid={`product-badge-${product.id}`}
          style={{
            display: "inline-block",
            padding: "2px 8px",
            background: "#ede9fe",
            color: "#6d28d9",
            borderRadius: "20px",
            fontSize: "11px",
            fontWeight: 700,
            marginBottom: "10px",
          }}
        >
          {product.badge}
        </span>

        <h2
          data-testid={`product-name-${product.id}`}
          style={{ margin: "0 0 6px", fontSize: "17px", color: "#0f172a" }}
        >
          {product.name}
        </h2>

        <p
          data-testid={`product-price-${product.id}`}
          style={{ margin: "0 0 8px", fontWeight: 700, fontSize: "16px", color: "#6366f1" }}
        >
          {product.price}
        </p>

        <StarRating rating={product.rating} />

        <p
          style={{
            margin: "10px 0 0",
            fontSize: "12px",
            color: "#94a3b8",
          }}
        >
          Hover to preview
        </p>
      </div>

      {/* ── Preview Card — rendered INSIDE the shared zone ── */}
      {showPreview && (
        <div
          data-testid="preview-card"
          data-preview-product-id={product.id}
          style={{
            position: "absolute",
            top: 0,
            left: "calc(100% + 16px)",
            width: "300px",
            padding: "22px",
            border: "1px solid #e0e7ff",
            borderRadius: "14px",
            background: "#fff",
            boxShadow: "0 16px 40px rgba(99,102,241,0.15)",
            zIndex: 100,
            animation: "fadeSlideIn 0.18s ease forwards",
          }}
        >
          {/* Header */}
          <div style={{ marginBottom: "14px" }}>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "#a5b4fc",
              }}
            >
              {product.category}
            </span>
            <h3
              data-testid="preview-name"
              style={{ margin: "4px 0 2px", fontSize: "20px", color: "#0f172a" }}
            >
              {product.name}
            </h3>
            <p
              data-testid="preview-price"
              style={{ margin: 0, fontSize: "18px", fontWeight: 800, color: "#6366f1" }}
            >
              {product.price}
            </p>
          </div>

          {/* Rating */}
          <div
            data-testid="preview-rating"
            style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}
          >
            <StarRating rating={product.rating} />
            <span style={{ fontSize: "12px", color: "#64748b" }}>
              {product.reviews.toLocaleString()} reviews
            </span>
          </div>

          {/* Description */}
          <p
            data-testid="preview-description"
            style={{
              margin: "0 0 18px",
              fontSize: "13px",
              color: "#475569",
              lineHeight: "1.6",
            }}
          >
            {product.description}
          </p>

          {/* Actions */}
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              data-testid="quick-view-btn"
              onClick={() => onQuickView(product)}
              style={{
                flex: 1,
                padding: "10px",
                background: "#6366f1",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Quick View
            </button>
            <button
              data-testid="add-to-cart-btn"
              style={{
                flex: 1,
                padding: "10px",
                background: "#f1f5f9",
                color: "#334155",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateX(-6px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

export default function HoverPreviewPage() {
  const [lastQuickViewed, setLastQuickViewed] = useState(null);
  const [activePreviewId, setActivePreviewId] = useState(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "48px 60px",
        fontFamily: "'Segoe UI', sans-serif",
        background: "#f8fafc",
      }}
    >
      <h1 style={{ fontSize: "26px", color: "#0f172a", marginBottom: "6px" }}>
        Hover Preview Lab
      </h1>
      <p style={{ color: "#2f343b", marginBottom: "48px", fontSize: "14px" }}>
        Hover a card for 700ms — then move onto the preview to interact with it.
      </p>

      {/* Product Grid */}
      <div
        data-testid="product-grid"
        style={{ display: "flex", gap: "32px", flexWrap: "wrap" }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={(p) => setLastQuickViewed(p)}
          />
        ))}
      </div>

      {/* Quick View Result — useful for Cypress assertions */}
      {lastQuickViewed && (
        <div
          data-testid="quick-view-result"
          style={{
            marginTop: "48px",
            padding: "16px 20px",
            background: "#f0fdf4",
            border: "1px solid #86efac",
            borderRadius: "10px",
            color: "#15803d",
            fontSize: "14px",
            fontWeight: 600,
            width: "fit-content",
          }}
        >
          ✓ Quick View triggered for:{" "}
          <span data-testid="quick-view-product-name">{lastQuickViewed.name}</span>
        </div>
      )}

      {/* Info */}
      <div style={{ marginTop: "48px", color: "#252a30", fontSize: "13px" }}>
        <p>Hover a product card for 700ms to trigger a delayed preview overlay.</p>
        <p>You can move your mouse onto the preview card and interact with its buttons.</p>
        <p>Moving the mouse away from the entire zone dismisses the preview.</p>
      </div>
    </div>
  );
}
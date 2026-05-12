"use client";

import { useEffect, useState } from "react";

const INITIAL_ITEMS = [
  { id: 1, name: "Wireless Headphones", price: 2500 },
  { id: 2, name: "Phone Case", price: 1200 },
  { id: 3, name: "USB-C Cable", price: 800 },
  { id: 4, name: "Screen Protector", price: 500 },
];

const DISCOUNT_AMOUNT = 1000;

export default function CouponEnginePage() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [cartTotal, setCartTotal] = useState(
    INITIAL_ITEMS.reduce((sum, i) => sum + i.price, 0)
  );

  const [couponInput, setCouponInput] = useState("");
  const [generatedCoupon, setGeneratedCoupon] = useState("");
  const [discountedPrice, setDiscountedPrice] = useState(cartTotal);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" | "error" | "info"
  const [expired, setExpired] = useState(false);
  const [timer, setTimer] = useState(20);
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponHistory, setCouponHistory] = useState([]);
  const [attemptCount, setAttemptCount] = useState(0);

  // Recalculate cart total when items change
  useEffect(() => {
    const total = items.reduce((sum, i) => sum + i.price, 0);
    setCartTotal(total);
    setDiscountedPrice(total);
    setCouponApplied(false);
    setGeneratedCoupon("");
    setExpired(false);
    setTimer(20);
    setMessage("");
  }, [items]);

  // Coupon Expiry Timer — keeps running even after applied
  useEffect(() => {
    if (!generatedCoupon || expired) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setExpired(true);
          setMessage("Coupon expired. Generate a new one.");
          setMessageType("error");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [generatedCoupon, expired]);

  // Generate Random Coupon
  const generateCoupon = () => {
    const randomCode = `SAVE${Math.floor(Math.random() * 10000)}`;
    setGeneratedCoupon(randomCode);
    setExpired(false);
    setTimer(20);
    setCouponApplied(false);
    setDiscountedPrice(cartTotal);
    setMessage("New coupon generated. Use it before it expires!");
    setMessageType("info");
    setAttemptCount(0);
  };

  // Remove Item from Cart
  const removeItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  // Apply Coupon
  const applyCoupon = () => {
    const attempt = {
      code: couponInput,
      time: new Date().toLocaleTimeString(),
    };

    setAttemptCount((c) => c + 1);

    if (couponApplied) {
      const msg = "Coupon already applied.";
      setMessage(msg);
      setMessageType("error");
      setCouponHistory((prev) => [
        { ...attempt, result: "already_applied" },
        ...prev,
      ]);
      return;
    }

    if (expired) {
      const msg = "Coupon expired. Generate a new coupon.";
      setMessage(msg);
      setMessageType("error");
      setCouponHistory((prev) => [
        { ...attempt, result: "expired" },
        ...prev,
      ]);
      return;
    }

    if (!generatedCoupon) {
      const msg = "No coupon generated yet.";
      setMessage(msg);
      setMessageType("error");
      setCouponHistory((prev) => [
        { ...attempt, result: "no_coupon" },
        ...prev,
      ]);
      return;
    }

    if (couponInput.trim() !== generatedCoupon) {
      const msg = "Invalid coupon code.";
      setMessage(msg);
      setMessageType("error");
      setCouponHistory((prev) => [
        { ...attempt, result: "invalid" },
        ...prev,
      ]);
      return;
    }

    // Valid — Apply Discount
    const discounted = cartTotal - DISCOUNT_AMOUNT;
    setDiscountedPrice(discounted);
    setCouponApplied(true);
    const msg = `Coupon applied! You saved ₹${DISCOUNT_AMOUNT}.`;
    setMessage(msg);
    setMessageType("success");
    setCouponHistory((prev) => [
      { ...attempt, result: "success" },
      ...prev,
    ]);
  };

  const timerColor =
    timer > 10 ? "#16a34a" : timer > 5 ? "#d97706" : "#dc2626";

  const statusColors = {
    success: { bg: "#f0fdf4", border: "#86efac", text: "#15803d" },
    error:   { bg: "#fef2f2", border: "#fca5a5", text: "#b91c1c" },
    info:    { bg: "#eff6ff", border: "#93c5fd", text: "#1d4ed8" },
    "":      { bg: "#f9fafb", border: "#e5e7eb", text: "#374151" },
  };

  const statusStyle = statusColors[messageType] || statusColors[""];

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "'Segoe UI', sans-serif",
        background: "#f8fafc",
        display: "flex",
        flexDirection: "column",
        gap: "28px",
        maxWidth: "640px",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "26px", color: "#1e293b" }}>
        🛒 Coupon Engine Lab
      </h1>

      {/* ── Cart Items ── */}
      <section>
        <h2 style={{ fontSize: "16px", color: "#475569", marginBottom: "10px" }}>
          Cart Items
        </h2>
        <div
          data-testid="cart-items"
          style={{
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            overflow: "hidden",
            background: "#fff",
          }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              data-testid={`cart-item-${item.id}`}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 16px",
                borderBottom: "1px solid #f1f5f9",
              }}
            >
              <span data-testid={`item-name-${item.id}`} style={{ fontSize: "15px" }}>
                {item.name}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <span
                  data-testid={`item-price-${item.id}`}
                  style={{ fontWeight: 600, color: "#0f172a" }}
                >
                  ₹{item.price}
                </span>
                <button
                  data-testid={`remove-item-${item.id}`}
                  onClick={() => removeItem(item.id)}
                  style={{
                    background: "none",
                    border: "1px solid #fca5a5",
                    color: "#dc2626",
                    borderRadius: "6px",
                    padding: "2px 8px",
                    cursor: "pointer",
                    fontSize: "12px",
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Cart Summary ── */}
      <section
        data-testid="cart-summary"
        style={{
          background: "#fff",
          border: "1px solid #e2e8f0",
          borderRadius: "10px",
          padding: "20px",
        }}
      >
        <h2 style={{ fontSize: "16px", color: "#475569", marginBottom: "12px" }}>
          Cart Summary
        </h2>

        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
          <span style={{ color: "#64748b" }}>Original Price</span>
          <span data-testid="original-price" style={{ fontWeight: 600 }}>
            ₹{cartTotal}
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
          <span style={{ color: "#64748b" }}>Discount</span>
          <span
            data-testid="discount-amount"
            style={{ fontWeight: 600, color: "#16a34a" }}
          >
            - ₹{cartTotal - discountedPrice}
          </span>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #f1f5f9", margin: "12px 0" }} />

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: "18px", fontWeight: 700, color: "#0f172a" }}>
            Final Price
          </span>
          <span
            data-testid="final-price"
            style={{ fontSize: "22px", fontWeight: 800, color: "#0f172a" }}
          >
            ₹{discountedPrice}
          </span>
        </div>
      </section>

      {/* ── Generate Coupon ── */}
      <button
        onClick={generateCoupon}
        data-testid="generate-coupon-btn"
        style={{
          padding: "12px 24px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          fontSize: "15px",
          fontWeight: 600,
          cursor: "pointer",
          width: "fit-content",
        }}
      >
        Generate Coupon
      </button>

      {/* ── Coupon Display ── */}
      {generatedCoupon && (
        <div
          data-testid="generated-coupon"
          style={{
            background: "#fff",
            border: `2px dashed ${expired ? "#fca5a5" : "#93c5fd"}`,
            borderRadius: "10px",
            padding: "16px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <p style={{ margin: "0 0 4px", fontSize: "13px", color: "#64748b" }}>
              Coupon Code
            </p>
            <p
              data-testid="coupon-code-text"
              style={{
                margin: 0,
                fontSize: "22px",
                fontWeight: 800,
                letterSpacing: "2px",
                color: expired ? "#94a3b8" : "#0f172a",
                textDecoration: expired ? "line-through" : "none",
              }}
            >
              {generatedCoupon}
            </p>
          </div>

          <div style={{ textAlign: "right" }}>
            {/* Coupon status badge */}
            <span
              data-testid="coupon-status-badge"
              style={{
                display: "inline-block",
                padding: "3px 10px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: 700,
                background: couponApplied
                  ? "#dcfce7"
                  : expired
                  ? "#fee2e2"
                  : "#dbeafe",
                color: couponApplied
                  ? "#15803d"
                  : expired
                  ? "#b91c1c"
                  : "#1d4ed8",
                marginBottom: "6px",
              }}
            >
              {couponApplied ? "✓ APPLIED" : expired ? "EXPIRED" : "ACTIVE"}
            </span>

            {/* Timer — always shown while coupon exists */}
            <p
              data-testid="coupon-timer"
              style={{
                margin: 0,
                fontSize: "13px",
                color: expired ? "#94a3b8" : timerColor,
                fontWeight: 600,
              }}
            >
              {expired ? "Expired" : `Expires in: ${timer}s`}
            </p>
          </div>
        </div>
      )}

      {/* ── Apply Coupon ── */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Enter Coupon Code"
          value={couponInput}
          onChange={(e) => setCouponInput(e.target.value)}
          data-testid="coupon-input"
          style={{
            flex: 1,
            padding: "12px 14px",
            border: "1px solid #cbd5e1",
            borderRadius: "8px",
            fontSize: "15px",
            outline: "none",
          }}
        />
        <button
          onClick={applyCoupon}
          data-testid="apply-coupon-btn"
          style={{
            padding: "12px 20px",
            background: "#0f172a",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Apply
        </button>
      </div>

      {/* ── Status Message ── */}
      <div
        data-testid="status-box"
        style={{
          padding: "14px 18px",
          borderRadius: "8px",
          border: `1px solid ${statusStyle.border}`,
          background: statusStyle.bg,
          color: statusStyle.text,
          fontSize: "14px",
          fontWeight: 500,
          minHeight: "44px",
        }}
      >
        {message || "Status messages will appear here."}
      </div>

      {/* ── Attempt Counter ── */}
      <p
        data-testid="attempt-count"
        style={{ margin: 0, fontSize: "13px", color: "#94a3b8" }}
      >
        Apply Attempts: <strong>{attemptCount}</strong>
      </p>

      {/* ── Coupon History Log ── */}
      {couponHistory.length > 0 && (
        <section>
          <h2 style={{ fontSize: "15px", color: "#475569", marginBottom: "10px" }}>
            Coupon Attempt History
          </h2>
          <div
            data-testid="coupon-history"
            style={{
              background: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            {couponHistory.map((entry, idx) => (
              <div
                key={idx}
                data-testid={`history-entry-${idx}`}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "10px 16px",
                  borderBottom: "1px solid #f1f5f9",
                  fontSize: "13px",
                }}
              >
                <span style={{ fontFamily: "monospace", fontWeight: 600 }}>
                  {entry.code || "(empty)"}
                </span>
                <span style={{ color: "#64748b" }}>{entry.time}</span>
                <span
                  data-testid={`history-result-${idx}`}
                  style={{
                    fontWeight: 700,
                    color:
                      entry.result === "success"
                        ? "#16a34a"
                        : entry.result === "expired"
                        ? "#d97706"
                        : "#dc2626",
                  }}
                >
                  {entry.result.replace(/_/g, " ").toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
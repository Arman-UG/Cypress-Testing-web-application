"use client";

import { useEffect, useState } from "react";

export default function StockUpdatesPage() {

  const [stock, setStock]
    = useState(10);

  const [message, setMessage]
    = useState("");

  const [purchased, setPurchased]
    = useState(0);

  // Simulate Live Stock Reduction
  useEffect(() => {

    const interval = setInterval(() => {

      setStock((prev) => {

        if (prev <= 0) {

          clearInterval(interval);

          return 0;
        }

        return prev - 1;
      });

    }, 3000);

    return () => clearInterval(interval);

  }, []);

  // Buy Product
  const handlePurchase = () => {

    if (stock <= 0) {

      setMessage(
        "Product out of stock."
      );

      return;
    }

    setPurchased((prev) =>
      prev + 1
    );

    setStock((prev) =>
      prev - 1
    );

    setMessage(
      "Product purchased successfully."
    );
  };

  return (

    <div
      style={{
        minHeight:"100vh",
        background:
          "linear-gradient(135deg,#eef2ff,#f8fafc)",
        padding:"40px 20px",
        fontFamily:"Arial, sans-serif",
        display:"flex",
        flexDirection:"column",
        alignItems:"center",
        gap:"30px"
      }}
    >

      <div
        style={{
          width:"750px",
          background:"white",
          padding:"35px",
          borderRadius:"24px",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.12)",
          border:"1px solid #e5e7eb",
          display:"flex",
          flexDirection:"column",
          gap:"22px"
        }}
      >

        <div
          style={{
            textAlign:"center"
          }}
        >

          <h1
            style={{
              margin:"0",
              color:"#111827",
              fontSize:"32px"
            }}
          >
            Live Stock Updates Lab
          </h1>

          <p
            style={{
              marginTop:"10px",
              color:"#6b7280",
              lineHeight:"1.6",
              fontSize:"15px"
            }}
          >
            Practice Cypress testing
            with realtime stock updates,
            dynamic inventory changes,
            auto-refreshing UI,
            and disabled state handling.
          </p>

        </div>

        <div
          data-testid="testing-guide"
          style={{
            background:"#f3f4f6",
            borderLeft:
              "4px solid #4f46e5",
            padding:"16px",
            borderRadius:"12px",
            color:"#374151",
            fontSize:"14px",
            lineHeight:"1.8"
          }}
        >

          <div
            style={{
              fontWeight:"bold",
              marginBottom:"8px",
              color:"#111827"
            }}
          >
            What You Have To Test
          </div>

          <div>
            • Live stock updates
          </div>

          <div>
            • Auto inventory reduction
          </div>

          <div>
            • Dynamic UI rendering
          </div>

          <div>
            • Low stock warning state
          </div>

          <div>
            • Out of stock handling
          </div>

          <div>
            • Disabled button validation
          </div>

          <div>
            • Purchase counter updates
          </div>

        </div>

      </div>

      {/* Product Card */}

      <div
        style={{
          width:"750px",
          background:"white",
          borderRadius:"20px",
          padding:"30px",
          display:"flex",
          flexDirection:"column",
          gap:"16px",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.08)",
          border:"1px solid #e5e7eb"
        }}
      >

        <h2
          style={{
            margin:"0",
            color:"#111827",
            fontSize:"30px"
          }}
        >
          iPhone 15 Pro
        </h2>

        <p
          style={{
            margin:"0",
            color:"#4f46e5",
            fontSize:"24px",
            fontWeight:"700"
          }}
        >
          ₹1,29,999
        </p>

        {/* Live Stock */}

        <p
          data-testid="live-stock"

          style={{
            margin:"0",
            fontSize:"30px",
            fontWeight:"700",
            color:
              stock <= 2
                ? "#dc2626"
                : "#16a34a"
          }}
        >

          Stock Left:
          {" "}
          {stock}

        </p>

        {/* Warning */}

        {stock <= 2 && stock > 0 && (

          <div
            style={{
              padding:"14px",
              borderRadius:"14px",
              background:"#fef2f2",
              border:
                "1px solid #fecaca",
              color:"#b91c1c",
              fontWeight:"700"
            }}
          >

            Hurry! Limited stock remaining.

          </div>

        )}

        {/* Out Of Stock */}

        {stock === 0 && (

          <div
            style={{
              padding:"16px",
              borderRadius:"14px",
              background:"#111827",
              color:"white",
              fontWeight:"700",
              textAlign:"center",
              fontSize:"18px"
            }}
          >

            Out Of Stock

          </div>

        )}

      </div>

      {/* Buy Button */}

      <div
        style={{
          width:"750px"
        }}
      >

        <button
          onClick={handlePurchase}

          disabled={stock === 0}

          data-testid="buy-btn"

          style={{
            width:"100%",
            padding:"14px",
            border:"none",
            borderRadius:"12px",

            background:
              stock === 0
                ? "#9ca3af"
                : "#4f46e5",

            color:"white",
            fontSize:"16px",
            fontWeight:"bold",

            cursor:
              stock === 0
                ? "not-allowed"
                : "pointer"
          }}
        >

          {stock === 0
            ? "Unavailable"
            : "Buy Now"}

        </button>

      </div>

      {/* Purchase Count */}

      <div
        data-testid="purchase-count"

        style={{
          width:"750px",
          padding:"22px",
          borderRadius:"18px",
          border:"1px solid #c7d2fe",
          background:"#eef2ff",
          color:"#3730a3",
          fontWeight:"700",
          fontSize:"18px",
          textAlign:"center",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.06)"
        }}
      >

        Successful Purchases:
        {" "}
        {purchased}

      </div>

      {/* Status */}

      <div
        data-testid="status-box"

        style={{
          width:"750px",
          padding:"22px",
          borderRadius:"18px",
          border:"1px solid #d1d5db",
          background:"#f9fafb",
          color:"#374151",
          fontWeight:"600",
          lineHeight:"1.7",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.06)"
        }}
      >

        {message || "Waiting for stock updates..."}

      </div>

      {/* Explanation */}

      <div
        style={{
          width:"750px",
          background:"white",
          borderRadius:"20px",
          padding:"28px",
          display:"flex",
          flexDirection:"column",
          gap:"14px",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.08)",
          border:"1px solid #e5e7eb"
        }}
      >

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Stock decreases automatically
          every 3 seconds to simulate
          live inventory updates.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Buy button disables
          automatically when
          stock reaches zero.
        </p>

      </div>

    </div>
  );
}
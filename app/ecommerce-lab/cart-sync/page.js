"use client";

import { useEffect, useState } from "react";

export default function CartSyncPage() {

  const [frontendCart,
    setFrontendCart]
    = useState(1);

  const [backendStock,
    setBackendStock]
    = useState(5);

  const [message, setMessage]
    = useState("");

  // Add To Cart
  const addToCart = () => {

    setFrontendCart((prev) =>
      prev + 1
    );

    setMessage(
      "Frontend cart updated."
    );
  };

  // Simulate Backend Stock Change
  useEffect(() => {

    const timer =
      setTimeout(() => {

        setBackendStock(1);

        setMessage(
          "Backend inventory changed."
        );

      }, 5000);

    return () =>
      clearTimeout(timer);

  }, []);

  // Sync Validation
  const validateCart = () => {

    if (
      frontendCart >
      backendStock
    ) {

      setMessage(
        "Cart mismatch detected. Stock unavailable."
      );

    } else {

      setMessage(
        "Cart synchronized successfully."
      );
    }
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
            Cart Synchronization Lab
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
            with stale cart data,
            inventory synchronization,
            backend stock updates,
            and validation handling.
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
            • Cart synchronization
            validation
          </div>

          <div>
            • Frontend stale data
          </div>

          <div>
            • Backend stock updates
          </div>

          <div>
            • Inventory mismatch
            detection
          </div>

          <div>
            • Dynamic status messages
          </div>

          <div>
            • Cart quantity updates
          </div>

          <div>
            • Delayed backend changes
          </div>

        </div>

      </div>

      {/* Frontend Cart */}

      <div
        style={{
          width:"750px",
          background:"white",
          borderRadius:"20px",
          padding:"28px",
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
            color:"#111827"
          }}
        >
          Frontend Cart Quantity
        </h2>

        <p
          data-testid="frontend-cart"

          style={{
            margin:"0",
            fontSize:"36px",
            fontWeight:"700",
            color:"#4f46e5"
          }}
        >

          {frontendCart}

        </p>

      </div>

      {/* Backend Stock */}

      <div
        style={{
          width:"750px",
          background:"white",
          borderRadius:"20px",
          padding:"28px",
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
            color:"#111827"
          }}
        >
          Actual Backend Stock
        </h2>

        <p
          data-testid="backend-stock"

          style={{
            margin:"0",
            fontSize:"36px",
            fontWeight:"700",
            color:"#16a34a"
          }}
        >

          {backendStock}

        </p>

      </div>

      {/* Actions */}

      <div
        style={{
          width:"750px",
          display:"flex",
          gap:"16px",
          flexWrap:"wrap"
        }}
      >

        <button
          onClick={addToCart}

          data-testid="add-cart-btn"

          style={{
            flex:"1",
            minWidth:"240px",
            padding:"14px",
            border:"none",
            borderRadius:"12px",
            background:"#4f46e5",
            color:"white",
            fontSize:"16px",
            fontWeight:"bold",
            cursor:"pointer"
          }}
        >
          Add To Cart
        </button>

        <button
          onClick={validateCart}

          data-testid="sync-btn"

          style={{
            flex:"1",
            minWidth:"240px",
            padding:"14px",
            border:"none",
            borderRadius:"12px",
            background:"#16a34a",
            color:"white",
            fontSize:"16px",
            fontWeight:"bold",
            cursor:"pointer"
          }}
        >
          Validate Cart Sync
        </button>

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

        {message || "Waiting for cart actions..."}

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
          Backend inventory changes
          automatically after
          5 seconds.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Frontend cart data may
          become stale and out of
          sync with backend stock.
        </p>

      </div>

    </div>
  );
}
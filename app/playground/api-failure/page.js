"use client";

import { useState } from "react";

const fakeProducts = [
  "iPhone 15",
  "MacBook Pro",
  "Samsung TV",
  "Gaming Mouse",
  "Nike Shoes"
];

export default function ApiFailurePage() {

  const [products, setProducts]
    = useState([]);

  const [loading, setLoading]
    = useState(false);

  const [error, setError]
    = useState("");

  // Fake API Request
  const fetchProducts = async () => {

    setLoading(true);

    setError("");

    setProducts([]);

    // Fake network delay
    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    // Random success/failure
    const apiSuccess =
      Math.random() > 0.4;

    if (apiSuccess) {

      setProducts(fakeProducts);

    } else {

      setError(
        "500 Internal Server Error. Failed to fetch products."
      );
    }

    setLoading(false);
  };

  return (

    <div
      style={{
        minHeight:"100vh",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        background:
          "linear-gradient(135deg,#eef2ff,#f8fafc)",
        padding:"20px",
        fontFamily:"Arial, sans-serif"
      }}
    >

      <div
        style={{
          width:"500px",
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
            API Failure Playground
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
            with API success, loading,
            retry, and failure scenarios.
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
            • API loading state
          </div>

          <div>
            • Random API failure
          </div>

          <div>
            • Retry functionality
          </div>

          <div>
            • Successful product fetch
          </div>

          <div>
            • Product card rendering
          </div>

          <div>
            • Error message validation
          </div>

          <div>
            • Disabled button behavior
          </div>

        </div>

        <button
          onClick={fetchProducts}
          disabled={loading}
          data-testid="fetch-products-btn"
          style={{
            width:"100%",
            padding:"14px",
            border:"none",
            borderRadius:"12px",
            background:
              loading
                ? "#9ca3af"
                : "#4f46e5",
            color:"white",
            fontSize:"16px",
            fontWeight:"bold",
            cursor:
              loading
                ? "not-allowed"
                : "pointer"
          }}
        >

          {loading
            ? "Fetching..."
            : "Fetch Products"}

        </button>

        {/* Loading State */}

        {loading && (

          <p
            data-testid="loading-text"
            style={{
              margin:"0",
              color:"#4f46e5",
              fontWeight:"600",
              textAlign:"center"
            }}
          >
            Loading products...
          </p>

        )}

        {/* Error State */}

        {error && (

          <div
            style={{
              padding:"18px",
              border:
                "1px solid #fecaca",
              background:"#fef2f2",
              borderRadius:"14px",
              width:"100%",
              display:"flex",
              flexDirection:"column",
              gap:"14px"
            }}
            data-testid="error-box"
          >

            <p
              style={{
                margin:"0",
                color:"#b91c1c",
                fontWeight:"500",
                lineHeight:"1.6"
              }}
            >
              {error}
            </p>

            <button
              onClick={fetchProducts}
              data-testid="retry-btn"
              style={{
                width:"100%",
                padding:"12px",
                border:"none",
                borderRadius:"10px",
                background:"#dc2626",
                color:"white",
                fontSize:"15px",
                fontWeight:"bold",
                cursor:"pointer"
              }}
            >
              Retry
            </button>

          </div>

        )}

        {/* Success State */}

        <div
          style={{
            width:"100%",
            display:"flex",
            flexDirection:"column",
            gap:"12px"
          }}
        >

          {products.map((product, index) => (

            <div
              key={index}
              data-testid="product-card"
              style={{
                padding:"16px",
                border:
                  "1px solid #d1d5db",
                borderRadius:"12px",
                background:"#f9fafb",
                color:"#111827",
                fontWeight:"500"
              }}
            >

              {product}

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}
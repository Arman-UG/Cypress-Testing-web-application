"use client";

import { useState } from "react";

const fakeProducts = [

  "iPhone 15",
  "MacBook Pro",
  "Gaming Mouse",
  "Samsung TV"

];

export default function RetryLogicPage() {

  const [loading, setLoading]
    = useState(false);

  const [products, setProducts]
    = useState([]);

  const [error, setError]
    = useState("");

  const [retryCount,
    setRetryCount]
    = useState(0);

  // Retry API Simulation
  const fetchProducts = async () => {

    setLoading(true);

    setError("");

    setProducts([]);

    setRetryCount(0);

    let success = false;

    let attempts = 0;

    while (
      !success &&
      attempts < 3
    ) {

      attempts++;

      setRetryCount(attempts);

      // Fake API Delay
      await new Promise((resolve) =>
        setTimeout(resolve, 2000)
      );

      // Random API Success
      const apiSuccess =
        Math.random() > 0.7;

      if (apiSuccess) {

        success = true;

        setProducts(fakeProducts);

      }
    }

    // Final Failure
    if (!success) {

      setError(
        "API failed after 3 retry attempts."
      );
    }

    setLoading(false);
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
          width:"700px",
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
            Retry Logic API Lab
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
            with retry logic,
            unstable APIs,
            async waiting,
            retry counters,
            and failure handling.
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
            • Retry logic behavior
          </div>

          <div>
            • API retry attempts
          </div>

          <div>
            • Loading states
          </div>

          <div>
            • Retry counter updates
          </div>

          <div>
            • Success after retries
          </div>

          <div>
            • Failure after max retries
          </div>

          <div>
            • Async timing handling
          </div>

        </div>

        <button
          onClick={fetchProducts}

          disabled={loading}

          data-testid="retry-fetch-btn"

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
            ? "Retrying API..."
            : "Fetch Products"}

        </button>

        {/* Retry Status */}

        {loading && (

          <div
            style={{
              padding:"16px",
              borderRadius:"14px",
              background:"#eef2ff",
              border:
                "1px solid #c7d2fe",
              color:"#3730a3",
              fontWeight:"600",
              textAlign:"center"
            }}
          >

            Retry Attempt:
            {" "}
            {retryCount}

          </div>

        )}

        {/* Error */}

        {error && (

          <div
            data-testid="error-box"

            style={{
              padding:"16px",
              borderRadius:"14px",
              background:"#fef2f2",
              border:
                "1px solid #fecaca",
              color:"#b91c1c",
              fontWeight:"600",
              textAlign:"center",
              lineHeight:"1.6"
            }}
          >

            {error}

          </div>

        )}

      </div>

      {/* Products */}

      <div
        style={{
          width:"700px",
          display:"flex",
          flexDirection:"column",
          gap:"18px"
        }}
      >

        {products.map((product,index) => (

          <div
            key={index}

            data-testid="product-card"

            style={{
              background:"white",
              borderRadius:"20px",
              padding:"22px",
              boxShadow:
                "0 8px 24px rgba(0,0,0,0.08)",
              border:"1px solid #e5e7eb",
              color:"#111827",
              fontWeight:"600",
              fontSize:"16px"
            }}
          >

            {product}

          </div>

        ))}

      </div>

    </div>
  );
}
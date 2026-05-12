"use client";

import { useState } from "react";

const products = [

  "iPhone 15",
  "MacBook Pro",
  "Gaming Mouse"

];

export default function ApiFailurePage() {

  const [loading, setLoading]
    = useState(false);

  const [productsData,
    setProductsData]
    = useState([]);

  const [error, setError]
    = useState("");

  // Simulate API Request
  const fetchProducts = async () => {

    setLoading(true);

    setError("");

    setProductsData([]);

    // Fake API Delay
    await new Promise((resolve) =>
      setTimeout(resolve, 3000)
    );

    // Random Failure
    const apiFailed =
      Math.random() > 0.5;

    if (apiFailed) {

      setError(
        "500 Internal Server Error. API crashed."
      );

    } else {

      setProductsData(products);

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
            API Failure Lab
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
            with unstable APIs,
            random backend failures,
            loading states,
            and error handling.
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
            • Random API failures
          </div>

          <div>
            • Loading state handling
          </div>

          <div>
            • Error message rendering
          </div>

          <div>
            • Successful API response
          </div>

          <div>
            • Product card rendering
          </div>

          <div>
            • Async wait handling
          </div>

          <div>
            • Unstable backend simulation
          </div>

        </div>

        <button
          onClick={fetchProducts}

          disabled={loading}

          data-testid="fetch-btn"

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

        {/* Loading */}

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
            API Request
            In Progress...
          </div>

        )}

        {/* Error */}

        {error && (

          <div
            data-testid="error-box"

            style={{
              padding:"20px",
              borderRadius:"16px",
              border:
                "1px solid #fecaca",
              background:"#fef2f2",
              color:"#b91c1c",
              fontWeight:"600",
              lineHeight:"1.7",
              textAlign:"center"
            }}
          >

            {error}

          </div>

        )}

      </div>

      {/* Products */}

      <div
        style={{
          width:"750px",
          display:"flex",
          flexDirection:"column",
          gap:"18px"
        }}
      >

        {productsData.map((product,index) => (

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

      {/* Info */}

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
          API randomly succeeds
          or fails on every request.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Simulates unstable backend
          systems and intermittent
          server crashes.
        </p>

      </div>

    </div>
  );
}
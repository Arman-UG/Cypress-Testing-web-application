"use client";

import { useState } from "react";

const fakeProducts = [

  "iPhone 15",
  "MacBook Pro",
  "Gaming Mouse",
  "Samsung TV",
  "Nike Shoes"

];

export default function SlowApiPage() {

  const [loading, setLoading]
    = useState(false);

  const [products, setProducts]
    = useState([]);

  // Simulate Slow API
  const fetchProducts = async () => {

    setLoading(true);

    setProducts([]);

    // Fake network delay
    await new Promise((resolve) =>
      setTimeout(resolve, 5000)
    );

    setProducts(fakeProducts);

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
          width:"650px",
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
            Slow API Lab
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
            with slow API responses,
            loading states,
            skeleton loaders,
            and async waiting.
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
            • Slow API handling
          </div>

          <div>
            • Loading states
          </div>

          <div>
            • Skeleton loader visibility
          </div>

          <div>
            • Async waiting behavior
          </div>

          <div>
            • Product rendering after
            API completion
          </div>

          <div>
            • Disabled button behavior
          </div>

          <div>
            • Retry timing strategies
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

      </div>

      {/* Skeleton Loader */}

      {loading && (

        <div
          style={{
            width:"650px",
            background:"white",
            borderRadius:"24px",
            padding:"30px",
            display:"flex",
            flexDirection:"column",
            gap:"18px",
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.12)",
            border:"1px solid #e5e7eb"
          }}
        >

          {[1,2,3,4].map((item) => (

            <div
              key={item}

              data-testid="skeleton-loader"

              style={{
                width:"100%",
                height:"65px",
                background:"#e5e7eb",
                borderRadius:"14px",
                animation:
                  "pulse 1s infinite"
              }}
            />

          ))}

          <p
            style={{
              margin:"0",
              textAlign:"center",
              color:"#6b7280",
              fontWeight:"600"
            }}
          >
            Slow API Response...
          </p>

        </div>

      )}

      {/* Products */}

      <div
        style={{
          width:"650px",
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
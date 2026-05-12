"use client";

import { useEffect, useState } from "react";

const initialProducts = [

  {
    id:1,
    name:"iPhone 15"
  },

  {
    id:2,
    name:"MacBook Pro"
  },

  {
    id:3,
    name:"Gaming Mouse"
  }

];

export default function DetachedElementsPage() {

  const [products, setProducts]
    = useState(initialProducts);

  const [refreshCount,
    setRefreshCount]
    = useState(0);

  // Simulate Re-render / DOM Replacement
  useEffect(() => {

    const interval =
      setInterval(() => {

        setProducts((prev) =>

          prev.map((product) => ({

            ...product,

            id:Math.random(),

          }))
        );

        setRefreshCount(
          (prev) => prev + 1
        );

      }, 4000);

    return () =>
      clearInterval(interval);

  }, []);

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
            Detached Elements Lab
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
            with detached elements,
            DOM re-rendering,
            stale references,
            and retry behavior.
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
            • Detached element issues
          </div>

          <div>
            • DOM re-render behavior
          </div>

          <div>
            • Stale element references
          </div>

          <div>
            • Retry strategies
          </div>

          <div>
            • Dynamic DOM replacement
          </div>

          <div>
            • Timing related failures
          </div>

          <div>
            • Stable selector usage
          </div>

        </div>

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

          DOM Refresh Count:
          {" "}
          {refreshCount}

        </div>

      </div>

      {/* Product Cards */}

      <div
        style={{
          width:"700px",
          display:"flex",
          flexDirection:"column",
          gap:"22px"
        }}
      >

        {products.map((product,index) => (

          <div
            key={product.id}

            data-testid="product-card"

            style={{
              background:"white",
              borderRadius:"20px",
              padding:"24px",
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
              {product.name}
            </h2>

            <button
              data-testid={
                `buy-btn-${index}`
              }

              style={{
                width:"100%",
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
              Buy Now
            </button>

          </div>

        ))}

      </div>

      {/* Info Section */}

      <div
        style={{
          width:"700px",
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
          Every 4 seconds
          the entire DOM re-renders.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Old element references
          become invalid and may
          cause detached element
          errors during automation.
        </p>

      </div>

    </div>
  );
}
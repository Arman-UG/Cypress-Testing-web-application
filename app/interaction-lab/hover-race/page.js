"use client";

import { useRef, useState } from "react";

const products = [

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
  },

  {
    id:4,
    name:"Samsung TV"
  }

];

export default function HoverRacePage() {

  const [activePreview,
    setActivePreview]
    = useState(null);

  const [message, setMessage]
    = useState("");

  const timeoutRef =
    useRef(null);

  // Hover Start
  const handleMouseEnter =
    (product) => {

      setMessage(
        `Hover started on ${product.name}`
      );

      // Prevent stale previews
      clearTimeout(
        timeoutRef.current
      );

      timeoutRef.current =
        setTimeout(() => {

          setActivePreview(
            product
          );

          setMessage(
            `Preview loaded for ${product.name}`
          );

        }, 800);
    };

  // Hover Leave
  const handleMouseLeave =
    () => {

      clearTimeout(
        timeoutRef.current
      );

      setActivePreview(null);

      setMessage(
        "Hover cancelled."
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
          width:"760px",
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
            Hover Race Condition Lab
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
            with delayed hover previews,
            async race conditions,
            timeout cleanup,
            and rapid UI interactions.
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
            • Rapid hover interactions
          </div>

          <div>
            • Delayed preview rendering
          </div>

          <div>
            • Timeout cleanup handling
          </div>

          <div>
            • Race condition prevention
          </div>

          <div>
            • Dynamic overlay rendering
          </div>

          <div>
            • Async UI behavior
          </div>

          <div>
            • Mouse enter and leave events
          </div>

        </div>

      </div>

      {/* Product List */}

      <div
        style={{
          width:"760px",
          display:"flex",
          gap:"22px",
          flexWrap:"wrap",
          justifyContent:"center"
        }}
      >

        {products.map((product) => (

          <div
            key={product.id}

            data-testid={
              `product-${product.id}`
            }

            onMouseEnter={() =>
              handleMouseEnter(
                product
              )
            }

            onMouseLeave={
              handleMouseLeave
            }

            style={{
              width:"230px",
              padding:"24px",

              border:
                "1px solid #e5e7eb",

              borderRadius:"20px",

              cursor:"pointer",

              background:"white",

              transition:"0.25s",

              boxShadow:
                "0 8px 24px rgba(0,0,0,0.06)",

              display:"flex",

              flexDirection:"column",

              gap:"12px"
            }}
          >

            <h3
              style={{
                margin:"0",
                color:"#111827",
                fontSize:"24px"
              }}
            >
              {product.name}
            </h3>

            <p
              style={{
                margin:"0",
                color:"#6b7280",
                lineHeight:"1.6",
                fontSize:"14px"
              }}
            >
              Hover rapidly between
              products to test
              race conditions.
            </p>

          </div>

        ))}

      </div>

      {/* Active Preview */}

      {activePreview && (

        <div
          data-testid="preview-overlay"

          style={{
            width:"760px",
            background:"white",
            padding:"30px",
            borderRadius:"22px",

            border:
              "1px solid #c7d2fe",

            boxShadow:
              "0px 14px 30px rgba(0,0,0,0.18)",

            display:"flex",
            flexDirection:"column",
            gap:"16px"
          }}
        >

          <h2
            style={{
              margin:"0",
              color:"#111827",
              fontSize:"30px"
            }}
          >
            {activePreview.name}
          </h2>

          <p
            style={{
              margin:"0",
              color:"#4f46e5",
              fontWeight:"600",
              lineHeight:"1.7"
            }}
          >
            Preview loaded successfully.
          </p>

        </div>

      )}

      {/* Status */}

      <div
        data-testid="status-box"

        style={{
          width:"760px",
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

        {message ||
          "Waiting for hover interaction..."}

      </div>

      {/* Explanation */}

      <div
        style={{
          width:"760px",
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
          Rapid hover movement
          can create interaction
          race conditions.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Timeout cleanup prevents
          stale previews from
          appearing unexpectedly.
        </p>

      </div>

    </div>
  );
}
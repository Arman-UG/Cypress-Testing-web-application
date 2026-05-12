"use client";

import { useState } from "react";

const products = [

  {
    id:1,
    name:"iPhone 15",
    price:"₹79,999"
  },

  {
    id:2,
    name:"MacBook Pro",
    price:"₹1,49,999"
  },

  {
    id:3,
    name:"Gaming Mouse",
    price:"₹3,999"
  }

];

export default function HoverStatesPage() {

  const [hoveredCard,
    setHoveredCard]
    = useState(null);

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
            Hover States Lab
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
            with hover interactions,
            dynamic overlays,
            hidden action buttons,
            and animated UI states.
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
            • Hover interactions
          </div>

          <div>
            • Hidden overlay rendering
          </div>

          <div>
            • Dynamic button visibility
          </div>

          <div>
            • Mouse enter and leave events
          </div>

          <div>
            • Animated UI transitions
          </div>

          <div>
            • Ecommerce hover states
          </div>

          <div>
            • Conditional DOM rendering
          </div>

        </div>

      </div>

      {/* Product Grid */}

      <div
        style={{
          width:"760px",
          display:"flex",
          gap:"25px",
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
              setHoveredCard(
                product.id
              )
            }

            onMouseLeave={() =>
              setHoveredCard(null)
            }

            style={{
              width:"230px",
              padding:"25px",
              borderRadius:"20px",
              position:"relative",
              transition:"0.3s ease",
              cursor:"pointer",

              transform:
                hoveredCard ===
                product.id
                  ? "scale(1.05)"
                  : "scale(1)",

              boxShadow:
                hoveredCard ===
                product.id
                  ? "0px 14px 30px rgba(0,0,0,0.15)"
                  : "0px 6px 18px rgba(0,0,0,0.06)",

              background:
                hoveredCard ===
                product.id
                  ? "#eef2ff"
                  : "white",

              border:
                hoveredCard ===
                product.id
                  ? "1px solid #c7d2fe"
                  : "1px solid #e5e7eb",

              display:"flex",
              flexDirection:"column",
              gap:"14px"
            }}
          >

            {/* Product Info */}

            <h2
              style={{
                margin:"0",
                color:"#111827",
                fontSize:"24px"
              }}
            >
              {product.name}
            </h2>

            <p
              style={{
                margin:"0",
                color:"#4f46e5",
                fontSize:"20px",
                fontWeight:"700"
              }}
            >
              {product.price}
            </p>

            {/* Hover Overlay */}

            {hoveredCard ===
              product.id && (

              <div
                data-testid={
                  `overlay-${product.id}`
                }

                style={{
                  marginTop:"10px",
                  display:"flex",
                  flexDirection:"column",
                  gap:"12px",
                  animation:
                    "fadeIn 0.3s"
                }}
              >

                <button
                  data-testid={
                    `cart-btn-${product.id}`
                  }

                  style={{
                    padding:"12px",
                    border:"none",
                    borderRadius:"10px",
                    background:"#4f46e5",
                    color:"white",
                    fontWeight:"700",
                    cursor:"pointer"
                  }}
                >

                  Add To Cart

                </button>

                <button
                  data-testid={
                    `wishlist-btn-${product.id}`
                  }

                  style={{
                    padding:"12px",
                    border:"none",
                    borderRadius:"10px",
                    background:"#111827",
                    color:"white",
                    fontWeight:"700",
                    cursor:"pointer"
                  }}
                >

                  Add To Wishlist

                </button>

              </div>

            )}

          </div>

        ))}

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
          Hover over product cards
          to reveal hidden action buttons.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Simulates modern ecommerce
          hover interactions and
          dynamic overlays.
        </p>

      </div>

    </div>
  );
}
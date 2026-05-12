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

export default function AnimatedHoverPage() {

  const [hoveredCard, setHoveredCard]
    = useState(null);

  return (

    <div
      style={{
        minHeight:"100vh",
        padding:"40px"
      }}
    >

      <h1>Animated Hover Lab</h1>

      {/* Product Grid */}

      <div
        style={{
          display:"flex",
          gap:"30px",
          marginTop:"50px",
          flexWrap:"wrap"
        }}
      >

        {products.map((product) => (

          <div
            key={product.id}
            data-testid={`card-${product.id}`}
            onMouseEnter={() =>
              setHoveredCard(product.id)
            }
            onMouseLeave={() =>
              setHoveredCard(null)
            }
            style={{
              width:"280px",
              height:"220px",
              padding:"25px",
              border:"1px solid #ccc",
              borderRadius:"12px",
              position:"relative",
              overflow:"hidden",
              cursor:"pointer",
              transition:
                "transform 0.4s ease, box-shadow 0.4s ease",
              transform:
                hoveredCard === product.id
                  ? "scale(1.05)"
                  : "scale(1)",
              boxShadow:
                hoveredCard === product.id
                  ? "0px 15px 30px rgba(0,0,0,0.25)"
                  : "0px 2px 8px rgba(0,0,0,0.1)",
              background:"white"
            }}
          >

            {/* Product Info */}

            <h2>
              {product.name}
            </h2>

            <p>
              {product.price}
            </p>

            {/* Animated Overlay */}

            <div
              data-testid={`overlay-${product.id}`}
              style={{
                position:"absolute",
                bottom:"0",
                left:"0",
                width:"100%",
                padding:"20px",
                background:"rgba(0,0,0,0.85)",
                color:"white",

                transform:
                  hoveredCard === product.id
                    ? "translateY(0%)"
                    : "translateY(100%)",

                opacity:
                  hoveredCard === product.id
                    ? 1
                    : 0,

                transition:
                  "all 0.4s ease"
              }}
            >

              <p>
                Quick product actions
              </p>

              <button
                data-testid={`buy-btn-${product.id}`}
                style={{
                  marginTop:"10px",
                  padding:"10px 15px",
                  cursor:"pointer"
                }}
              >

                Buy Now

              </button>

            </div>

          </div>

        ))}

      </div>

      {/* Explanation */}

      <div
        style={{
          marginTop:"70px"
        }}
      >

        <p>
          Hover cards to trigger
          animated overlays.
        </p>

        <p>
          Simulates modern animation-driven UI systems.
        </p>

      </div>

    </div>
  );
}
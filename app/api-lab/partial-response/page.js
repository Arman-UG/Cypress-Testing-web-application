"use client";

import { useState } from "react";

const apiResponses = [

  {
    id:1,
    name:"iPhone 15",
    price:"₹79,999",
    image:
      "https://picsum.photos/300/200?random=1"
  },

  {
    id:2,
    name:"MacBook Pro"
  },

  {
    id:3,
    price:"₹2,999"
  },

  {
    id:4,
    name:"Gaming Mouse",
    image:
      "https://picsum.photos/300/200?random=4"
  },

  {
    id:5
  }

];

export default function PartialResponsePage() {

  const [products, setProducts]
    = useState([]);

  const [loading, setLoading]
    = useState(false);

  // Simulate API Fetch
  const fetchProducts = async () => {

    setLoading(true);

    setProducts([]);

    // Fake API Delay
    await new Promise((resolve) =>
      setTimeout(resolve, 3000)
    );

    setProducts(apiResponses);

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
            Partial Response API Lab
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
            with incomplete API data,
            missing fields,
            fallback UI,
            and defensive rendering.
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
            • Partial API response
            handling
          </div>

          <div>
            • Missing image fallback
          </div>

          <div>
            • Missing product name
            fallback
          </div>

          <div>
            • Missing price fallback
          </div>

          <div>
            • Defensive UI rendering
          </div>

          <div>
            • Loading state handling
          </div>

          <div>
            • Product card validation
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

      {/* Loading */}

      {loading && (

        <div
          style={{
            width:"750px",
            background:"white",
            borderRadius:"20px",
            padding:"24px",
            boxShadow:
              "0 8px 24px rgba(0,0,0,0.08)",
            border:"1px solid #e5e7eb",
            textAlign:"center"
          }}
        >

          <p
            style={{
              margin:"0",
              color:"#6b7280",
              fontWeight:"600"
            }}
          >
            Fetching Partial
            API Response...
          </p>

        </div>

      )}

      {/* Products */}

      <div
        style={{
          width:"100%",
          maxWidth:"1200px",
          display:"grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(320px,1fr))",
          gap:"24px"
        }}
      >

        {products.map((product,index) => (

          <div
            key={index}

            data-testid="product-card"

            style={{
              background:"white",
              borderRadius:"20px",
              overflow:"hidden",
              boxShadow:
                "0 8px 24px rgba(0,0,0,0.08)",
              border:"1px solid #e5e7eb",
              minHeight:"420px",
              display:"flex",
              flexDirection:"column"
            }}
          >

            {/* Image */}

            {product.image ? (

              <img
                src={product.image}

                alt={
                  product.name
                  || "Unknown Product"
                }

                style={{
                  width:"100%",
                  height:"220px",
                  objectFit:"cover"
                }}
              />

            ) : (

              <div
                style={{
                  width:"100%",
                  height:"220px",
                  background:"#e5e7eb",
                  display:"flex",
                  justifyContent:"center",
                  alignItems:"center",
                  color:"#6b7280",
                  fontWeight:"600",
                  fontSize:"16px"
                }}
              >
                No Image Available
              </div>

            )}

            <div
              style={{
                padding:"22px",
                display:"flex",
                flexDirection:"column",
                gap:"14px",
                flex:"1"
              }}
            >

              {/* Product Name */}

              <h2
                style={{
                  margin:"0",
                  color:"#111827"
                }}
              >

                {product.name
                  || "Unknown Product"}

              </h2>

              {/* Product Price */}

              <p
                style={{
                  margin:"0",
                  color:"#6b7280",
                  fontWeight:"600",
                  fontSize:"16px"
                }}
              >

                {product.price
                  || "Price Unavailable"}

              </p>

              {/* Status */}

              <div
                style={{
                  marginTop:"auto",
                  padding:"12px",
                  borderRadius:"10px",
                  background:"#fff7ed",
                  border:
                    "1px solid #fdba74",
                  color:"#c2410c",
                  fontWeight:"600",
                  textAlign:"center"
                }}
              >
                Partial API Data
              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}
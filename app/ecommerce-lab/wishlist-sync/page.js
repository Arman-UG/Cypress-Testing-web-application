"use client";

import { useEffect, useState } from "react";

const products = [

  "iPhone 15",

  "MacBook Pro",

  "Gaming Mouse",

  "Samsung TV"

];

export default function WishlistSyncPage() {

  const [wishlist, setWishlist]
    = useState([]);

  const [message, setMessage]
    = useState("");

  // Initial Load
  useEffect(() => {

    const storedWishlist =
      JSON.parse(
        localStorage.getItem(
          "wishlist"
        )
      ) || [];

    setWishlist(
      storedWishlist
    );

  }, []);

  // Cross-Tab Synchronization
  useEffect(() => {

    const handleStorageChange =
      () => {

        const updatedWishlist =
          JSON.parse(
            localStorage.getItem(
              "wishlist"
            )
          ) || [];

        setWishlist(
          updatedWishlist
        );

        setMessage(
          "Wishlist synchronized across tabs."
        );
      };

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    return () => {

      window.removeEventListener(
        "storage",
        handleStorageChange
      );
    };

  }, []);

  // Add To Wishlist
  const addToWishlist =
    (product) => {

      // Prevent Duplicates
      if (
        wishlist.includes(product)
      ) {

        setMessage(
          "Product already in wishlist."
        );

        return;
      }

      const updatedWishlist = [

        ...wishlist,

        product

      ];

      localStorage.setItem(
        "wishlist",

        JSON.stringify(
          updatedWishlist
        )
      );

      setWishlist(
        updatedWishlist
      );

      setMessage(
        `${product} added to wishlist.`
      );
    };

  // Remove From Wishlist
  const removeFromWishlist =
    (product) => {

      const updatedWishlist =
        wishlist.filter(
          (item) =>
            item !== product
        );

      localStorage.setItem(
        "wishlist",

        JSON.stringify(
          updatedWishlist
        )
      );

      setWishlist(
        updatedWishlist
      );

      setMessage(
        `${product} removed from wishlist.`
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
            Wishlist Synchronization Lab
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
            with localStorage syncing,
            cross-tab communication,
            duplicate prevention,
            and realtime wishlist updates.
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
            • Wishlist synchronization
          </div>

          <div>
            • Cross-tab localStorage events
          </div>

          <div>
            • Add/remove wishlist items
          </div>

          <div>
            • Duplicate entry prevention
          </div>

          <div>
            • Dynamic UI rendering
          </div>

          <div>
            • localStorage persistence
          </div>

          <div>
            • Realtime wishlist updates
          </div>

        </div>

      </div>

      {/* Products */}

      <div
        style={{
          width:"760px",
          display:"flex",
          flexDirection:"column",
          gap:"18px"
        }}
      >

        {products.map(
          (product,index) => (

            <div
              key={index}
              style={{
                background:"white",
                padding:"22px",
                borderRadius:"18px",
                border:
                  "1px solid #e5e7eb",
                display:"flex",
                justifyContent:
                  "space-between",
                alignItems:"center",
                boxShadow:
                  "0 8px 24px rgba(0,0,0,0.06)"
              }}
            >

              <span
                style={{
                  fontSize:"18px",
                  fontWeight:"600",
                  color:"#111827"
                }}
              >
                {product}
              </span>

              <button
                onClick={() =>
                  addToWishlist(
                    product
                  )
                }

                data-testid={
                  `add-${index}`
                }

                style={{
                  padding:
                    "12px 18px",
                  border:"none",
                  borderRadius:"10px",
                  background:"#4f46e5",
                  color:"white",
                  fontWeight:"700",
                  cursor:"pointer"
                }}
              >

                Add To Wishlist

              </button>

            </div>

          )
        )}

      </div>

      {/* Wishlist */}

      <div
        style={{
          width:"760px"
        }}
      >

        <h2
          style={{
            color:"#111827",
            marginBottom:"20px"
          }}
        >
          Wishlist
        </h2>

        <div
          style={{
            display:"flex",
            flexDirection:"column",
            gap:"18px"
          }}
        >

          {wishlist.length === 0 && (

            <div
              style={{
                background:"white",
                padding:"24px",
                borderRadius:"18px",
                border:
                  "1px dashed #cbd5e1",
                textAlign:"center",
                color:"#6b7280",
                fontWeight:"600"
              }}
            >

              Wishlist is empty.

            </div>

          )}

          {wishlist.map(
            (item,index) => (

              <div
                key={index}

                data-testid={
                  `wishlist-${index}`
                }

                style={{
                  background:"#f9fafb",
                  padding:"22px",
                  borderRadius:"18px",
                  border:
                    "1px solid #d1d5db",
                  display:"flex",
                  justifyContent:
                    "space-between",
                  alignItems:"center",
                  boxShadow:
                    "0 8px 24px rgba(0,0,0,0.05)"
                }}
              >

                <span
                  style={{
                    fontSize:"17px",
                    fontWeight:"600",
                    color:"#111827"
                  }}
                >
                  {item}
                </span>

                <button
                  onClick={() =>
                    removeFromWishlist(
                      item
                    )
                  }

                  style={{
                    padding:
                      "10px 16px",
                    border:"none",
                    borderRadius:"10px",
                    background:"#dc2626",
                    color:"white",
                    fontWeight:"700",
                    cursor:"pointer"
                  }}
                >

                  Remove

                </button>

              </div>

            )
          )}

        </div>

      </div>

      {/* Status */}

      <div
        data-testid="message-box"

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
          "Waiting for wishlist activity..."}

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
          Wishlist synchronizes
          automatically across tabs
          using localStorage events.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Duplicate wishlist entries
          are prevented automatically.
        </p>

      </div>

    </div>
  );
}
"use client";

import { useState } from "react";

const menuData = {

  Electronics: [

    "iPhone",

    "MacBook",

    "Gaming Mouse"

  ],

  Fashion: [

    "T-Shirts",

    "Sneakers",

    "Jackets"

  ],

  Grocery: [

    "Vegetables",

    "Snacks",

    "Beverages"

  ]

};

export default function MegaMenuPage() {

  const [activeCategory,
    setActiveCategory]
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
            Mega Menu Lab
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
            with hover navigation,
            nested mega menus,
            dynamic dropdown rendering,
            and ecommerce menu interactions.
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
            • Hover-based navigation
          </div>

          <div>
            • Mega menu visibility
          </div>

          <div>
            • Nested submenu rendering
          </div>

          <div>
            • Mouse enter and leave events
          </div>

          <div>
            • Dynamic dropdown states
          </div>

          <div>
            • Conditional UI rendering
          </div>

          <div>
            • Ecommerce navigation behavior
          </div>

        </div>

      </div>

      {/* Navigation Bar */}

      <div
        style={{
          width:"760px",
          background:"white",
          borderRadius:"24px",
          padding:"40px",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.08)",
          border:"1px solid #e5e7eb",
          position:"relative"
        }}
      >

        <div
          style={{
            display:"flex",
            justifyContent:"center",
            gap:"30px",
            flexWrap:"wrap",
            position:"relative"
          }}
        >

          {Object.keys(menuData).map((category) => (

            <div
              key={category}

              onMouseEnter={() =>
                setActiveCategory(
                  category
                )
              }

              onMouseLeave={() =>
                setActiveCategory(
                  null
                )
              }

              style={{
                position:"relative"
              }}
            >

              {/* Main Category */}

              <div
                data-testid={
                  `category-${category}`
                }

                style={{
                  padding:"16px 24px",

                  border:
                    activeCategory ===
                    category
                      ? "1px solid #c7d2fe"
                      : "1px solid #d1d5db",

                  borderRadius:"14px",

                  cursor:"pointer",

                  background:
                    activeCategory ===
                    category
                      ? "#eef2ff"
                      : "white",

                  color:
                    activeCategory ===
                    category
                      ? "#3730a3"
                      : "#111827",

                  fontWeight:"700",

                  transition:"0.3s",

                  boxShadow:
                    activeCategory ===
                    category
                      ? "0 8px 20px rgba(79,70,229,0.15)"
                      : "0 4px 12px rgba(0,0,0,0.05)"
                }}
              >

                {category}

              </div>

              {/* Mega Menu */}

              {activeCategory ===
                category && (

                <div
                  data-testid={
                    `mega-menu-${category}`
                  }

                  style={{
                    position:"absolute",
                    top:"75px",
                    left:"0",

                    width:"320px",

                    padding:"24px",

                    border:
                      "1px solid #e5e7eb",

                    borderRadius:"20px",

                    background:"white",

                    boxShadow:
                      "0px 14px 30px rgba(0,0,0,0.18)",

                    zIndex:1000,

                    display:"flex",

                    flexDirection:"column",

                    gap:"16px"
                  }}
                >

                  <h3
                    style={{
                      margin:"0",
                      color:"#111827",
                      fontSize:"24px"
                    }}
                  >
                    {category}
                  </h3>

                  {menuData[
                    category
                  ].map((item,index) => (

                    <div
                      key={index}

                      data-testid={
                        `submenu-${item}`
                      }

                      style={{
                        padding:"14px",

                        border:
                          "1px solid #e5e7eb",

                        borderRadius:"12px",

                        cursor:"pointer",

                        transition:"0.2s",

                        background:"#f9fafb",

                        color:"#374151",

                        fontWeight:"600"
                      }}
                    >

                      {item}

                    </div>

                  ))}

                </div>

              )}

            </div>

          ))}

        </div>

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
          Hover categories to reveal
          nested mega menus dynamically.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Simulates advanced ecommerce
          navigation systems and
          hover-driven interactions.
        </p>

      </div>

    </div>
  );
}
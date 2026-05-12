"use client";

import Link from "next/link";

const sectionTitleStyle = {
  fontSize:"30px",
  fontWeight:"bold",
  color:"#111827",
  marginBottom:"20px"
};

const cardContainerStyle = {
  display:"flex",
  gap:"16px",
  flexWrap:"wrap"
};

const cardStyle = {
  minWidth:"220px",
  background:"white",
  border:"1px solid #e5e7eb",
  borderRadius:"18px",
  padding:"18px",
  boxShadow:"0 8px 24px rgba(0,0,0,0.08)",
  transition:"0.3s ease",
  cursor:"pointer",
  display:"flex",
  justifyContent:"center",
  alignItems:"center"
};

const linkStyle = {
  color:"#111827",
  textDecoration:"none",
  fontSize:"17px",
  fontWeight:"600",
  textAlign:"center",
  width:"100%"
};

export default function HomePage() {

  const sections = [

    {
      title:"Authentication Lab",

      items:[
        {
          name:"Login Page",
          href:"/login"
        }
      ]
    },

    {
      title:"Testing Playground",

      items:[

        {
          name:"Debounce Search",
          href:"/playground/debounce-search"
        },

        {
          name:"Infinite Scroll",
          href:"/playground/infinite-scroll"
        },

        {
          name:"Lazy Loading",
          href:"/playground/lazy-loading"
        },

        {
          name:"API Failure",
          href:"/playground/api-failure"
        },

        {
          name:"Session Expiry",
          href:"/playground/session-expiry"
        },

        {
          name:"File Upload",
          href:"/playground/file-upload"
        },

        {
          name:"Broken Images",
          href:"/playground/broken-images"
        }

      ]
    },

    {
      title:"DOM Lab",

      items:[

        {
          name:"Dynamic Selectors",
          href:"/DOM-lab/dynamic-selectors"
        },

        {
          name:"Hidden Elements",
          href:"/DOM-lab/hidden-elements"
        },

        {
          name:"Nested DOM",
          href:"/DOM-lab/nested-dom"
        },

        {
          name:"Duplicate Elements",
          href:"/DOM-lab/duplicate-elements"
        },

        {
          name:"Detached Elements",
          href:"/DOM-lab/detached-elements"
        },

        {
          name:"Virtualized DOM",
          href:"/DOM-lab/virtualized-dom"
        }

      ]
    },

    {
      title:"API Lab",

      items:[

        {
          name:"Slow API",
          href:"/api-lab/slow-api"
        },

        {
          name:"Partial Response API",
          href:"/api-lab/partial-response"
        },

        {
          name:"Retry Logic API",
          href:"/api-lab/retry-logic"
        },

        {
          name:"Unauthorized API",
          href:"/api-lab/unauthorized"
        },

        {
          name:"Rate Limited API",
          href:"/api-lab/rate-limit"
        },

        {
          name:"API Failure Simulation",
          href:"/api-lab/api-failure"
        },

        {
          name:"Stale Data",
          href:"/api-lab/stale-data"
        },

        {
          name:"WebSocket Updates",
          href:"/api-lab/websocket-updates"
        }

      ]
    },

    {
      title:"E-commerce Lab",

      items:[

        {
          name:"Cart Sync",
          href:"/ecommerce-lab/cart-sync"
        },

        {
          name:"Inventory Race Condition",
          href:"/ecommerce-lab/inventory-race"
        },

        {
          name:"Payment Failure",
          href:"/ecommerce-lab/payment-failure"
        },

        {
          name:"Checkout Flow",
          href:"/ecommerce-lab/checkout-flow"
        },

        {
          name:"Coupons",
          href:"/ecommerce-lab/coupon-engine"
        },

        {
          name:"Live Stock Updates",
          href:"/ecommerce-lab/stock-updates"
        },

        {
          name:"Multiple Tab Session",
          href:"/ecommerce-lab/multi-tab-session"
        },

        {
          name:"Order Tracking",
          href:"/ecommerce-lab/order-tracking"
        },

        {
          name:"Wish List Page",
          href:"/ecommerce-lab/wishlist-sync"
        }

      ]
    },

    {
      title:"Interaction Lab",

      items:[

        {
          name:"Hover States",
          href:"/interaction-lab/hover-states"
        },

        {
          name:"Delayed Tooltip",
          href:"/interaction-lab/delayed-tooltip"
        },

        {
          name:"Mega Menu",
          href:"/interaction-lab/mega-menu"
        },

        {
          name:"Hover Preview",
          href:"/interaction-lab/hover-preview"
        },

        {
          name:"Nested Hover",
          href:"/interaction-lab/nested-hover"
        },

        {
          name:"Animated Hover",
          href:"/interaction-lab/animated-hover"
        },

        {
          name:"Hover Race",
          href:"/interaction-lab/hover-race"
        }

      ]
    }

  ];

  return (

    <div
      style={{
        minHeight:"100vh",
        background:
          "linear-gradient(135deg,#eef2ff,#f8fafc)",
        padding:"40px 20px",
        fontFamily:"Arial, sans-serif",
        display:"flex",
        justifyContent:"center"
      }}
    >

      <div
        style={{
          width:"100%",
          maxWidth:"1450px",
          display:"flex",
          flexDirection:"column",
          gap:"45px"
        }}
      >

        {/* Hero Section */}

        <div
          style={{
            background:"white",
            padding:"40px",
            borderRadius:"28px",
            border:"1px solid #e5e7eb",
            boxShadow:
              "0 12px 35px rgba(0,0,0,0.10)"
          }}
        >

          <h1
            style={{
              margin:"0",
              fontSize:"46px",
              color:"#111827"
            }}
          >
            Cypress Testing Playground
          </h1>

          <p
            style={{
              marginTop:"18px",
              color:"#6b7280",
              lineHeight:"1.8",
              fontSize:"17px",
              maxWidth:"950px"
            }}
          >
            Advanced Cypress testing application
            built for practicing real-world
            frontend testing scenarios including
            DOM challenges, API instability,
            hover interactions, ecommerce flows,
            realtime updates, race conditions,
            authentication systems,
            and asynchronous UI behavior.
          </p>

          <div
            data-testid="home-guide"
            style={{
              marginTop:"28px",
              background:"#f3f4f6",
              borderLeft:"5px solid #4f46e5",
              padding:"20px",
              borderRadius:"14px",
              color:"#374151",
              lineHeight:"1.9",
              fontSize:"15px"
            }}
          >

            <div
              style={{
                fontWeight:"bold",
                marginBottom:"10px",
                color:"#111827"
              }}
            >
              Recommended Cypress Practice Areas
            </div>

            <div>
              • API interception and waits
            </div>

            <div>
              • Dynamic selectors and retries
            </div>

            <div>
              • Hover interactions
            </div>

            <div>
              • Delayed rendering
            </div>

            <div>
              • Realtime updates
            </div>

            <div>
              • localStorage and sessions
            </div>

            <div>
              • Infinite scrolling and lazy loading
            </div>

            <div>
              • Race conditions and async handling
            </div>

          </div>

        </div>

        {/* Sections */}

        {sections.map((section,index) => (

          <div
            key={index}
            style={{
              background:"white",
              padding:"32px",
              borderRadius:"26px",
              border:"1px solid #e5e7eb",
              boxShadow:
                "0 10px 28px rgba(0,0,0,0.08)"
            }}
          >

            <h2
              style={sectionTitleStyle}
            >
              {section.title}
            </h2>

            <div
              style={cardContainerStyle}
            >

              {section.items.map((item,idx) => (

                <div
                  key={idx}

                  style={cardStyle}

                  onMouseEnter={(e) => {

                    e.currentTarget.style.transform =
                      "translateY(-5px)";

                    e.currentTarget.style.boxShadow =
                      "0 14px 28px rgba(79,70,229,0.18)";

                    e.currentTarget.style.border =
                      "1px solid #c7d2fe";
                  }}

                  onMouseLeave={(e) => {

                    e.currentTarget.style.transform =
                      "translateY(0px)";

                    e.currentTarget.style.boxShadow =
                      "0 8px 24px rgba(0,0,0,0.08)";

                    e.currentTarget.style.border =
                      "1px solid #e5e7eb";
                  }}
                >

                  <Link
                    href={item.href}
                    style={linkStyle}
                  >

                    {item.name}

                  </Link>

                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}
"use client";

import { useEffect, useState } from "react";

export default function HiddenElementsPage() {

  const [showDelayedButton,
    setShowDelayedButton]
    = useState(false);

  const [showHoverButton,
    setShowHoverButton]
    = useState(false);

  // Delayed Element
  useEffect(() => {

    const timer =
      setTimeout(() => {

        setShowDelayedButton(true);

      }, 3000);

    return () =>
      clearTimeout(timer);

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
            Hidden Elements Lab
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
            with hidden elements,
            hover interactions,
            delayed rendering,
            and covered elements.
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
            • Hidden element handling
          </div>

          <div>
            • display:none behavior
          </div>

          <div>
            • visibility:hidden behavior
          </div>

          <div>
            • opacity:0 handling
          </div>

          <div>
            • Hover interactions
          </div>

          <div>
            • Delayed rendering
          </div>

          <div>
            • Covered element handling
          </div>

          <div>
            • Visibility assertions
          </div>

        </div>

      </div>

      {/* display:none */}

      <div
        style={{
          width:"650px",
          background:"white",
          borderRadius:"20px",
          padding:"28px",
          display:"flex",
          flexDirection:"column",
          gap:"16px",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.08)",
          border:"1px solid #e5e7eb"
        }}
      >

        <h3
          style={{
            margin:"0",
            color:"#111827"
          }}
        >
          display: none
        </h3>

        <button
          style={{
            display:"none"
          }}
        >
          Hidden Button
        </button>

        <p
          style={{
            margin:"0",
            color:"#6b7280"
          }}
        >
          Button exists in DOM
          but fully hidden.
        </p>

      </div>

      {/* visibility:hidden */}

      <div
        style={{
          width:"650px",
          background:"white",
          borderRadius:"20px",
          padding:"28px",
          display:"flex",
          flexDirection:"column",
          gap:"16px",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.08)",
          border:"1px solid #e5e7eb"
        }}
      >

        <h3
          style={{
            margin:"0",
            color:"#111827"
          }}
        >
          visibility: hidden
        </h3>

        <button
          style={{
            visibility:"hidden"
          }}
        >
          Invisible Button
        </button>

        <p
          style={{
            margin:"0",
            color:"#6b7280"
          }}
        >
          Space exists but
          button invisible.
        </p>

      </div>

      {/* opacity:0 */}

      <div
        style={{
          width:"650px",
          background:"white",
          borderRadius:"20px",
          padding:"28px",
          display:"flex",
          flexDirection:"column",
          gap:"16px",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.08)",
          border:"1px solid #e5e7eb"
        }}
      >

        <h3
          style={{
            margin:"0",
            color:"#111827"
          }}
        >
          opacity: 0
        </h3>

        <button
          style={{
            opacity:0
          }}
        >
          Opacity Hidden Button
        </button>

        <p
          style={{
            margin:"0",
            color:"#6b7280"
          }}
        >
          Element visually
          invisible.
        </p>

      </div>

      {/* Hover Reveal */}

      <div
        onMouseEnter={() =>
          setShowHoverButton(true)
        }

        onMouseLeave={() =>
          setShowHoverButton(false)
        }

        style={{
          width:"650px",
          background:"white",
          borderRadius:"20px",
          padding:"28px",
          display:"flex",
          flexDirection:"column",
          gap:"16px",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.08)",
          border:"1px solid #e5e7eb"
        }}
      >

        <h3
          style={{
            margin:"0",
            color:"#111827"
          }}
        >
          Hover Area
        </h3>

        <p
          style={{
            margin:"0",
            color:"#6b7280"
          }}
        >
          Hover here to reveal
          button.
        </p>

        {showHoverButton && (

          <button
            data-testid="hover-btn"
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
            Hover Button
          </button>

        )}

      </div>

      {/* Delayed Rendering */}

      <div
        style={{
          width:"650px",
          background:"white",
          borderRadius:"20px",
          padding:"28px",
          display:"flex",
          flexDirection:"column",
          gap:"16px",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.08)",
          border:"1px solid #e5e7eb"
        }}
      >

        <h3
          style={{
            margin:"0",
            color:"#111827"
          }}
        >
          Delayed Button
        </h3>

        {!showDelayedButton ? (

          <div
            style={{
              padding:"16px",
              borderRadius:"12px",
              background:"#f3f4f6",
              color:"#6b7280",
              textAlign:"center",
              fontWeight:"500"
            }}
          >
            Loading button...
          </div>

        ) : (

          <button
            data-testid="delayed-btn"
            style={{
              width:"100%",
              padding:"14px",
              border:"none",
              borderRadius:"12px",
              background:"#16a34a",
              color:"white",
              fontSize:"16px",
              fontWeight:"bold",
              cursor:"pointer"
            }}
          >
            Delayed Visible
            Button
          </button>

        )}

      </div>

      {/* Covered Element */}

      <div
        style={{
          width:"650px",
          background:"white",
          borderRadius:"20px",
          padding:"28px",
          display:"flex",
          flexDirection:"column",
          gap:"16px",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.08)",
          border:"1px solid #e5e7eb"
        }}
      >

        <h3
          style={{
            margin:"0",
            color:"#111827"
          }}
        >
          Covered Element
        </h3>

        <div
          style={{
            position:"relative",
            width:"100%",
            height:"100px"
          }}
        >

          <button
            style={{
              width:"100%",
              height:"100%",
              border:"none",
              borderRadius:"12px",
              background:"#4f46e5",
              color:"white",
              fontSize:"16px",
              fontWeight:"bold"
            }}
          >
            Covered Button
          </button>

          <div
            style={{
              position:"absolute",
              top:0,
              left:0,
              width:"100%",
              height:"100%",
              background:
                "rgba(0,0,0,0.5)",
              borderRadius:"12px"
            }}
          />

        </div>

      </div>

    </div>
  );
}
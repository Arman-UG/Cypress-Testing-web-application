"use client";

import { useRef, useState } from "react";

export default function DelayedTooltipPage() {

  const [showTooltip,
    setShowTooltip]
    = useState(false);

  const timeoutRef =
    useRef(null);

  // Hover Start
  const handleMouseEnter =
    () => {

      timeoutRef.current =
        setTimeout(() => {

          setShowTooltip(true);

        }, 500);
    };

  // Hover Leave
  const handleMouseLeave =
    () => {

      clearTimeout(
        timeoutRef.current
      );

      setShowTooltip(false);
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
            Delayed Tooltip Lab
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
            with delayed hover states,
            tooltip rendering,
            async UI timing,
            and mouse interaction events.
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
            • Delayed tooltip rendering
          </div>

          <div>
            • Hover timing behavior
          </div>

          <div>
            • Mouse enter and leave events
          </div>

          <div>
            • Conditional DOM rendering
          </div>

          <div>
            • Async UI updates
          </div>

          <div>
            • Tooltip visibility handling
          </div>

          <div>
            • Timeout cancellation logic
          </div>

        </div>

      </div>

      {/* Hover Target */}

      <div
        style={{
          width:"760px",
          background:"white",
          borderRadius:"24px",
          padding:"60px",
          display:"flex",
          justifyContent:"center",
          alignItems:"center",
          position:"relative",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.08)",
          border:"1px solid #e5e7eb"
        }}
      >

        <div
          style={{
            position:"relative",
            width:"fit-content"
          }}
        >

          <button
            data-testid="hover-target"

            onMouseEnter={
              handleMouseEnter
            }

            onMouseLeave={
              handleMouseLeave
            }

            style={{
              padding:"16px 32px",
              cursor:"pointer",
              border:"none",
              borderRadius:"14px",
              background:"#4f46e5",
              color:"white",
              fontSize:"16px",
              fontWeight:"700",
              transition:"0.3s",
              boxShadow:
                "0 8px 20px rgba(79,70,229,0.3)"
            }}
          >

            Hover Me

          </button>

          {/* Tooltip */}

          {showTooltip && (

            <div
              data-testid="tooltip"

              style={{
                position:"absolute",
                top:"75px",
                left:"50%",
                transform:
                  "translateX(-50%)",

                width:"280px",

                padding:"18px",

                border:
                  "1px solid #374151",

                borderRadius:"14px",

                background:"#111827",

                color:"white",

                boxShadow:
                  "0px 10px 25px rgba(0,0,0,0.25)",

                textAlign:"center",

                lineHeight:"1.6",

                fontWeight:"600",

                zIndex:"10"
              }}
            >

              Tooltip appeared
              after hovering
              for 500ms.

            </div>

          )}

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
          Tooltip appears only
          after hovering for 500ms.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Moving mouse away early
          prevents tooltip rendering.
        </p>

      </div>

    </div>
  );
}
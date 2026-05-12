"use client";

import { useEffect, useState } from "react";

export default function DynamicSelectorsPage() {

  const [showButton,
    setShowButton]
    = useState(false);

  const [dynamicId,
    setDynamicId]
    = useState("");

  const [dynamicClass,
    setDynamicClass]
    = useState("");

  // Delayed Rendering
  useEffect(() => {

    const timer =
      setTimeout(() => {

        setShowButton(true);

      }, 2000);

    return () =>
      clearTimeout(timer);

  }, []);

  // Dynamic ID & Class
  useEffect(() => {

    setDynamicId(
      `input-${Math.random()
        .toString(36)
        .substring(2, 8)}`
    );

    setDynamicClass(
      `btn-${Math.random()
        .toString(36)
        .substring(2, 8)}`
    );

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
          width:"600px",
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
            Dynamic Selectors Lab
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
            with dynamic IDs,
            random classes,
            duplicate elements,
            and delayed rendering.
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
            • Dynamic ID handling
          </div>

          <div>
            • Dynamic class selectors
          </div>

          <div>
            • Stable selectors using
            data-testid
          </div>

          <div>
            • Duplicate element
            handling
          </div>

          <div>
            • Delayed rendering
          </div>

          <div>
            • Waiting strategies
          </div>

          <div>
            • Selector reliability
          </div>

        </div>

      </div>

      {/* Dynamic Input */}

      <div
        style={{
          width:"600px",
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
          Dynamic ID Input
        </h3>

        <input
          id={dynamicId}
          type="text"
          placeholder="Dynamic Input"
          data-testid="stable-input"
          style={{
            padding:"14px",
            width:"100%",
            border:
              "1px solid #d1d5db",
            borderRadius:"12px",
            fontSize:"15px",
            outline:"none"
          }}
        />

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            fontSize:"14px"
          }}
        >
          Current ID:
          {" "}
          <strong>
            {dynamicId}
          </strong>
        </p>

      </div>

      {/* Dynamic Class */}

      <div
        style={{
          width:"600px",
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
          Random Class Button
        </h3>

        <button
          className={dynamicClass}
          data-testid="stable-button"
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
          Dynamic Class Button
        </button>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            fontSize:"14px"
          }}
        >
          Current Class:
          {" "}
          <strong>
            {dynamicClass}
          </strong>
        </p>

      </div>

      {/* Duplicate Buttons */}

      <div
        style={{
          width:"600px",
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
          Duplicate Elements
        </h3>

        <div
          style={{
            display:"flex",
            gap:"12px"
          }}
        >

          <button
            style={{
              flex:"1",
              padding:"12px",
              border:"none",
              borderRadius:"10px",
              background:"#6366f1",
              color:"white",
              cursor:"pointer"
            }}
          >
            Submit
          </button>

          <button
            style={{
              flex:"1",
              padding:"12px",
              border:"none",
              borderRadius:"10px",
              background:"#6366f1",
              color:"white",
              cursor:"pointer"
            }}
          >
            Submit
          </button>

          <button
            style={{
              flex:"1",
              padding:"12px",
              border:"none",
              borderRadius:"10px",
              background:"#6366f1",
              color:"white",
              cursor:"pointer"
            }}
          >
            Submit
          </button>

        </div>

      </div>

      {/* Delayed Rendering */}

      <div
        style={{
          width:"600px",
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
          Delayed Element
        </h3>

        {showButton ? (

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
            Delayed Button
          </button>

        ) : (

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
            Loading delayed
            element...
          </div>

        )}

      </div>

    </div>
  );
}
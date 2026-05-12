"use client";

import { useEffect, useState } from "react";

export default function StaleDataPage() {

  const [frontendPrice,
    setFrontendPrice]
    = useState("₹79,999");

  const [backendPrice,
    setBackendPrice]
    = useState("₹79,999");

  const [message, setMessage]
    = useState("");

  // Simulate Backend Data Change
  useEffect(() => {

    const timer =
      setTimeout(() => {

        setBackendPrice(
          "₹69,999"
        );

        setMessage(
          "Backend price updated, frontend still stale."
        );

      }, 5000);

    return () =>
      clearTimeout(timer);

  }, []);

  // Manual Refresh
  const refreshData = () => {

    setFrontendPrice(
      backendPrice
    );

    setMessage(
      "Frontend refreshed with latest backend data."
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
            Stale Data API Lab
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
            with stale frontend data,
            backend updates,
            manual refresh flows,
            and synchronization issues.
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
            • Stale frontend data
          </div>

          <div>
            • Backend data updates
          </div>

          <div>
            • Manual refresh handling
          </div>

          <div>
            • Data synchronization
          </div>

          <div>
            • Delayed backend changes
          </div>

          <div>
            • Status message updates
          </div>

          <div>
            • Frontend vs backend
            validation
          </div>

        </div>

      </div>

      {/* Frontend Data */}

      <div
        style={{
          width:"750px",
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

        <h2
          style={{
            margin:"0",
            color:"#111827"
          }}
        >
          Frontend Product Price
        </h2>

        <p
          data-testid="frontend-price"

          style={{
            margin:"0",
            fontSize:"32px",
            fontWeight:"700",
            color:"#4f46e5"
          }}
        >

          {frontendPrice}

        </p>

      </div>

      {/* Backend Data */}

      <div
        style={{
          width:"750px",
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

        <h2
          style={{
            margin:"0",
            color:"#111827"
          }}
        >
          Actual Backend Price
        </h2>

        <p
          data-testid="backend-price"

          style={{
            margin:"0",
            fontSize:"32px",
            fontWeight:"700",
            color:"#16a34a"
          }}
        >

          {backendPrice}

        </p>

      </div>

      {/* Refresh Button */}

      <div
        style={{
          width:"750px"
        }}
      >

        <button
          onClick={refreshData}

          data-testid="refresh-btn"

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

          Refresh Frontend Data

        </button>

      </div>

      {/* Status */}

      <div
        data-testid="status-box"

        style={{
          width:"750px",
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

        {message || "Waiting for backend updates..."}

      </div>

      {/* Explanation */}

      <div
        style={{
          width:"750px",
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
          Backend updates automatically
          after 5 seconds with
          a new product price.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Frontend stays stale until
          manual refresh is triggered.
        </p>

      </div>

    </div>
  );
}
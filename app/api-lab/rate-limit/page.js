"use client";

import { useEffect, useState } from "react";

export default function RateLimitPage() {

  const [requestCount,
    setRequestCount]
    = useState(0);

  const [blocked, setBlocked]
    = useState(false);

  const [cooldown, setCooldown]
    = useState(10);

  const [message, setMessage]
    = useState("");

  // Cooldown Timer
  useEffect(() => {

    let timer;

    if (
      blocked &&
      cooldown > 0
    ) {

      timer = setInterval(() => {

        setCooldown((prev) =>
          prev - 1
        );

      }, 1000);
    }

    // Reset After Cooldown
    if (cooldown === 0) {

      setBlocked(false);

      setCooldown(10);

      setRequestCount(0);

      setMessage(
        "Rate limit reset. You can send requests again."
      );
    }

    return () =>
      clearInterval(timer);

  }, [blocked, cooldown]);

  // API Request Simulation
  const handleRequest = () => {

    // Already Blocked
    if (blocked) return;

    const updatedCount =
      requestCount + 1;

    setRequestCount(updatedCount);

    setMessage(
      `Request ${updatedCount} sent successfully.`
    );

    // Rate Limit Trigger
    if (updatedCount >= 5) {

      setBlocked(true);

      setMessage(
        "429 Too Many Requests. Cooldown started."
      );
    }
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
            Rate Limit API Lab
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
            with API rate limits,
            cooldown timers,
            blocked requests,
            and request tracking.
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
            • API rate limit handling
          </div>

          <div>
            • Cooldown timer behavior
          </div>

          <div>
            • Disabled button state
          </div>

          <div>
            • Request counter updates
          </div>

          <div>
            • 429 error simulation
          </div>

          <div>
            • Automatic reset behavior
          </div>

          <div>
            • Dynamic message updates
          </div>

        </div>

        <button
          onClick={handleRequest}

          disabled={blocked}

          data-testid="request-btn"

          style={{
            width:"100%",
            padding:"14px",
            border:"none",
            borderRadius:"12px",
            background:
              blocked
                ? "#dc2626"
                : "#4f46e5",
            color:"white",
            fontSize:"16px",
            fontWeight:"bold",
            cursor:
              blocked
                ? "not-allowed"
                : "pointer"
          }}
        >

          {blocked
            ? `Blocked (${cooldown}s)`
            : "Send API Request"}

        </button>

        {/* Status */}

        <div
          style={{
            padding:"14px",
            borderRadius:"14px",
            background:"#eef2ff",
            border:
              "1px solid #c7d2fe",
            color:"#3730a3",
            fontWeight:"600",
            textAlign:"center"
          }}
        >

          Request Count:
          {" "}
          {requestCount}

        </div>

        {/* Message */}

        <div
          data-testid="message-box"

          style={{
            padding:"20px",
            borderRadius:"16px",
            border:
              blocked
                ? "1px solid #fecaca"
                : "1px solid #bbf7d0",

            background:
              blocked
                ? "#fef2f2"
                : "#ecfdf5",

            color:
              blocked
                ? "#b91c1c"
                : "#166534",

            fontWeight:"600",
            lineHeight:"1.7",
            textAlign:"center"
          }}
        >

          {message || "No requests sent yet."}

        </div>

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
          Maximum 5 API requests
          are allowed before
          rate limiting activates.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          After the limit is exceeded,
          a cooldown timer starts
          automatically and blocks
          additional requests.
        </p>

      </div>

    </div>
  );
}
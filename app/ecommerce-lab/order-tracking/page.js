"use client";

import { useEffect, useState } from "react";

const orderStages = [

  "Order Placed",

  "Packed",

  "Shipped",

  "Out For Delivery",

  "Delivered"

];

export default function OrderTrackingPage() {

  const [currentStage,
    setCurrentStage]
    = useState(0);

  const [trackingStarted,
    setTrackingStarted]
    = useState(false);

  const [message, setMessage]
    = useState("");

  // Start Tracking
  const startTracking = () => {

    setTrackingStarted(true);

    setMessage(
      "Order tracking started."
    );
  };

  // Automatic Stage Progression
  useEffect(() => {

    if (!trackingStarted)
      return;

    if (
      currentStage >=
      orderStages.length - 1
    ) {

      setMessage(
        "Order delivered successfully."
      );

      return;
    }

    const timer = setTimeout(() => {

      setCurrentStage((prev) =>
        prev + 1
      );

    }, 3000);

    return () =>
      clearTimeout(timer);

  }, [
    currentStage,
    trackingStarted
  ]);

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
            Order Tracking Lab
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
            with realtime order tracking,
            automatic status progression,
            async UI updates,
            and delivery workflows.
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
            • Realtime order tracking
          </div>

          <div>
            • Automatic stage updates
          </div>

          <div>
            • Async UI progression
          </div>

          <div>
            • Delivery workflow validation
          </div>

          <div>
            • Dynamic timeline updates
          </div>

          <div>
            • Tracking state handling
          </div>

          <div>
            • Status message validation
          </div>

        </div>

      </div>

      {/* Tracking Card */}

      <div
        style={{
          width:"750px",
          background:"white",
          borderRadius:"20px",
          padding:"30px",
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
          Current Order Status
        </h2>

        <p
          data-testid="current-status"
          style={{
            margin:"0",
            fontSize:"36px",
            fontWeight:"700",
            color:"#16a34a"
          }}
        >

          {orderStages[currentStage]}

        </p>

      </div>

      {/* Start Button */}

      {!trackingStarted && (

        <div
          style={{
            width:"750px"
          }}
        >

          <button
            onClick={startTracking}
            data-testid="start-tracking-btn"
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

            Start Tracking

          </button>

        </div>

      )}

      {/* Timeline */}

      <div
        style={{
          width:"750px",
          display:"flex",
          flexDirection:"column",
          gap:"16px"
        }}
      >

        {orderStages.map((stage,index) => (

          <div
            key={index}
            data-testid={`stage-${index}`}
            style={{
              padding:"18px",
              borderRadius:"16px",

              border:
                index <= currentStage
                  ? "1px solid #bbf7d0"
                  : "1px solid #d1d5db",

              background:
                index <= currentStage
                  ? "#ecfdf5"
                  : "#f9fafb",

              color:
                index <= currentStage
                  ? "#166534"
                  : "#6b7280",

              fontWeight:
                index === currentStage
                  ? "700"
                  : "500",

              boxShadow:
                "0 6px 18px rgba(0,0,0,0.05)"
            }}
          >

            {stage}

          </div>

        ))}

      </div>

      {/* Status Message */}

      <div
        data-testid="message-box"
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

        {message || "Waiting to start tracking..."}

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
          Order status updates
          automatically every
          3 seconds.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Simulates realtime
          ecommerce delivery
          tracking systems.
        </p>

      </div>

    </div>
  );
}
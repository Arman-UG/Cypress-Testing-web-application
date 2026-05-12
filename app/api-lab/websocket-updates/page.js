"use client";

import { useEffect, useState } from "react";

const livePrices = [

  "₹79,999",
  "₹74,999",
  "₹69,999",
  "₹72,499",
  "₹68,999"

];

export default function WebsocketUpdatesPage() {

  const [price, setPrice]
    = useState("₹79,999");

  const [updateCount,
    setUpdateCount]
    = useState(0);

  // Simulate Realtime Backend Push
  useEffect(() => {

    const interval =
      setInterval(() => {

        const randomPrice =

          livePrices[
            Math.floor(

              Math.random()
              * livePrices.length

            )
          ];

        setPrice(randomPrice);

        setUpdateCount((prev) =>
          prev + 1
        );

      }, 3000);

    return () =>
      clearInterval(interval);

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
            WebSocket Updates Lab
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
            with realtime updates,
            dynamic UI changes,
            automatic backend pushes,
            and live data synchronization.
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
            • Realtime UI updates
          </div>

          <div>
            • Dynamic price changes
          </div>

          <div>
            • Automatic backend pushes
          </div>

          <div>
            • WebSocket-like behavior
          </div>

          <div>
            • Live update counter
          </div>

          <div>
            • Async UI synchronization
          </div>

          <div>
            • Re-render handling
          </div>

        </div>

      </div>

      {/* Live Product Card */}

      <div
        style={{
          width:"750px",
          background:"white",
          borderRadius:"20px",
          padding:"30px",
          display:"flex",
          flexDirection:"column",
          gap:"18px",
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
          Live Product Price
        </h2>

        <p
          data-testid="live-price"

          style={{
            margin:"0",
            fontSize:"42px",
            fontWeight:"700",
            color:"#4f46e5",
            transition:"0.3s ease"
          }}
        >

          {price}

        </p>

      </div>

      {/* Live Update Counter */}

      <div
        data-testid="update-counter"

        style={{
          width:"750px",
          padding:"22px",
          borderRadius:"18px",
          border:"1px solid #c7d2fe",
          background:"#eef2ff",
          color:"#3730a3",
          fontWeight:"700",
          fontSize:"18px",
          textAlign:"center",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.06)"
        }}
      >

        Live Updates Received:
        {" "}
        {updateCount}

      </div>

      {/* Status */}

      <div
        style={{
          width:"750px",
          padding:"24px",
          borderRadius:"18px",
          border:"1px solid #d1d5db",
          background:"white",
          color:"#374151",
          lineHeight:"1.7",
          fontWeight:"600",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.06)"
        }}
      >

        Backend pushes updates
        automatically every
        3 seconds.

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
          No manual refresh is
          required to receive
          updated data.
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
          WebSocket systems where
          backend updates are pushed
          directly to the frontend.
        </p>

      </div>

    </div>
  );
}
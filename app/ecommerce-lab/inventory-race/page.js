"use client";

import { useState } from "react";

export default function InventoryRacePage() {

  const [stock, setStock]
    = useState(1);

  const [message, setMessage]
    = useState("");

  const [locked, setLocked]
    = useState(false);

  // Purchase Simulation
  const handlePurchase =
    async (user) => {

      // Prevent Parallel Processing
      if (locked) {

        setMessage(
          "Purchase already in progress..."
        );

        return;
      }

      // No Stock
      if (stock <= 0) {

        setMessage(
          `${user} failed. Product out of stock.`
        );

        return;
      }

      // Lock Purchase
      setLocked(true);

      setMessage(
        `${user} is attempting purchase...`
      );

      // Simulate Network Delay
      await new Promise((resolve) =>
        setTimeout(
          resolve,
          Math.random() * 3000
        )
      );

      // Final Stock Validation
      if (stock > 0) {

        setStock((prev) =>
          prev - 1
        );

        setMessage(
          `${user} successfully purchased product.`
        );

      } else {

        setMessage(
          `${user} failed. Stock already sold.`
        );
      }

      // Unlock
      setLocked(false);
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
            Inventory Race Condition Lab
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
            with race conditions,
            concurrent purchase attempts,
            inventory locking,
            and stock validation.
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
            • Race condition handling
          </div>

          <div>
            • Parallel request prevention
          </div>

          <div>
            • Inventory locking mechanism
          </div>

          <div>
            • Concurrent user actions
          </div>

          <div>
            • Stock validation logic
          </div>

          <div>
            • Dynamic status messages
          </div>

          <div>
            • Out of stock handling
          </div>

        </div>

      </div>

      {/* Stock Display */}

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
          Remaining Stock
        </h2>

        <p
          data-testid="stock-count"

          style={{
            margin:"0",
            fontSize:"42px",
            fontWeight:"700",
            color:
              stock > 0
                ? "#16a34a"
                : "#dc2626"
          }}
        >

          {stock}

        </p>

      </div>

      {/* Buyer Actions */}

      <div
        style={{
          width:"750px",
          display:"flex",
          gap:"16px",
          flexWrap:"wrap"
        }}
      >

        <button
          onClick={() =>
            handlePurchase(
              "User A"
            )
          }

          data-testid="user-a-btn"

          disabled={locked}

          style={{
            flex:"1",
            minWidth:"240px",
            padding:"14px",
            border:"none",
            borderRadius:"12px",
            background:
              locked
                ? "#9ca3af"
                : "#4f46e5",
            color:"white",
            fontSize:"16px",
            fontWeight:"bold",
            cursor:
              locked
                ? "not-allowed"
                : "pointer"
          }}
        >

          User A Buy

        </button>

        <button
          onClick={() =>
            handlePurchase(
              "User B"
            )
          }

          data-testid="user-b-btn"

          disabled={locked}

          style={{
            flex:"1",
            minWidth:"240px",
            padding:"14px",
            border:"none",
            borderRadius:"12px",
            background:
              locked
                ? "#9ca3af"
                : "#16a34a",
            color:"white",
            fontSize:"16px",
            fontWeight:"bold",
            cursor:
              locked
                ? "not-allowed"
                : "pointer"
          }}
        >

          User B Buy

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

        {message || "Waiting for purchase attempts..."}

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
          Only one user can
          purchase successfully
          when stock is limited.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Simulates race conditions
          during high-demand sales
          and concurrent transactions.
        </p>

      </div>

    </div>
  );
}
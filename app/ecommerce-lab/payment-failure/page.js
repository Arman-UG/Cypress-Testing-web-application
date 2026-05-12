"use client";

import { useState } from "react";

export default function PaymentFailurePage() {

  const [processing,
    setProcessing]
    = useState(false);

  const [paymentStatus,
    setPaymentStatus]
    = useState("idle");

  const [message, setMessage]
    = useState("");

  // Payment Simulation
  const handlePayment =
    async () => {

      setProcessing(true);

      setPaymentStatus(
        "processing"
      );

      setMessage(
        "Payment is processing..."
      );

      // Fake Payment Delay
      await new Promise((resolve) =>
        setTimeout(resolve, 4000)
      );

      // Random Success/Failure
      const paymentSuccess =
        Math.random() > 0.5;

      if (paymentSuccess) {

        setPaymentStatus(
          "success"
        );

        setMessage(
          "Payment successful. Order confirmed."
        );

      } else {

        setPaymentStatus(
          "failed"
        );

        setMessage(
          "Payment failed. Please retry."
        );
      }

      setProcessing(false);
    };

  // Retry Payment
  const retryPayment = () => {

    setPaymentStatus("idle");

    setMessage("");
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
            Payment Failure Lab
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
            with unstable payment flows,
            async payment processing,
            retries,
            and transaction status handling.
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
            • Payment processing flow
          </div>

          <div>
            • Random payment failures
          </div>

          <div>
            • Retry payment functionality
          </div>

          <div>
            • Async transaction handling
          </div>

          <div>
            • Dynamic status updates
          </div>

          <div>
            • Loading button states
          </div>

          <div>
            • Success and failure handling
          </div>

        </div>

      </div>

      {/* Product */}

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

        <h2
          style={{
            margin:"0",
            color:"#111827"
          }}
        >
          iPhone 15
        </h2>

        <p
          style={{
            margin:"0",
            color:"#4f46e5",
            fontSize:"28px",
            fontWeight:"700"
          }}
        >
          ₹79,999
        </p>

      </div>

      {/* Payment Button */}

      {paymentStatus !== "success" && (

        <div
          style={{
            width:"750px",
            display:"flex",
            gap:"16px",
            flexWrap:"wrap"
          }}
        >

          <button
            onClick={handlePayment}

            disabled={processing}

            data-testid="payment-btn"

            style={{
              flex:"1",
              minWidth:"240px",
              padding:"14px",
              border:"none",
              borderRadius:"12px",
              background:
                processing
                  ? "#9ca3af"
                  : "#4f46e5",
              color:"white",
              fontSize:"16px",
              fontWeight:"bold",
              cursor:
                processing
                  ? "not-allowed"
                  : "pointer"
            }}
          >

            {processing
              ? "Processing Payment..."
              : "Pay Now"}

          </button>

          {/* Retry */}

          {paymentStatus === "failed" && (

            <button
              onClick={retryPayment}

              data-testid="retry-btn"

              style={{
                flex:"1",
                minWidth:"240px",
                padding:"14px",
                border:"none",
                borderRadius:"12px",
                background:"#dc2626",
                color:"white",
                fontSize:"16px",
                fontWeight:"bold",
                cursor:"pointer"
              }}
            >

              Retry Payment

            </button>

          )}

        </div>

      )}

      {/* Status Box */}

      <div
        data-testid="payment-status"

        style={{
          width:"750px",
          padding:"22px",
          borderRadius:"18px",

          border:
            paymentStatus === "success"
              ? "1px solid #bbf7d0"
              : paymentStatus === "failed"
              ? "1px solid #fecaca"
              : "1px solid #d1d5db",

          background:
            paymentStatus === "success"
              ? "#ecfdf5"
              : paymentStatus === "failed"
              ? "#fef2f2"
              : "#f9fafb",

          color:
            paymentStatus === "success"
              ? "#166534"
              : paymentStatus === "failed"
              ? "#b91c1c"
              : "#374151",

          fontWeight:"600",
          lineHeight:"1.7",
          boxShadow:
            "0 8px 24px rgba(0,0,0,0.06)"
        }}
      >

        {message || "No payment initiated."}

      </div>

      {/* Payment State */}

      <div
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

        Current Payment State:
        {" "}
        {paymentStatus}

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
          Payment randomly succeeds
          or fails after processing.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Simulates real payment
          gateway instability and
          transaction uncertainty.
        </p>

      </div>

    </div>
  );
}
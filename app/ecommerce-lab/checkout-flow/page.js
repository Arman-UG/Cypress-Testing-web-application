"use client";

import { useState } from "react";

export default function CheckoutFlowPage() {

  const [step, setStep]
    = useState(1);

  const [address, setAddress]
    = useState("");

  const [paymentMethod,
    setPaymentMethod]
    = useState("");

  const [message, setMessage]
    = useState("");

  // Step 1 → Step 2
  const proceedToPayment = () => {

    if (!address.trim()) {

      setMessage(
        "Shipping address required."
      );

      return;
    }

    setMessage("");

    setStep(2);
  };

  // Step 2 → Step 3
  const confirmOrder = () => {

    if (!paymentMethod) {

      setMessage(
        "Select payment method."
      );

      return;
    }

    setMessage("");

    setStep(3);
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
          width:"800px",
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
            Checkout Flow Lab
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
            with multi-step checkout,
            form validation,
            workflow transitions,
            and order confirmation flows.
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
            • Multi-step checkout flow
          </div>

          <div>
            • Shipping address validation
          </div>

          <div>
            • Payment method selection
          </div>

          <div>
            • Workflow step transitions
          </div>

          <div>
            • Error message validation
          </div>

          <div>
            • Order confirmation flow
          </div>

          <div>
            • Form interaction handling
          </div>

        </div>

        {/* Step Indicator */}

        <div
          style={{
            display:"flex",
            justifyContent:"center"
          }}
        >

          <div
            style={{
              padding:"14px 24px",
              borderRadius:"14px",
              background:"#eef2ff",
              border:
                "1px solid #c7d2fe",
              color:"#3730a3",
              fontWeight:"700",
              fontSize:"18px"
            }}
          >

            Current Step:
            {" "}
            {step}

          </div>

        </div>

      </div>

      {/* STEP 1 */}

      {step === 1 && (

        <div
          style={{
            width:"800px",
            background:"white",
            borderRadius:"20px",
            padding:"30px",
            display:"flex",
            flexDirection:"column",
            gap:"20px",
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
            Shipping Address
          </h2>

          <textarea
            value={address}

            onChange={(e) =>
              setAddress(
                e.target.value
              )
            }

            placeholder=
              "Enter shipping address"

            data-testid=
              "address-input"

            style={{
              width:"100%",
              height:"140px",
              padding:"16px",
              border:
                "1px solid #d1d5db",
              borderRadius:"14px",
              fontSize:"15px",
              resize:"none",
              outline:"none"
            }}
          />

          <button
            onClick={
              proceedToPayment
            }

            data-testid=
              "continue-btn"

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

            Continue To Payment

          </button>

        </div>

      )}

      {/* STEP 2 */}

      {step === 2 && (

        <div
          style={{
            width:"800px",
            background:"white",
            borderRadius:"20px",
            padding:"30px",
            display:"flex",
            flexDirection:"column",
            gap:"22px",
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
            Payment Method
          </h2>

          <div
            style={{
              display:"flex",
              flexDirection:"column",
              gap:"18px"
            }}
          >

            <label
              style={{
                padding:"16px",
                border:
                  "1px solid #d1d5db",
                borderRadius:"14px",
                cursor:"pointer",
                fontWeight:"600"
              }}
            >

              <input
                type="radio"
                name="payment"
                value="UPI"

                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              {" "}
              UPI

            </label>

            <label
              style={{
                padding:"16px",
                border:
                  "1px solid #d1d5db",
                borderRadius:"14px",
                cursor:"pointer",
                fontWeight:"600"
              }}
            >

              <input
                type="radio"
                name="payment"
                value="Credit Card"

                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              {" "}
              Credit Card

            </label>

            <label
              style={{
                padding:"16px",
                border:
                  "1px solid #d1d5db",
                borderRadius:"14px",
                cursor:"pointer",
                fontWeight:"600"
              }}
            >

              <input
                type="radio"
                name="payment"
                value="Cash On Delivery"

                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              {" "}
              Cash On Delivery

            </label>

          </div>

          <button
            onClick={confirmOrder}

            data-testid=
              "confirm-order-btn"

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

            Confirm Order

          </button>

        </div>

      )}

      {/* STEP 3 */}

      {step === 3 && (

        <div
          data-testid="order-success"

          style={{
            width:"800px",
            borderRadius:"20px",
            background:"#ecfdf5",
            border:
              "1px solid #bbf7d0",
            padding:"32px",
            display:"flex",
            flexDirection:"column",
            gap:"16px",
            boxShadow:
              "0 8px 24px rgba(0,0,0,0.08)"
          }}
        >

          <h2
            style={{
              margin:"0",
              color:"#166534",
              fontSize:"30px"
            }}
          >
            Order Confirmed
          </h2>

          <div>

            <p
              style={{
                margin:"0",
                color:"#111827",
                fontWeight:"700"
              }}
            >
              Shipping Address:
            </p>

            <p
              style={{
                color:"#374151",
                lineHeight:"1.7"
              }}
            >
              {address}
            </p>

          </div>

          <div>

            <p
              style={{
                margin:"0",
                color:"#111827",
                fontWeight:"700"
              }}
            >
              Payment Method:
            </p>

            <p
              style={{
                color:"#374151"
              }}
            >
              {paymentMethod}
            </p>

          </div>

        </div>

      )}

      {/* Status */}

      {message && (

        <div
          data-testid="message-box"

          style={{
            width:"800px",
            padding:"22px",
            borderRadius:"18px",
            border:
              "1px solid #fecaca",
            background:"#fef2f2",
            color:"#b91c1c",
            fontWeight:"600",
            lineHeight:"1.7",
            boxShadow:
              "0 8px 24px rgba(0,0,0,0.06)"
          }}
        >

          {message}

        </div>

      )}

      {/* Explanation */}

      <div
        style={{
          width:"800px",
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
          Simulates complete
          ecommerce checkout flow.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Includes validation,
          workflow transitions,
          and order confirmation logic.
        </p>

      </div>

    </div>
  );
}
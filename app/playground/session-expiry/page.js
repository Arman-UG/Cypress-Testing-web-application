"use client";

import { useEffect, useState } from "react";

export default function SessionExpiryPage() {

  const [loggedIn, setLoggedIn]
    = useState(false);

  const [timer, setTimer]
    = useState(30);

  const [warning, setWarning]
    = useState(false);

  const [showPopup, setShowPopup]
    = useState(false);

  // Fake Login
  const handleLogin = () => {

    localStorage.setItem(
      "session-token",
      "fake-auth-token"
    );

    setLoggedIn(true);

    setTimer(30);

    setWarning(false);

    setShowPopup(false);
  };

  // Countdown Logic
  useEffect(() => {

    let interval;

    if (
      loggedIn &&
      timer > 0
    ) {

      interval = setInterval(() => {

        setTimer((prev) =>
          prev - 1
        );

      }, 1000);
    }

    // Warning before expiry
    if (timer === 10) {

      setWarning(true);
    }

    // Session Expired
    if (timer === 0) {

      localStorage.removeItem(
        "session-token"
      );

      setLoggedIn(false);

      setShowPopup(true);
    }

    return () =>
      clearInterval(interval);

  }, [loggedIn, timer]);

  return (

    <div
      style={{
        minHeight:"100vh",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        background:
          "linear-gradient(135deg,#eef2ff,#f8fafc)",
        padding:"20px",
        fontFamily:"Arial, sans-serif"
      }}
    >

      <div
        style={{
          width:"450px",
          padding:"35px",
          borderRadius:"24px",
          background:"white",
          display:"flex",
          flexDirection:"column",
          gap:"22px",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.12)",
          border:"1px solid #e5e7eb"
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
            Session Expiry Playground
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
            with session expiry,
            countdown timer,
            warnings, and logout flow.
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
            • Login functionality
          </div>

          <div>
            • Session timer countdown
          </div>

          <div>
            • Warning box visibility
          </div>

          <div>
            • Session expiry behavior
          </div>

          <div>
            • localStorage token
            handling
          </div>

          <div>
            • Logout after expiry
          </div>

          <div>
            • Expiry popup visibility
          </div>

        </div>

        {!loggedIn ? (

          <button
            onClick={handleLogin}
            data-testid="login-btn"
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
            Login
          </button>

        ) : (

          <>

            <div
              style={{
                padding:"14px",
                borderRadius:"12px",
                background:"#ecfdf5",
                border:
                  "1px solid #bbf7d0",
                color:"#166534",
                textAlign:"center",
                fontWeight:"600"
              }}
            >
              Session Active
            </div>

            <p
              data-testid="session-timer"
              style={{
                margin:"0",
                textAlign:"center",
                color:"#111827",
                fontWeight:"600",
                fontSize:"16px"
              }}
            >
              Session expires in:
              {" "}
              {timer}s
            </p>

            {warning && (

              <div
                style={{
                  padding:"14px",
                  background:"#fff7ed",
                  border:
                    "1px solid #fdba74",
                  borderRadius:"12px",
                  color:"#c2410c",
                  fontWeight:"500",
                  lineHeight:"1.6"
                }}
                data-testid="warning-box"
              >
                Warning: Session
                will expire soon!
              </div>

            )}

          </>

        )}

      </div>

      {showPopup && (

        <div
          data-testid="session-expired-popup"
          style={{
            position:"fixed",
            inset:"0",
            background:
              "rgba(0,0,0,0.45)",
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
            zIndex:"999"
          }}
        >

          <div
            style={{
              width:"320px",
              background:"white",
              borderRadius:"20px",
              padding:"30px 25px",
              textAlign:"center",
              boxShadow:
                "0 15px 40px rgba(0,0,0,0.2)"
            }}
          >

            <div
              style={{
                width:"70px",
                height:"70px",
                borderRadius:"50%",
                background:"#fee2e2",
                color:"#dc2626",
                display:"flex",
                justifyContent:"center",
                alignItems:"center",
                fontSize:"34px",
                fontWeight:"bold",
                margin:"auto",
                marginBottom:"18px"
              }}
            >
              !
            </div>

            <h2
              style={{
                margin:"0",
                color:"#111827"
              }}
            >
              Session Expired
            </h2>

            <p
              style={{
                marginTop:"10px",
                color:"#6b7280",
                lineHeight:"1.6"
              }}
            >
              Your session has expired.
              Please login again.
            </p>

            <button
              onClick={() =>
                setShowPopup(false)
              }
              data-testid="close-popup-btn"
              style={{
                marginTop:"22px",
                width:"100%",
                padding:"12px",
                border:"none",
                borderRadius:"10px",
                background:"#4f46e5",
                color:"white",
                fontSize:"15px",
                fontWeight:"bold",
                cursor:"pointer"
              }}
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>
  );
}
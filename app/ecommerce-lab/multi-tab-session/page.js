"use client";

import { useEffect, useState } from "react";

export default function MultiTabSessionPage() {

  const [loggedIn, setLoggedIn]
    = useState(false);

  const [message, setMessage]
    = useState("");

  // Initial Session Check
  useEffect(() => {

    const token =
      localStorage.getItem(
        "session-token"
      );

    if (token) {

      setLoggedIn(true);
    }

  }, []);

  // Cross-Tab Sync Listener
  useEffect(() => {

    const handleStorageChange =
      (event) => {

        if (
          event.key ===
          "session-token"
        ) {

          if (event.newValue) {

            setLoggedIn(true);

            setMessage(
              "Session synchronized across tabs."
            );

          } else {

            setLoggedIn(false);

            setMessage(
              "Logged out from another tab."
            );
          }
        }
      };

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    return () => {

      window.removeEventListener(
        "storage",
        handleStorageChange
      );
    };

  }, []);

  // Login
  const handleLogin = () => {

    localStorage.setItem(
      "session-token",
      "fake-auth-token"
    );

    setLoggedIn(true);

    setMessage(
      "Logged in successfully."
    );
  };

  // Logout
  const handleLogout = () => {

    localStorage.removeItem(
      "session-token"
    );

    setLoggedIn(false);

    setMessage(
      "Logged out successfully."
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
            Multi-Tab Session Lab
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
            with session synchronization,
            cross-tab authentication,
            localStorage events,
            and realtime login state updates.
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
            • Cross-tab session sync
          </div>

          <div>
            • localStorage event handling
          </div>

          <div>
            • Login and logout flow
          </div>

          <div>
            • Session persistence
          </div>

          <div>
            • Dynamic UI state changes
          </div>

          <div>
            • Multi-tab authentication
          </div>

          <div>
            • Realtime session updates
          </div>

        </div>

      </div>

      {/* Session State */}

      <div
        data-testid="session-state"

        style={{
          width:"750px",
          padding:"24px",
          borderRadius:"20px",

          border:
            loggedIn
              ? "1px solid #bbf7d0"
              : "1px solid #fecaca",

          background:
            loggedIn
              ? "#ecfdf5"
              : "#fef2f2",

          color:
            loggedIn
              ? "#166534"
              : "#b91c1c",

          fontWeight:"700",
          fontSize:"20px",
          textAlign:"center",

          boxShadow:
            "0 8px 24px rgba(0,0,0,0.06)"
        }}
      >

        Session Status:
        {" "}

        <strong>

          {loggedIn
            ? "Authenticated"
            : "Logged Out"}

        </strong>

      </div>

      {/* Buttons */}

      <div
        style={{
          width:"750px",
          display:"flex",
          gap:"16px",
          flexWrap:"wrap"
        }}
      >

        {!loggedIn && (

          <button
            onClick={handleLogin}

            data-testid="login-btn"

            style={{
              flex:"1",
              minWidth:"240px",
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

            Login

          </button>

        )}

        {loggedIn && (

          <button
            onClick={handleLogout}

            data-testid="logout-btn"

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

            Logout

          </button>

        )}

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

        {message || "Waiting for session activity..."}

      </div>

      {/* Instructions */}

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
          Open this page in
          multiple browser tabs
          to test session synchronization.
        </p>

        <p
          style={{
            margin:"0",
            color:"#6b7280",
            lineHeight:"1.7",
            fontWeight:"500"
          }}
        >
          Login and logout actions
          synchronize automatically
          across all active tabs.
        </p>

      </div>

    </div>
  );
}
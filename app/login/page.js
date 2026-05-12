"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginSelectionPage() {

  const [level, setLevel]
    = useState("");

  const router = useRouter();

  const handleNavigation = () => {

    if (level) {

      router.push(
        `/login/${level}`
      );
    }
  };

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
          width:"420px",
          background:"white",
          padding:"40px",
          borderRadius:"24px",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.12)",
          border:"1px solid #e5e7eb",
          display:"flex",
          flexDirection:"column",
          gap:"22px",
          textAlign:"center"
        }}
      >

        <div>

          <h1
            style={{
              margin:"0",
              fontSize:"32px",
              color:"#111827"
            }}
          >
            Select Login Type
          </h1>

          <p
            style={{
              marginTop:"10px",
              color:"#6b7280",
              fontSize:"15px",
              lineHeight:"1.6"
            }}
          >
            Choose a login complexity
            level to practice Cypress
            automation testing.
          </p>

        </div>

        <div
          style={{
            background:"#f3f4f6",
            borderLeft:
              "4px solid #4f46e5",
            padding:"16px",
            borderRadius:"12px",
            textAlign:"left",
            color:"#374151",
            fontSize:"14px",
            lineHeight:"1.8"
          }}
          data-testid="info-box"
        >

          <div
            style={{
              fontWeight:"bold",
              marginBottom:"8px",
              color:"#111827"
            }}
          >
            Login Levels
          </div>

          <div>
            • <b>Normal</b> →
            Basic login form
          </div>

          <div>
            • <b>Moderate</b> →
            Shadow DOM login
          </div>

          <div>
            • <b>Critical</b> →
            OTP + popup + timer +
            async handling
          </div>

        </div>

        <select
          data-testid="login-selector"
          value={level}
          onChange={(e) =>
            setLevel(e.target.value)
          }
          style={{
            width:"100%",
            padding:"14px",
            border:
              "1px solid #d1d5db",
            borderRadius:"12px",
            fontSize:"16px",
            outline:"none",
            cursor:"pointer",
            background:"white",
            color:"#111827"
          }}
        >

          <option value="">
            Choose Option
          </option>

          <option value="normal">
            Normal
          </option>

          <option value="moderate">
            Moderate
          </option>

          <option value="critical">
            Critical
          </option>

        </select>

        <button
          onClick={handleNavigation}
          data-testid="open-login-btn"
          disabled={!level}
          style={{
            width:"100%",
            padding:"14px",
            border:"none",
            borderRadius:"12px",
            background:
              level
                ? "#4f46e5"
                : "#9ca3af",
            color:"white",
            fontSize:"16px",
            fontWeight:"bold",
            cursor:
              level
                ? "pointer"
                : "not-allowed",
            transition:"0.3s ease"
          }}
        >
          Open Login Page
        </button>

      </div>

    </div>
  );
}
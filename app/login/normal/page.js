"use client";

import { useState } from "react";

export default function NormalLoginPage() {

  const [username, setUsername]
    = useState("");

  const [password, setPassword]
    = useState("");

  const [showPassword, setShowPassword]
    = useState(false);

  const [error, setError]
    = useState("");

  const [showPopup, setShowPopup]
    = useState(false);

  const handleLogin = (e) => {

    e.preventDefault();

    setError("");

    // Username Validation
    const validUsername =

      username === "testuser"

      ||

      /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(username);

    // Password Validation
    const validPassword =
      password === "Test@123";

    if (
      validUsername &&
      validPassword
    ) {

      setShowPopup(true);

      return;
    }

    setError(
      "Invalid username or password."
    );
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

      <form
        onSubmit={handleLogin}
        data-testid="login-form"
        style={{
          width:"380px",
          display:"flex",
          flexDirection:"column",
          gap:"18px",
          padding:"35px",
          background:"white",
          borderRadius:"20px",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.12)",
          border:"1px solid #e5e7eb"
        }}
      >

        <h1
          style={{
            textAlign:"center",
            margin:"0",
            color:"#111827",
            fontSize:"30px"
          }}
        >
          Normal Login
        </h1>

        <div
          data-testid="credential-box"
          style={{
            background:"#f3f4f6",
            borderLeft:
              "4px solid #4f46e5",
            padding:"14px",
            borderRadius:"10px",
            color:"#374151",
            fontSize:"14px",
            lineHeight:"1.6"
          }}
        >

          <div
            style={{
              fontWeight:"bold",
              marginBottom:"8px",
              color:"#111827"
            }}
          >
            Valid Credentials
          </div>

          <div>
            Username:
            <b> testuser </b>
          </div>

          <div>
            Password:
            <b> Test@123 </b>
          </div>

          <div
            style={{
              marginTop:"8px"
            }}
          >
            You can also use any
            valid email format with
            same password.
          </div>

        </div>

        <input
          type="text"
          placeholder=
            "Enter Email or Username"
          value={username}
          data-testid="username-input"
          onChange={(e) =>
            setUsername(e.target.value)
          }
          style={{
            width:"100%",
            padding:"14px",
            border:
              "1px solid #d1d5db",
            borderRadius:"10px",
            fontSize:"15px",
            outline:"none"
          }}
        />

        <div
          style={{
            position:"relative",
            width:"100%"
          }}
        >

          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="Enter Password"
            value={password}
            data-testid="password-input"
            onChange={(e) =>
              setPassword(e.target.value)
            }
            style={{
              width:"100%",
              padding:"14px",
              paddingRight:"70px",
              border:
                "1px solid #d1d5db",
              borderRadius:"10px",
              fontSize:"15px",
              outline:"none"
            }}
          />

          <button
            type="button"
            data-testid="toggle-password"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
            style={{
              position:"absolute",
              right:"12px",
              top:"13px",
              background:"none",
              border:"none",
              color:"#4f46e5",
              fontSize:"13px",
              fontWeight:"bold",
              cursor:"pointer"
            }}
          >

            {showPassword
              ? "Hide"
              : "Show"}

          </button>

        </div>

        <button
          type="submit"
          data-testid="login-button"
          style={{
            width:"100%",
            padding:"14px",
            border:"none",
            borderRadius:"10px",
            background:"#4f46e5",
            color:"white",
            fontSize:"16px",
            fontWeight:"bold",
            cursor:"pointer",
            transition:"0.3s ease"
          }}
        >
          Login
        </button>

        {error && (

          <p
            data-testid="error-message"
            style={{
              color:"#dc2626",
              textAlign:"center",
              margin:"0",
              fontWeight:"500"
            }}
          >

            {error}

          </p>

        )}

      </form>

      {showPopup && (

        <div
          data-testid="success-popup"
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
                background:"#dcfce7",
                color:"#16a34a",
                display:"flex",
                justifyContent:"center",
                alignItems:"center",
                fontSize:"34px",
                fontWeight:"bold",
                margin:"auto",
                marginBottom:"18px"
              }}
            >
              ✓
            </div>

            <h2
              style={{
                margin:"0",
                color:"#111827"
              }}
            >
              Login Successful
            </h2>

            <p
              style={{
                marginTop:"10px",
                color:"#6b7280"
              }}
            >
              Welcome back!
            </p>

            <button
              data-testid="close-popup"
              onClick={() =>
                setShowPopup(false)
              }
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
              Continue
            </button>

          </div>

        </div>

      )}

    </div>
  );
}
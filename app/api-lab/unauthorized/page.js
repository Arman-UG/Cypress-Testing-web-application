"use client";

import { useState } from "react";

const protectedProducts = [

  "Premium iPhone 15",
  "VIP MacBook Pro",
  "Exclusive Gaming Mouse"

];

export default function UnauthorizedPage() {

  const [loading, setLoading]
    = useState(false);

  const [products, setProducts]
    = useState([]);

  const [error, setError]
    = useState("");

  const [authorized,
    setAuthorized]
    = useState(false);

  // Fake Login
  const handleLogin = () => {

    localStorage.setItem(
      "auth-token",
      "fake-jwt-token"
    );

    setAuthorized(true);

    setError("");

  };

  // Fake Logout
  const handleLogout = () => {

    localStorage.removeItem(
      "auth-token"
    );

    setAuthorized(false);

    setProducts([]);

  };

  // Protected API Call
  const fetchProtectedData =
    async () => {

      setLoading(true);

      setError("");

      setProducts([]);

      // Fake API Delay
      await new Promise((resolve) =>
        setTimeout(resolve, 3000)
      );

      const token =
        localStorage.getItem(
          "auth-token"
        );

      // Random Token Expiry
      const tokenExpired =
        Math.random() > 0.6;

      if (
        !token ||
        tokenExpired
      ) {

        localStorage.removeItem(
          "auth-token"
        );

        setAuthorized(false);

        setError(
          "401 Unauthorized. Session expired."
        );

      } else {

        setProducts(
          protectedProducts
        );

      }

      setLoading(false);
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
            Unauthorized API Lab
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
            with authentication,
            token expiry,
            unauthorized API responses,
            protected routes,
            and session handling.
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
            • Login and logout flow
          </div>

          <div>
            • Protected API requests
          </div>

          <div>
            • Unauthorized API response
          </div>

          <div>
            • Session expiry handling
          </div>

          <div>
            • localStorage token handling
          </div>

          <div>
            • Loading states
          </div>

          <div>
            • Protected product rendering
          </div>

        </div>

        {/* Auth Controls */}

        <div
          style={{
            display:"flex",
            gap:"14px",
            flexWrap:"wrap"
          }}
        >

          {!authorized ? (

            <button
              onClick={handleLogin}

              data-testid="login-btn"

              style={{
                flex:"1",
                minWidth:"180px",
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

          ) : (

            <button
              onClick={handleLogout}

              data-testid="logout-btn"

              style={{
                flex:"1",
                minWidth:"180px",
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

          <button
            onClick={
              fetchProtectedData
            }

            disabled={loading}

            data-testid=
              "fetch-protected-btn"

            style={{
              flex:"2",
              minWidth:"240px",
              padding:"14px",
              border:"none",
              borderRadius:"12px",
              background:
                loading
                  ? "#9ca3af"
                  : "#4f46e5",
              color:"white",
              fontSize:"16px",
              fontWeight:"bold",
              cursor:
                loading
                  ? "not-allowed"
                  : "pointer"
            }}
          >

            {loading
              ? "Fetching..."
              : "Fetch Protected Data"}

          </button>

        </div>

        {/* Auth Status */}

        <div
          style={{
            padding:"14px",
            borderRadius:"14px",
            background:
              authorized
                ? "#ecfdf5"
                : "#fef2f2",
            border:
              authorized
                ? "1px solid #bbf7d0"
                : "1px solid #fecaca",
            color:
              authorized
                ? "#166534"
                : "#b91c1c",
            fontWeight:"600",
            textAlign:"center"
          }}
        >

          Status:
          {" "}

          {authorized
            ? "Authenticated"
            : "Not Authenticated"}

        </div>

        {/* Error */}

        {error && (

          <div
            data-testid=
              "unauthorized-box"

            style={{
              padding:"16px",
              borderRadius:"14px",
              background:"#fef2f2",
              border:
                "1px solid #fecaca",
              color:"#b91c1c",
              fontWeight:"600",
              textAlign:"center",
              lineHeight:"1.6"
            }}
          >

            {error}

          </div>

        )}

      </div>

      {/* Protected Products */}

      <div
        style={{
          width:"750px",
          display:"flex",
          flexDirection:"column",
          gap:"18px"
        }}
      >

        {products.map((product,index) => (

          <div
            key={index}

            data-testid=
              "protected-product"

            style={{
              background:"white",
              borderRadius:"20px",
              padding:"22px",
              boxShadow:
                "0 8px 24px rgba(0,0,0,0.08)",
              border:"1px solid #e5e7eb",
              color:"#111827",
              fontWeight:"600",
              fontSize:"16px"
            }}
          >

            {product}

          </div>

        ))}

      </div>

    </div>
  );
}
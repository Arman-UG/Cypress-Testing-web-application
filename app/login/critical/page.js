"use client";

import { useState, useEffect } from "react";

export default function CriticalLoginPage() {

  const [email, setEmail] = useState("");

  const [otpSent, setOtpSent]
    = useState(false);

  const [otp, setOtp]
    = useState("");

  const [generatedOtp, setGeneratedOtp]
    = useState("");

  const [alertMessage, setAlertMessage]
    = useState("");

  const [loading, setLoading]
    = useState(false);

  const [timer, setTimer]
    = useState(30);

  const [otpExpired, setOtpExpired]
    = useState(false);

  const [showPopup, setShowPopup]
    = useState(false);

  const [pageLoading, setPageLoading]
    = useState(true);

  // Simulate page loading
  useEffect(() => {

    const loadingTimer =
      setTimeout(() => {

        setPageLoading(false);

      }, 3000);

    return () =>
      clearTimeout(loadingTimer);

  }, []);

  // Popup effect
  useEffect(() => {

    const randomPopup =
      Math.random() > 0.7;

    if (randomPopup) {

      setTimeout(() => {

        setShowPopup(true);

      }, 3000);
    }

  }, []);

  // OTP timer effect
  useEffect(() => {

    let interval;

    if (
      otpSent &&
      timer > 0
    ) {

      interval = setInterval(() => {

        setTimer((prev) =>
          prev - 1
        );

      }, 1000);
    }

    if (timer === 0) {

      setOtpExpired(true);

      setAlertMessage(
        "OTP Expired"
      );
    }

    return () =>
      clearInterval(interval);

  }, [otpSent, timer]);

  // Send OTP
  const handleSendOtp = async () => {

    setLoading(true);

    setAlertMessage("");

    // Fake API delay
    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    const fakeOtp =
      Math.floor(
        100000 +
        Math.random() * 900000
      ).toString();

    setGeneratedOtp(fakeOtp);

    setOtpSent(true);

    setAlertMessage(
      "OTP sent successfully!"
    );

    setTimer(30);

    setOtpExpired(false);

    setLoading(false);
  };

  // Verify OTP
  const handleVerifyOtp = () => {

    if (otpExpired) {

      setAlertMessage(
        "OTP has expired. Please request a new one."
      );

      return;
    }

    if (otp === generatedOtp) {

      setAlertMessage(
        "Login Successful!"
      );

      localStorage.setItem(
        "token",
        "otp-auth-token"
      );

    } else {

      setAlertMessage(
        "Invalid OTP"
      );
    }
  };

  // Skeleton Loader
  if (pageLoading) {

    return (

      <div
        style={{
          minHeight:"100vh",
          display:"flex",
          justifyContent:"center",
          alignItems:"center",
          background:
            "linear-gradient(135deg,#eef2ff,#f8fafc)"
        }}
      >

        <div
          style={{
            width:"400px",
            padding:"30px",
            borderRadius:"20px",
            background:"white",
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.12)",
            display:"flex",
            flexDirection:"column",
            gap:"20px"
          }}
        >

          <div
            style={{
              height:"30px",
              background:"#ddd",
              borderRadius:"8px"
            }}
          />

          <div
            style={{
              height:"45px",
              background:"#eee",
              borderRadius:"8px"
            }}
          />

          <div
            style={{
              height:"45px",
              background:"#ddd",
              borderRadius:"8px"
            }}
          />

        </div>

      </div>
    );
  }

  // Main UI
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
          width:"400px",
          padding:"30px",
          borderRadius:"20px",
          background:"white",
          display:"flex",
          flexDirection:"column",
          gap:"18px",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.12)",
          border:"1px solid #e5e7eb"
        }}
      >

        <h1
          style={{
            margin:"0",
            textAlign:"center",
            color:"#111827"
          }}
        >
          Login with OTP
        </h1>

        <div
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
          data-testid="credential-box"
        >

          <div
            style={{
              fontWeight:"bold",
              marginBottom:"8px",
              color:"#111827"
            }}
          >
            Testing Instructions
          </div>

          <div>
            Enter any valid email.
          </div>

          <div>
            Click
            <b> Send OTP </b>
          </div>

          <div>
            Use generated OTP
            shown below.
          </div>

        </div>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          data-testid="otp-email-input"
          required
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

        {!otpSent && (

          <button
            onClick={handleSendOtp}
            disabled={loading}
            data-testid="send-otp-btn"
            style={{
              width:"100%",
              padding:"14px",
              border:"none",
              borderRadius:"10px",
              background:"#4f46e5",
              color:"white",
              fontSize:"16px",
              fontWeight:"bold",
              cursor:"pointer"
            }}
          >

            {loading
              ? "Sending OTP..."
              : "Send OTP"}

          </button>

        )}

        {otpSent && !otpExpired && (

          <>

            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value)
              }
              data-testid="otp-input"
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

            <button
              onClick={handleVerifyOtp}
              data-testid="verify-otp-btn"
              style={{
                width:"100%",
                padding:"14px",
                border:"none",
                borderRadius:"10px",
                background:"#4f46e5",
                color:"white",
                fontSize:"16px",
                fontWeight:"bold",
                cursor:"pointer"
              }}
            >
              Verify OTP
            </button>

            <p
              data-testid="otp-timer"
              style={{
                margin:"0",
                textAlign:"center",
                color:"#6b7280",
                fontWeight:"500"
              }}
            >
              OTP expires in:
              {" "}
              {timer}s
            </p>

          </>

        )}

        {otpExpired && (

          <button
            onClick={handleSendOtp}
            data-testid="resend-otp-btn"
            style={{
              width:"100%",
              padding:"14px",
              border:"none",
              borderRadius:"10px",
              background:"#dc2626",
              color:"white",
              fontSize:"16px",
              fontWeight:"bold",
              cursor:"pointer"
            }}
          >
            Resend OTP
          </button>

        )}

        {alertMessage && (

          <div
            style={{
              padding:"12px",
              borderRadius:"10px",
              background:"#f3f4f6",
              border:
                "1px solid #d1d5db",
              textAlign:"center",
              fontWeight:"500"
            }}
            data-testid="alert-box"
          >

            {alertMessage}

          </div>

        )}

        {generatedOtp && (

          <div
            style={{
              padding:"14px",
              border:
                "2px dashed #dc2626",
              borderRadius:"12px",
              background:"#fff3f3"
            }}
            data-testid="testing-environment-note"
          >

            <h3
              style={{
                marginTop:"0",
                color:"#b91c1c"
              }}
            >
              Testing Environment Only
            </h3>

            <p
              style={{
                marginBottom:"0"
              }}
            >
              Generated OTP:
              {" "}
              <strong>
                {generatedOtp}
              </strong>
            </p>

          </div>

        )}

      </div>

      {showPopup && (

        <div
          style={{
            position:"fixed",
            top:0,
            left:0,
            width:"100%",
            height:"100%",
            background:
              "rgba(0,0,0,0.5)",
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
            zIndex:999
          }}
        >

          <div
            style={{
              width:"350px",
              background:"white",
              padding:"30px",
              borderRadius:"20px",
              display:"flex",
              flexDirection:"column",
              gap:"15px",
              textAlign:"center",
              boxShadow:
                "0 15px 40px rgba(0,0,0,0.2)"
            }}
          >

            <h2
              style={{
                margin:"0"
              }}
            >
              Special Offer
            </h2>

            <p>

              Want to audit your
              website? Checkout our
              services.

            </p>

            <a
              href="https://arrautomation.com"
              target="_blank"
              style={{
                color:"#4f46e5",
                textDecoration:"none",
                fontWeight:"bold"
              }}
            >
              Visit Our Website
            </a>

            <button
              onClick={() =>
                setShowPopup(false)
              }
              data-testid="close-popup-btn"
              style={{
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
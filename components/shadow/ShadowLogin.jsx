"use client";

import { useEffect, useRef } from "react";

export default function ShadowLogin() {

  const shadowHostRef = useRef(null);

  useEffect(() => {

    const host = shadowHostRef.current;

    if (!host.shadowRoot) {

      const shadowRoot =
        host.attachShadow({ mode:"open" });

      shadowRoot.innerHTML = `
        <style>

          *{
            box-sizing:border-box;
            font-family:Arial, sans-serif;
          }

          .wrapper{
            width:100%;
            min-height:100vh;
            display:flex;
            justify-content:center;
            align-items:center;
            background:
              linear-gradient(
                135deg,
                #eef2ff,
                #f8fafc
              );
            padding:20px;
          }

          .shadow-container{
            width:380px;
            background:white;
            border-radius:20px;
            padding:30px;
            border:1px solid #e5e7eb;
            box-shadow:
              0 10px 30px rgba(0,0,0,0.12);
            transition:0.3s ease;
          }

          .shadow-container:hover{
            transform:translateY(-2px);
          }

          h2{
            text-align:center;
            margin-bottom:25px;
            color:#111827;
            font-size:28px;
          }

          .info-box{
            background:#f3f4f6;
            border-left:4px solid #4f46e5;
            padding:14px;
            border-radius:10px;
            margin-bottom:20px;
            font-size:14px;
            color:#374151;
            line-height:1.6;
          }

          .info-title{
            font-weight:bold;
            margin-bottom:8px;
            color:#111827;
          }

          input{
            width:100%;
            padding:14px;
            border:1px solid #d1d5db;
            border-radius:10px;
            font-size:15px;
            outline:none;
            transition:0.2s ease;
            margin-bottom:14px;
          }

          input:focus{
            border-color:#4f46e5;
            box-shadow:
              0 0 0 4px rgba(79,70,229,0.15);
          }

          .password-wrapper{
            position:relative;
            width:100%;
          }

          .password-wrapper input{
            padding-right:65px;
          }

          .toggle-password{
            position:absolute;
            right:12px;
            top:13px;
            background:none;
            border:none;
            color:#4f46e5;
            font-size:13px;
            font-weight:bold;
            cursor:pointer;
          }

          .toggle-password:hover{
            color:#4338ca;
          }

          .login-btn{
            width:100%;
            padding:14px;
            border:none;
            border-radius:10px;
            background:#4f46e5;
            color:white;
            font-size:16px;
            font-weight:bold;
            cursor:pointer;
            transition:0.3s ease;
          }

          .login-btn:hover{
            background:#4338ca;
          }

          .login-btn:active{
            transform:scale(0.98);
          }

          .error{
            color:#dc2626;
            margin-top:14px;
            text-align:center;
            font-size:14px;
            font-weight:500;
          }

          .success-popup{
            position:fixed;
            inset:0;
            background:rgba(0,0,0,0.45);
            display:none;
            justify-content:center;
            align-items:center;
            z-index:999;
          }

          .popup-card{
            background:white;
            width:320px;
            border-radius:20px;
            padding:30px 25px;
            text-align:center;
            box-shadow:
              0 15px 40px rgba(0,0,0,0.2);
            animation:popupScale 0.25s ease;
          }

          .popup-icon{
            width:70px;
            height:70px;
            border-radius:50%;
            background:#dcfce7;
            color:#16a34a;
            display:flex;
            justify-content:center;
            align-items:center;
            font-size:34px;
            font-weight:bold;
            margin:auto;
            margin-bottom:18px;
          }

          .popup-card h3{
            margin:0;
            color:#111827;
            font-size:24px;
          }

          .popup-card p{
            margin-top:10px;
            color:#6b7280;
            font-size:15px;
          }

          .close-popup{
            margin-top:22px;
            width:100%;
            padding:12px;
            border:none;
            border-radius:10px;
            background:#4f46e5;
            color:white;
            font-size:15px;
            font-weight:bold;
            cursor:pointer;
          }

          .close-popup:hover{
            background:#4338ca;
          }

          @keyframes popupScale{

            from{
              transform:scale(0.9);
              opacity:0;
            }

            to{
              transform:scale(1);
              opacity:1;
            }
          }

        </style>

        <div class="wrapper">

          <div class="shadow-container">

            <h2>
              Shadow DOM Login
            </h2>

            <div class="info-box">

              <div class="info-title">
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

              <div style="margin-top:8px;">
                You can also use any
                valid email format with
                same password.
              </div>

            </div>

            <input 
              type="text" 
              placeholder="Email or Username"
              data-testid="shadow-email"
            />

            <div class="password-wrapper">

              <input 
                type="password" 
                placeholder="Password"
                data-testid="shadow-password"
                id="shadow-password-input"
              />

              <button
                type="button"
                class="toggle-password"
                data-testid="toggle-password"
              >
                Show
              </button>

            </div>

            <button
              class="login-btn"
              data-testid="login-btn"
            >
              Login
            </button>

            <p
              class="error"
              data-testid="error-msg"
            ></p>

          </div>

          <div
            class="success-popup"
            data-testid="success-popup"
          >

            <div class="popup-card">

              <div class="popup-icon">
                ✓
              </div>

              <h3>
                Login Successful
              </h3>

              <p>
                Welcome back!
              </p>

              <button
                class="close-popup"
                data-testid="close-popup"
              >
                Continue
              </button>

            </div>

          </div>

        </div>
      `;

      // Elements
      const emailInput =
        shadowRoot.querySelector(
          '[data-testid="shadow-email"]'
        );

      const passwordInput =
        shadowRoot.querySelector(
          '[data-testid="shadow-password"]'
        );

      const loginButton =
        shadowRoot.querySelector(
          '[data-testid="login-btn"]'
        );

      const errorMsg =
        shadowRoot.querySelector(
          '[data-testid="error-msg"]'
        );

      const togglePassword =
        shadowRoot.querySelector(
          '[data-testid="toggle-password"]'
        );

      const successPopup =
        shadowRoot.querySelector(
          '[data-testid="success-popup"]'
        );

      const closePopup =
        shadowRoot.querySelector(
          '[data-testid="close-popup"]'
        );

      // Show / Hide Password
      togglePassword.addEventListener(
        "click",
        () => {

          if (
            passwordInput.type ===
            "password"
          ) {

            passwordInput.type =
              "text";

            togglePassword.textContent =
              "Hide";

            return;
          }

          passwordInput.type =
            "password";

          togglePassword.textContent =
            "Show";
        }
      );

      // Login Logic
      loginButton.addEventListener(
        "click",
        () => {

          const username =
            emailInput.value.trim();

          const password =
            passwordInput.value;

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

            errorMsg.textContent =
              "";

            successPopup.style.display =
              "flex";

            return;
          }

          errorMsg.textContent =
            "Invalid username or password.";
        }
      );

      // Close Popup
      closePopup.addEventListener(
        "click",
        () => {

          successPopup.style.display =
            "none";
        }
      );
    }

  }, []);

  return (
    <div
      ref={shadowHostRef}
    ></div>
  );
}
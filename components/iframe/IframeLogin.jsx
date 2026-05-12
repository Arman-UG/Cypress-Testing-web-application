"use client";

export default function IframeLogin() {

  const iframeContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body{
            font-family:Arial;
            padding:20px;
          }

          .iframe-form{
            display:flex;
            flex-direction:column;
            gap:10px;
          }

          input{
            padding:10px;
          }

          button{
            padding:10px;
            cursor:pointer;
          }
        </style>
      </head>

      <body>

        <div class="iframe-form">

          <h2>Iframe Login</h2>

          <input
            type="email"
            placeholder="Email"
            data-testid="iframe-email"
          />

          <input
            type="password"
            placeholder="Password"
            data-testid="iframe-password"
          />

          <button
            data-testid="login-btn"
          >
            Login
          </button>

        </div>

      </body>
    </html>
  `;

  return (

    <iframe
      srcDoc={iframeContent}
      width="400"
      height="300"
      style={{
        border: "5px solid black",
        borderRadius: "10px",
        marginTop: "20px"
      }}
    />

  );
}
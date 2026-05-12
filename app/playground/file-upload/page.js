"use client";

import { useEffect, useState } from "react";

export default function FileUploadPage() {

  const [selectedFile,
    setSelectedFile]
    = useState(null);

  const [preview, setPreview]
    = useState("");

  const [progress, setProgress]
    = useState(0);

  const [uploading, setUploading]
    = useState(false);

  const [success, setSuccess]
    = useState(false);

  const [error, setError]
    = useState("");

  // Handle File Selection
  const handleFileChange = (e) => {

    const file =
      e.target.files[0];

    setError("");

    setSuccess(false);

    if (!file) return;

    // File Validation
    if (
      !file.type.includes(
        "image"
      )
    ) {

      setError(
        "Only image files are allowed."
      );

      return;
    }

    setSelectedFile(file);

    setPreview(
      URL.createObjectURL(file)
    );
  };

  // Fake Upload Progress
  useEffect(() => {

    let interval;

    if (
      uploading &&
      progress < 100
    ) {

      interval = setInterval(() => {

        setProgress((prev) =>
          prev + 10
        );

      }, 300);
    }

    // Upload Completed
    if (progress === 100) {

      setUploading(false);

      setSuccess(true);
    }

    return () =>
      clearInterval(interval);

  }, [uploading, progress]);

  // Start Upload
  const handleUpload = () => {

    if (!selectedFile) {

      setError(
        "Please select a file."
      );

      return;
    }

    setProgress(0);

    setSuccess(false);

    setUploading(true);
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
          width:"500px",
          background:"white",
          borderRadius:"24px",
          padding:"35px",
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
            File Upload Playground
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
            with file upload,
            image preview,
            progress bar,
            validation,
            and upload states.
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
            • File upload flow
          </div>

          <div>
            • Image preview rendering
          </div>

          <div>
            • Upload progress bar
          </div>

          <div>
            • Upload success message
          </div>

          <div>
            • Invalid file validation
          </div>

          <div>
            • Disabled upload button
          </div>

          <div>
            • Progress completion
          </div>

        </div>

        <input
          type="file"
          onChange={handleFileChange}
          data-testid="file-input"
          style={{
            width:"100%",
            padding:"12px",
            border:
              "1px solid #d1d5db",
            borderRadius:"12px",
            background:"#fff",
            cursor:"pointer"
          }}
        />

        {preview && (

          <img
            src={preview}
            alt="Preview"
            data-testid="image-preview"
            style={{
              width:"100%",
              height:"260px",
              objectFit:"cover",
              borderRadius:"16px",
              border:
                "1px solid #d1d5db"
            }}
          />

        )}

        <button
          onClick={handleUpload}
          disabled={uploading}
          data-testid="upload-btn"
          style={{
            width:"100%",
            padding:"14px",
            border:"none",
            borderRadius:"12px",
            background:
              uploading
                ? "#9ca3af"
                : "#4f46e5",
            color:"white",
            fontSize:"16px",
            fontWeight:"bold",
            cursor:
              uploading
                ? "not-allowed"
                : "pointer"
          }}
        >

          {uploading
            ? "Uploading..."
            : "Upload File"}

        </button>

        {/* Progress Bar */}

        {uploading && (

          <div
            style={{
              width:"100%",
              height:"22px",
              borderRadius:"12px",
              overflow:"hidden",
              background:"#e5e7eb"
            }}
          >

            <div
              data-testid="progress-bar"
              style={{
                width:`${progress}%`,
                height:"100%",
                background:"#22c55e",
                transition:"0.3s"
              }}
            />

          </div>

        )}

        {/* Success */}

        {success && (

          <div
            data-testid="success-message"
            style={{
              padding:"14px",
              borderRadius:"12px",
              background:"#ecfdf5",
              border:
                "1px solid #bbf7d0",
              color:"#166534",
              fontWeight:"600",
              textAlign:"center"
            }}
          >
            File uploaded successfully!
          </div>

        )}

        {/* Error */}

        {error && (

          <div
            data-testid="error-message"
            style={{
              padding:"14px",
              borderRadius:"12px",
              background:"#fef2f2",
              border:
                "1px solid #fecaca",
              color:"#b91c1c",
              fontWeight:"500",
              textAlign:"center"
            }}
          >

            {error}

          </div>

        )}

      </div>

    </div>
  );
}
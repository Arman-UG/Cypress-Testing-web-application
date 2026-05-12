"use client";

import { useState } from "react";

const images = [

  {
    id:1,
    src:
      "https://picsum.photos/400/250?random=1"
  },

  {
    id:2,
    src:
      "https://broken-link-image.jpg"
  },

  {
    id:3,
    src:
      "https://picsum.photos/400/250?random=3"
  },

  {
    id:4,
    src:
      "https://invalid-image-url.png"
  },

  {
    id:5,
    src:
      "https://picsum.photos/400/250?random=5"
  }

];

export default function BrokenImagesPage() {

  const [failedImages,
    setFailedImages]
    = useState([]);

  const handleImageError = (id) => {

    setFailedImages((prev) => [

      ...prev,
      id

    ]);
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
          width:"520px",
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
            Broken Images Playground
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
            with broken images,
            fallback handling,
            image validation,
            and error states.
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
            • Broken image handling
          </div>

          <div>
            • Fallback UI rendering
          </div>

          <div>
            • Image visibility
          </div>

          <div>
            • onError event behavior
          </div>

          <div>
            • Multiple image states
          </div>

          <div>
            • Valid vs invalid images
          </div>

          <div>
            • Grid rendering behavior
          </div>

        </div>

      </div>

      <div
        style={{
          width:"100%",
          maxWidth:"1200px",
          display:"grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(320px,1fr))",
          gap:"24px"
        }}
      >

        {images.map((image) => (

          <div
            key={image.id}
            style={{
              background:"white",
              borderRadius:"20px",
              overflow:"hidden",
              boxShadow:
                "0 8px 24px rgba(0,0,0,0.08)",
              border:
                "1px solid #e5e7eb",
              display:"flex",
              flexDirection:"column"
            }}
          >

            {!failedImages.includes(
              image.id
            ) ? (

              <img
                src={image.src}

                alt={
                  `Product ${image.id}`
                }

                data-testid="product-image"

                onError={() =>
                  handleImageError(
                    image.id
                  )
                }

                style={{
                  width:"100%",
                  height:"250px",
                  objectFit:"cover"
                }}
              />

            ) : (

              <div
                data-testid="fallback-image"

                style={{
                  width:"100%",
                  height:"250px",
                  background:"#e5e7eb",
                  display:"flex",
                  justifyContent:"center",
                  alignItems:"center",
                  color:"#6b7280",
                  fontSize:"20px",
                  fontWeight:"600",
                  textAlign:"center",
                  padding:"20px"
                }}
              >
                Image Failed
                to Load
              </div>

            )}

            <div
              style={{
                padding:"18px"
              }}
            >

              <p
                style={{
                  margin:"0",
                  color:"#111827",
                  fontWeight:"600",
                  fontSize:"16px"
                }}
              >
                Product {image.id}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}
"use client";

import { useEffect, useRef, useState } from "react";

const images = Array.from(
  { length: 12 },
  (_, index) => ({
    id: index + 1,
    src:
      `https://picsum.photos/400/250?random=${index + 1}`
  })
);

export default function LazyLoadingPage() {

  const [loadedImages,
    setLoadedImages]
    = useState([]);

  const imageRefs = useRef([]);

  // Intersection Observer
  useEffect(() => {

    const observer =
      new IntersectionObserver(

        (entries) => {

          entries.forEach((entry) => {

            if (
              entry.isIntersecting
            ) {

              const imageId =
                Number(
                  entry.target
                    .dataset.id
                );

              // Fake loading delay
              setTimeout(() => {

                setLoadedImages(
                  (prev) => [

                    ...new Set([
                      ...prev,
                      imageId
                    ])

                  ]
                );

              }, 1500);
            }
          });

        },

        {
          threshold:0.3
        }
      );

    imageRefs.current.forEach(
      (image) => {

        if (image) {

          observer.observe(image);
        }
      }
    );

    return () => {

      imageRefs.current.forEach(
        (image) => {

          if (image) {

            observer.unobserve(image);
          }
        }
      );
    };

  }, []);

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
            Lazy Loading Playground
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
            with lazy loading images,
            placeholders, scrolling,
            and Intersection Observer.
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
            • Lazy image loading
          </div>

          <div>
            • Scroll behavior
          </div>

          <div>
            • Placeholder visibility
          </div>

          <div>
            • Image rendering after
            viewport intersection
          </div>

          <div>
            • Delayed image loading
          </div>

          <div>
            • Multiple image handling
          </div>

          <div>
            • Visibility assertions
          </div>

        </div>

      </div>

      <div
        style={{
          display:"flex",
          flexDirection:"column",
          gap:"40px",
          alignItems:"center"
        }}
      >

        {images.map((image, index) => (

          <div
            key={image.id}

            ref={(element) =>
              imageRefs.current[index]
                = element
            }

            data-id={image.id}

            style={{
              width:"420px",
              height:"260px",
              border:
                "1px solid #d1d5db",
              borderRadius:"18px",
              overflow:"hidden",
              background:"white",
              boxShadow:
                "0 6px 20px rgba(0,0,0,0.08)",
              display:"flex",
              justifyContent:"center",
              alignItems:"center"
            }}
          >

            {loadedImages.includes(
              image.id
            ) ? (

              <img
                src={image.src}

                alt={
                  `Product ${image.id}`
                }

                loading="lazy"

                data-testid="lazy-image"

                style={{
                  width:"100%",
                  height:"100%",
                  objectFit:"cover"
                }}
              />

            ) : (

              <div
                data-testid="image-placeholder"

                style={{
                  width:"100%",
                  height:"100%",
                  background:"#e5e7eb",
                  display:"flex",
                  justifyContent:"center",
                  alignItems:"center",
                  color:"#6b7280",
                  fontWeight:"600",
                  fontSize:"16px"
                }}
              >
                Loading Image...
              </div>

            )}

          </div>

        ))}

      </div>

    </div>
  );
}
"use client";


import { useEffect, useState } from "react";

const allProducts = Array.from(
  { length: 100 },
  (_, index) => `Product ${index + 1}`
);

export default function InfiniteScrollPage() {

  const [visibleProducts, setVisibleProducts] = useState([]);

  const [loading, setLoading] = useState(false);

  // Fake API Loader
  const loadMoreProducts = async () => {

    setLoading(true);

    // Fake API Delay
    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    setVisibleProducts((prev) => [

      ...prev,

      ...allProducts.slice(
        prev.length,
        prev.length + 10
      )

    ]);

    setLoading(false);
  };

  // Initial Load
  useEffect(() => {

    loadMoreProducts();

  }, []);

  // Scroll Listener
  useEffect(() => {

    const handleScroll = () => {

      const scrollTop = window.scrollY;

      const windowHeight = window.innerHeight;

      const fullHeight = document.body.scrollHeight;

      // Detect bottom
      if (
        scrollTop + windowHeight >= fullHeight - 100
        && !loading
      ) {

        loadMoreProducts();
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {

      window.removeEventListener("scroll", handleScroll);
    };

  }, [loading, visibleProducts]);


  return (

    <div
      style={{
        padding:"40px"
      }}
    >

      <h1>Infinite Scroll Playground</h1>

      <div
        style={{
          display:"flex",
          flexDirection:"column",
          gap:"15px",
          marginTop:"30px"
        }}
      >

        {visibleProducts.map((product, index) => (

          <div
            key={index}
            data-testid="product-card"
            style={{
              padding:"20px",
              border:"1px solid #ccc",
              borderRadius:"5px"
            }}
          >
            {product}
          </div>

        ))}

      </div>

      {loading && (

        <p
          style={{
            marginTop:"20px"
          }}
          data-testid="loading-text"
        >
          Loading more products...
        </p>

      )}

    </div>
  );
}
"use client";

import { useEffect, useState } from "react";

const allItems = Array.from(
  { length: 1000 },
  (_, index) => `Virtualized Item ${index + 1}`
);

export default function VirtualizedDomPage() {

  const [visibleItems, setVisibleItems]
    = useState([]);

  const ITEMS_PER_VIEW = 20;

  // Initial Render
  useEffect(() => {

    setVisibleItems(
      allItems.slice(0, ITEMS_PER_VIEW)
    );

  }, []);

  // Virtual Scroll Logic
  useEffect(() => {

    const handleScroll = () => {

      const scrollTop = window.scrollY;

      const itemHeight = 80;

      const startIndex =
        Math.floor(scrollTop / itemHeight);

      const endIndex =
        startIndex + ITEMS_PER_VIEW;

      setVisibleItems(
        allItems.slice(startIndex, endIndex)
      );
    };

    window.addEventListener("scroll", handleScroll);

    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };

  }, []);

  return (

    <div
      style={{
        minHeight:"8000px",
        padding:"40px"
      }}
    >

      <h1>Virtualized DOM Lab</h1>

      <p>
        Only visible items exist in DOM.
      </p>

      <div
        style={{
          display:"flex",
          flexDirection:"column",
          gap:"10px",
          marginTop:"40px"
        }}
      >

        {visibleItems.map((item,index) => (

          <div
            key={item}
            data-testid="virtual-item"
            style={{
              height:"60px",
              border:"1px solid #ccc",
              display:"flex",
              alignItems:"center",
              padding:"10px"
            }}
          >

            {item}

          </div>

        ))}

      </div>

    </div>
  );
}
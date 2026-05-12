"use client";

import { useEffect, useState } from "react";

const products = [
  "iPhone 15",
  "Samsung Galaxy S24",
  "MacBook Pro",
  "Gaming Mouse",
  "Bluetooth Speaker",
  "Wireless Keyboard",
  "Nike Shoes",
  "Puma T-shirt",
  "Dell Laptop",
  "Sony Headphones"
];

export default function DebounceSearchPage() {

  const [search, setSearch]
    = useState("");

  const [debouncedSearch,
    setDebouncedSearch]
    = useState("");

  const [loading, setLoading]
    = useState(false);

  const [results, setResults]
    = useState([]);

  // Debounce Logic
  useEffect(() => {

    setLoading(true);

    const timer = setTimeout(() => {

      setDebouncedSearch(search);

      setLoading(false);

    }, 1000);

    return () =>
      clearTimeout(timer);

  }, [search]);

  // Fake Search API
  useEffect(() => {

    if (!debouncedSearch) {

      setResults([]);

      return;
    }

    const filteredProducts =
      products.filter((product) =>

        product
          .toLowerCase()
          .includes(
            debouncedSearch
              .toLowerCase()
          )
      );

    setResults(filteredProducts);

  }, [debouncedSearch]);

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
            Debounce Search
          </h1>

          <p
            style={{
              marginTop:"10px",
              color:"#6b7280",
              lineHeight:"1.6",
              fontSize:"15px"
            }}
          >
            Practice search automation
            with debounce delay and
            dynamic search results.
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
            • Input typing behavior
          </div>

          <div>
            • Debounce delay
            (1 second)
          </div>

          <div>
            • Loading text visibility
          </div>

          <div>
            • Search result filtering
          </div>

          <div>
            • Multiple result handling
          </div>

          <div>
            • No result scenarios
          </div>

          <div>
            • Case insensitive search
          </div>

        </div>

        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          data-testid="search-input"
          style={{
            width:"100%",
            padding:"14px",
            border:
              "1px solid #d1d5db",
            borderRadius:"12px",
            fontSize:"16px",
            outline:"none"
          }}
        />

        {loading && (

          <p
            data-testid="loading-text"
            style={{
              margin:"0",
              color:"#4f46e5",
              fontWeight:"600",
              textAlign:"center"
            }}
          >
            Loading...
          </p>

        )}

        <div
          style={{
            width:"100%",
            display:"flex",
            flexDirection:"column",
            gap:"12px"
          }}
        >

          {results.length > 0 ? (

            results.map((item, index) => (

              <div
                key={index}
                data-testid="search-result"
                style={{
                  padding:"14px",
                  border:
                    "1px solid #d1d5db",
                  borderRadius:"12px",
                  background:"#f9fafb",
                  color:"#111827",
                  fontWeight:"500"
                }}
              >

                {item}

              </div>

            ))

          ) : (

            debouncedSearch &&
            !loading && (

              <div
                data-testid="no-results"
                style={{
                  padding:"14px",
                  borderRadius:"12px",
                  background:"#fef2f2",
                  border:
                    "1px solid #fecaca",
                  color:"#b91c1c",
                  textAlign:"center",
                  fontWeight:"500"
                }}
              >
                No products found
              </div>

            )

          )}

        </div>

      </div>

    </div>
  );
}
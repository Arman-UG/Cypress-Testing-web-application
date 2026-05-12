"use client";

const products = [

  {
    id:1,
    name:"iPhone 15",
    price:"₹79,999"
  },

  {
    id:2,
    name:"MacBook Pro",
    price:"₹1,49,999"
  },

  {
    id:3,
    name:"Gaming Mouse",
    price:"₹2,999"
  },

  {
    id:4,
    name:"Samsung TV",
    price:"₹59,999"
  }

];

export default function DuplicateElementsPage() {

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
            Duplicate Elements Lab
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
            with duplicate buttons,
            repeated forms,
            shared selectors,
            and scoped element handling.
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
            • Duplicate button handling
          </div>

          <div>
            • Multiple matching selectors
          </div>

          <div>
            • Scoped searching with
            .within()
          </div>

          <div>
            • Duplicate form handling
          </div>

          <div>
            • Product specific actions
          </div>

          <div>
            • nth element selection
          </div>

          <div>
            • Shared data-testid usage
          </div>

        </div>

      </div>

      {/* Product Cards */}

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

        {products.map((product) => (

          <div
            key={product.id}

            className="product-card"

            data-testid="product-card"

            style={{
              background:"white",
              borderRadius:"20px",
              padding:"24px",
              display:"flex",
              flexDirection:"column",
              gap:"14px",
              boxShadow:
                "0 8px 24px rgba(0,0,0,0.08)",
              border:"1px solid #e5e7eb"
            }}
          >

            <h2
              style={{
                margin:"0",
                color:"#111827"
              }}
            >
              {product.name}
            </h2>

            <p
              style={{
                margin:"0",
                color:"#6b7280",
                fontWeight:"600",
                fontSize:"16px"
              }}
            >
              {product.price}
            </p>

            {/* Duplicate Buttons */}

            <button
              style={{
                width:"100%",
                padding:"12px",
                border:"none",
                borderRadius:"10px",
                background:"#4f46e5",
                color:"white",
                fontWeight:"bold",
                cursor:"pointer"
              }}
            >
              Add to Cart
            </button>

            <button
              style={{
                width:"100%",
                padding:"12px",
                border:"none",
                borderRadius:"10px",
                background:"#16a34a",
                color:"white",
                fontWeight:"bold",
                cursor:"pointer"
              }}
            >
              Buy Now
            </button>

            <button
              style={{
                width:"100%",
                padding:"12px",
                border:"none",
                borderRadius:"10px",
                background:"#6366f1",
                color:"white",
                fontWeight:"bold",
                cursor:"pointer"
              }}
            >
              View Details
            </button>

          </div>

        ))}

      </div>

      {/* Duplicate Forms */}

      <div
        style={{
          width:"100%",
          maxWidth:"1200px",
          marginTop:"20px"
        }}
      >

        <div
          style={{
            background:"white",
            borderRadius:"24px",
            padding:"35px",
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.12)",
            border:"1px solid #e5e7eb",
            display:"flex",
            flexDirection:"column",
            gap:"24px"
          }}
        >

          <h2
            style={{
              margin:"0",
              color:"#111827"
            }}
          >
            Duplicate Login Forms
          </h2>

          <div
            style={{
              display:"flex",
              gap:"24px",
              flexWrap:"wrap"
            }}
          >

            {/* Form 1 */}

            <form
              data-testid="login-form"

              style={{
                flex:"1",
                minWidth:"320px",
                background:"#f9fafb",
                borderRadius:"18px",
                padding:"24px",
                display:"flex",
                flexDirection:"column",
                gap:"14px",
                border:
                  "1px solid #e5e7eb"
              }}
            >

              <h3
                style={{
                  margin:"0",
                  color:"#111827"
                }}
              >
                User Login
              </h3>

              <input
                type="email"
                placeholder="Email"

                style={{
                  width:"100%",
                  padding:"14px",
                  border:
                    "1px solid #d1d5db",
                  borderRadius:"12px",
                  fontSize:"15px",
                  outline:"none"
                }}
              />

              <input
                type="password"
                placeholder="Password"

                style={{
                  width:"100%",
                  padding:"14px",
                  border:
                    "1px solid #d1d5db",
                  borderRadius:"12px",
                  fontSize:"15px",
                  outline:"none"
                }}
              />

              <button
                style={{
                  width:"100%",
                  padding:"12px",
                  border:"none",
                  borderRadius:"10px",
                  background:"#4f46e5",
                  color:"white",
                  fontWeight:"bold",
                  cursor:"pointer"
                }}
              >
                Login
              </button>

            </form>

            {/* Form 2 */}

            <form
              data-testid="login-form"

              style={{
                flex:"1",
                minWidth:"320px",
                background:"#f9fafb",
                borderRadius:"18px",
                padding:"24px",
                display:"flex",
                flexDirection:"column",
                gap:"14px",
                border:
                  "1px solid #e5e7eb"
              }}
            >

              <h3
                style={{
                  margin:"0",
                  color:"#111827"
                }}
              >
                Admin Login
              </h3>

              <input
                type="email"
                placeholder="Email"

                style={{
                  width:"100%",
                  padding:"14px",
                  border:
                    "1px solid #d1d5db",
                  borderRadius:"12px",
                  fontSize:"15px",
                  outline:"none"
                }}
              />

              <input
                type="password"
                placeholder="Password"

                style={{
                  width:"100%",
                  padding:"14px",
                  border:
                    "1px solid #d1d5db",
                  borderRadius:"12px",
                  fontSize:"15px",
                  outline:"none"
                }}
              />

              <button
                style={{
                  width:"100%",
                  padding:"12px",
                  border:"none",
                  borderRadius:"10px",
                  background:"#4f46e5",
                  color:"white",
                  fontWeight:"bold",
                  cursor:"pointer"
                }}
              >
                Login
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}
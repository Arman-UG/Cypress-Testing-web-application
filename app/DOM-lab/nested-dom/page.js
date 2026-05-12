"use client";

const products = [

  {
    id:1,
    name:"iPhone 15"
  },

  {
    id:2,
    name:"MacBook Pro"
  },

  {
    id:3,
    name:"Gaming Mouse"
  }

];

export default function NestedDomPage() {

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
          width:"700px",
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
            Nested DOM Lab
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
            with deeply nested DOM
            structures,
            duplicate buttons,
            and complex selectors.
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
            • Deeply nested selectors
          </div>

          <div>
            • Traversing parent and
            child elements
          </div>

          <div>
            • Duplicate button handling
          </div>

          <div>
            • Scoped element searching
          </div>

          <div>
            • Product specific actions
          </div>

          <div>
            • Complex DOM traversal
          </div>

          <div>
            • data-testid usage
          </div>

        </div>

      </div>

      <div
        style={{
          width:"700px",
          display:"flex",
          flexDirection:"column",
          gap:"24px"
        }}
      >

        {products.map((product) => (

          <div
            key={product.id}

            className="outer-wrapper"

            style={{
              background:"white",
              borderRadius:"20px",
              padding:"24px",
              boxShadow:
                "0 8px 24px rgba(0,0,0,0.08)",
              border:"1px solid #e5e7eb"
            }}
          >

            <div className="middle-wrapper">

              <section className="product-section">

                <article className="product-card">

                  <div className="content-wrapper">

                    <div className="product-info">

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
                          marginTop:"10px",
                          color:"#6b7280",
                          lineHeight:"1.6"
                        }}
                      >
                        Premium Product
                        Description
                      </p>

                    </div>

                    <div
                      className="action-wrapper"

                      style={{
                        marginTop:"18px"
                      }}
                    >

                      <div className="button-container">

                        <span className="button-wrapper">

                          <button
                            data-testid={
                              `cart-btn-${product.id}`
                            }

                            style={{
                              width:"100%",
                              padding:"14px",
                              border:"none",
                              borderRadius:"12px",
                              background:"#4f46e5",
                              color:"white",
                              fontSize:"16px",
                              fontWeight:"bold",
                              cursor:"pointer"
                            }}
                          >
                            Add to Cart
                          </button>

                        </span>

                      </div>

                    </div>

                  </div>

                </article>

              </section>

            </div>

          </div>

        ))}

      </div>

      {/* Duplicate Nested Structure */}

      <div
        style={{
          width:"700px",
          background:"white",
          borderRadius:"24px",
          padding:"35px",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.12)",
          border:"1px solid #e5e7eb",
          display:"flex",
          flexDirection:"column",
          gap:"22px"
        }}
      >

        <h2
          style={{
            margin:"0",
            color:"#111827"
          }}
        >
          Duplicate Nested Buttons
        </h2>

        <div
          style={{
            display:"flex",
            flexDirection:"column",
            gap:"16px"
          }}
        >

          <div>

            <div>

              <div>

                <button
                  style={{
                    width:"100%",
                    padding:"14px",
                    border:"none",
                    borderRadius:"12px",
                    background:"#6366f1",
                    color:"white",
                    fontSize:"15px",
                    fontWeight:"bold",
                    cursor:"pointer"
                  }}
                >
                  Submit
                </button>

              </div>

            </div>

          </div>

          <div>

            <div>

              <div>

                <button
                  style={{
                    width:"100%",
                    padding:"14px",
                    border:"none",
                    borderRadius:"12px",
                    background:"#6366f1",
                    color:"white",
                    fontSize:"15px",
                    fontWeight:"bold",
                    cursor:"pointer"
                  }}
                >
                  Submit
                </button>

              </div>

            </div>

          </div>

          <div>

            <div>

              <div>

                <button
                  style={{
                    width:"100%",
                    padding:"14px",
                    border:"none",
                    borderRadius:"12px",
                    background:"#6366f1",
                    color:"white",
                    fontSize:"15px",
                    fontWeight:"bold",
                    cursor:"pointer"
                  }}
                >
                  Submit
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
import Link from "next/link";

export default function EcommerceLabPage() {

  return (

    <div
      style={{
        minHeight:"100vh",
        padding:"40px",
        display:"flex",
        flexDirection:"column",
        gap:"20px"
      }}
    >

      <h1>Ecommerce Lab</h1>

      <Link href="/ecommerce-lab/cart-sync">
        <button>
          Cart Synchronization
        </button>
      </Link>

      <Link href="/ecommerce-lab/inventory-race">
        <button>
          Inventory Race Condition
        </button>
      </Link>

      <Link href="/ecommerce-lab/payment-failure">
        <button>
          Payment Failure
        </button>
      </Link>

      <Link href="/ecommerce-lab/checkout-flow">
        <button>
          Checkout Flow
        </button>
      </Link>

      <Link href="/ecommerce-lab/coupon-engine">
        <button>
          Coupons
        </button>
      </Link>

      <Link href="/ecommerce-lab/stock-updates">
        <button>
          Live Stock Updates
        </button>
      </Link>

      <Link href="/ecommerce-lab/multi-tab-session">
        <button>
          Multiple Tab Session
        </button>
      </Link>

      <Link href="/ecommerce-lab/order-tracking">
        <button>
          Order tracking
        </button>
      </Link>

        <Link href="/ecommerce-lab/wishlist-sync">
        <button>
          Wishlist page
        </button>
      </Link>

    </div>

  );
}
import Link from "next/link";

export default function ApiLabPage() {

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

      <h1>API Lab</h1>

      <Link href="/api-lab/slow-api">
        <button>
          Slow API
        </button>
      </Link>

      <Link href="/api-lab/partial-response">
        <button>
          Partial Response API
        </button>
      </Link>

      <Link href="/api-lab/retry-logic">
        <button>
          Retry Logic API
        </button>
      </Link>

      <Link href="/api-lab/unauthorized">
        <button>
          Unauthorized API
        </button> 
      </Link>

      <Link href="/api-lab/rate-limit">
        <button>
          Rate Limited API
        </button> 
      </Link>
      
      <Link href="/api-lab/api-failure">
        <button>
          API Failure Simulation
        </button> 
      </Link>

      <Link href="/api-lab/stale-data">
        <button>
          Stale Data
        </button>
      </Link>

      <Link href="/api-lab/websocket-updates">
        <button>
          WebSocket Updates
        </button>
      </Link>

    </div>

  );
}
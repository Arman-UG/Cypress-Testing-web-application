import Link from "next/link";

export default function DomLabPage() {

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

      <h1>DOM Lab</h1>

      <Link href="/DOM-lab/dynamic-selectors">
        <button>
          Dynamic Selectors
        </button>
      </Link>

      <Link href="/DOM-lab/hidden-elements">
        <button>
          Hidden Elements
        </button>
      </Link>

      <Link href="/DOM-lab/nested-dom">
        <button>
          Nested DOM
        </button>
      </Link>

      <Link href="/DOM-lab/duplicate-elements">
        <button>
          Duplicate Elements
        </button>
      </Link>

      <Link href="/DOM-lab/detached-elements">
        <button>
          Detached Elements
        </button>
      </Link>
      
      <Link href="/DOM-lab/virtualized-dom">
        <button>
          Virtualized DOM
        </button>
      </Link>

    </div>
  );
}
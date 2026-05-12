import Link from "next/link";

export default function InteractionLabPage() {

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

      <h1>Interaction Lab</h1>

      <Link href="/interaction-lab/hover-states">
        <button>
          Hover States
        </button>
      </Link>

      <Link href="/interaction-lab/delayed-tooltip">
        <button>
          Delayed Tooltip
        </button>
      </Link>

      <Link href="/interaction-lab/mega-menu">
        <button>
          Mega Menu
        </button>
      </Link>

      <Link href="/interaction-lab/hover-preview">
        <button>
          Hover Preview
        </button>
      </Link>

      <Link href="/interaction-lab/nested-hover">
        <button>
          Nested Hover
        </button>
      </Link>

      <Link href="/interaction-lab/animated-hover">
        <button>
          Animated Hover
        </button>
      </Link>

      <Link href="/interaction-lab/hover-race">
        <button>
          Hover race
        </button>
      </Link>

    </div>

  );
}
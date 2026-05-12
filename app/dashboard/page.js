"use client";

export default function DashboardPage() {

  const handleLogout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";
  };

  return (

    <div>

      <h1>Dashboard</h1>

      <button onClick={handleLogout}>
        Logout
      </button>

    </div>
  );
}
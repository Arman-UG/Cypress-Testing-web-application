"use client";

import { useState, useEffect } from "react";

export default function Toast({ message, type = "info", duration = 3000 }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!isVisible) return null;

  const bgColor = {
    success: "bg-green-500",
    error: "bg-red-500",
    info: "bg-blue-500",
    warning: "bg-yellow-500",
  }[type];

  return (
    <div className={`${bgColor} text-white px-4 py-3 rounded shadow-lg mb-4`}>
      {message}
    </div>
  );
}

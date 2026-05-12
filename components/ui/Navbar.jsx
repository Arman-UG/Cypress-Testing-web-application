"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="font-bold text-xl">
            TestApp
          </Link>

          <div className="hidden md:flex space-x-4">
            <Link href="/" className="hover:text-gray-300">
              Home
            </Link>
            <Link href="/products" className="hover:text-gray-300">
              Products
            </Link>
            <Link href="/cart" className="hover:text-gray-300">
              Cart
            </Link>
            <Link href="/dashboard" className="hover:text-gray-300">
              Dashboard
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            ☰
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block hover:text-gray-300">
              Home
            </Link>
            <Link href="/products" className="block hover:text-gray-300">
              Products
            </Link>
            <Link href="/cart" className="block hover:text-gray-300">
              Cart
            </Link>
            <Link href="/dashboard" className="block hover:text-gray-300">
              Dashboard
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

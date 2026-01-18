"use client";

import { useState } from "react";
import Cookies from "js-cookie";
import Link from "next/link";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return !!Cookies.get("auth");
  });

  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold">ItemShop</div>

      <ul className="flex space-x-4">
        <li>
          <Link href="/" className="hover:text-gray-300">
            Home
          </Link>
        </li>

        <li>
          <Link href="/items" className="hover:text-gray-300">
            Items
          </Link>
        </li>

        {isLoggedIn ? (
          <li>
            <Link href="/add-item" className="hover:text-gray-300">
              Add Item
            </Link>
          </li>
        ) : (
          <li>
            <Link href="/login" className="hover:text-gray-300">
              Login
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

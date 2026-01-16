"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  const navLinks = (
    <>
      <li>
        <Link href="/">Home</Link>
      </li>
      <li>
        <Link href="/items">Items</Link>
      </li>
      {isLoggedIn && (
        <li>
          <Link href="/add-item">Add Item</Link>
        </li>
      )}
    </>
  );

useEffect(() => {
  const checkSession = () => {
    const session = Cookies.get("user-session");
    setIsLoggedIn(!!session);
  };
  checkSession();
}, []);


  const handleLogout = () => {
    Cookies.remove("user-session");
    setIsLoggedIn(false);
    router.push("/");
  };

  return (
    <div className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <h2 className="text-2xl font-extrabold tracking-wide">
          <span className="text-black">Items</span>
          <span className="text-blue-600">Shop</span>
        </h2>

        <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600 list-none">
          {navLinks}
        </nav>

        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="px-5 py-2 rounded-lg border border-gray-300 text-sm font-semibold hover:bg-red-500 hover:text-white hover:border-red-500 transition"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="px-5 py-2 rounded-lg bg-black text-white text-sm font-semibold hover:bg-gray-800 transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;

"use client";

import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">ItemsShop</h2>
            <p className="mt-3 text-gray-600 max-w-sm">
              Discover premium items to upgrade your lifestyle.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-3 text-gray-600">
              <li>
                <a href="#" className="hover:text-gray-900">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900">
                  Press Kit
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Connect</h3>
            <div className="flex gap-4">
              <a className="p-3 border rounded-full hover:bg-gray-100 transition">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 fill-gray-700"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 ..." />
                </svg>
              </a>
              <a className="p-3 border rounded-full hover:bg-gray-100 transition">
                YT
              </a>
              <a className="p-3 border rounded-full hover:bg-gray-100 transition">
                FB
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} ItemsShop. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

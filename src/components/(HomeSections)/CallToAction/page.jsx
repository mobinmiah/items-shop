import React from "react";
import Link from "next/link";

const CallToAction = () => {
  return (
    <section className="w-full bg-gray-900 py-20">
      <div className="max-w-5xl mx-auto px-6 text-center text-white">
        <h3 className="text-3xl lg:text-4xl font-extrabold leading-tight">
          Ready to Get Started?
        </h3>

        <p className="mt-4 text-gray-300 text-lg">
          Explore our collection or create your account now and start building
          your dream setup.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/items"
            className="px-8 py-3 rounded-lg bg-white text-gray-900 font-semibold 
                       hover:bg-gray-200 transition"
          >
            View Items
          </Link>

          <Link
            href="/login"
            className="px-8 py-3 rounded-lg border border-gray-500 text-white font-semibold 
                       hover:bg-gray-800 transition"
          >
            Create Account
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;

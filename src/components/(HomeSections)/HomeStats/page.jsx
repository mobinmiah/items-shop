import React from "react";

const HomeStats = () => {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-12">
          Our Impact in Numbers
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="rounded-2xl border p-8 text-center shadow-sm hover:shadow-md transition">
            <h3 className="text-4xl font-extrabold text-gray-900">12K+</h3>
            <p className="mt-2 text-gray-600 font-medium">Active Users</p>
          </div>

          <div className="rounded-2xl border p-8 text-center shadow-sm hover:shadow-md transition">
            <h3 className="text-4xl font-extrabold text-gray-900">48K+</h3>
            <p className="mt-2 text-gray-600 font-medium">Products Listed</p>
          </div>

          <div className="rounded-2xl border p-8 text-center shadow-sm hover:shadow-md transition">
            <h3 className="text-4xl font-extrabold text-gray-900">99.9%</h3>
            <p className="mt-2 text-gray-600 font-medium">System Uptime</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeStats;

import React from 'react';

const Features = () => {
    return (
      <div>
        <h2 className="text-2xl font-bold text-center mb-6">Features</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            ["Browse Items", "Explore our curated collection of premium items"],
            ["Easy Management", "Add and manage items with ease"],
            ["Secure Access", "Protected authentication for item management"],
          ].map(([title, desc]) => (
            <div key={title} className="card bg-base-100 shadow-xl p-6">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="opacity-70 mt-2">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
};

export default Features;
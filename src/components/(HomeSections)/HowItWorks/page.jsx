import React from 'react';

const HowItWorks = () => {
    return (
      <div>
        <h2 className="text-2xl font-bold text-center mb-6">How It Works</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {["Browse Items", "View Details", "Add New Items"].map((step, i) => (
            <div key={step} className="card bg-base-200 p-8 text-center shadow">
              <div className="text-3xl font-bold mb-2">0{i + 1}</div>
              <h3 className="text-xl font-semibold">{step}</h3>
            </div>
          ))}
        </div>
      </div>
    );
};

export default HowItWorks;
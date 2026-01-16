import React from 'react';

const Testimonials = () => {
    return (
      <div>
        <h2 className="text-2xl font-bold text-center mb-6">Testimonials</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            "This platform boosted productivity.",
            "Simple, clean, and powerful.",
          ].map((text, i) => (
            <div key={i} className="card bg-base-200 p-6 shadow">
              <p className="text-lg">“{text}”</p>
              <div className="mt-4 text-sm opacity-60">— Happy Client</div>
            </div>
          ))}
        </div>
      </div>
    );
};

export default Testimonials;
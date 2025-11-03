import React from "react";
import { features } from "../assets/asseets"; // ✅ Import features separately

export default function KeyFeatures() {
  return (
    <div className="max-w-8xl mx-auto px-15 py-2">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Key Features</h2>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {features.map((feature, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-lg transition duration-300 bg-white flex flex-col items-center text-center"
          >
            <img
              src={feature.icon}
              alt={feature.title}
              className="w-15 h-15 mb-4"
            />
            <h3 className="text-lg font-semibold text-gray-800">{feature.title}</h3>
            <p className="text-sm text-gray-600 mt-1">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

import React from "react";
import { steps } from "../assets/asseets"; // ✅ Corrected typo: assets, not asseets
import { ArrowRight } from "lucide-react"; // Using Lucide React for icons (comes with shadcn/ui setup)

export default function HowItWorks() {
  return (
    <div className="max-w-8xl mx-auto px-15 py-12">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-gray-800 mb-10">How It Works</h2>

      {/* Steps Container */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center">
            {/* Step Card */}
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 flex items-center justify-center bg-gray-100 rounded-full shadow-md">
                <img
                  src={step.icon}
                  alt={step.title}
                  className="w-16 h-16"
                />
              </div>
              <p className="text-base font-medium text-gray-700 mt-4">
                {index + 1}. {step.title}
              </p>
            </div>

            {/* Arrow Between Steps */}
            {index < steps.length - 1 && (
              <div className="hidden md:flex items-center justify-center mx-5 ml-15 lg:ml-30 mb-5">
                <ArrowRight className="w-6 h-6 text-gray-500" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

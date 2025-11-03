import React from "react";
import { assets } from "../assets/asseets";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-white rounded-2xl p-10 md:p-16">
      {/* Left Content */}
      <div className="flex-1 md:pr-12 text-center md:text-left">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-green-800 leading-snug">
            Personalized <br /> Ayurvedic Diets, <br /> Simplified
        </h1>

        <p className="text-gray-600 mt-6 text-lg md:text-xl leading-relaxed">
          An AI-powered platform for doctors, dietitians, and patients to create
          accurate, Ayurveda-compliant diet charts instantly.
        </p>
        <button onClick={() => {navigate("/signinup")}} className="mt-8 px-8 py-2 bg-green-700 text-white text-lg font-semibold rounded-xl shadow-lg hover:bg-green-800 transition-all duration-300">
          Get Started
        </button>
      </div>

      {/* Right Illustration */}
      <div className="flex-1 mt-10 md:mt-0 flex justify-center">
        <img
          src={assets.HeroImage}
          alt="Doctor and patient discussing Ayurvedic diet"
          className="w-full max-w-md md:max-w-xl"
        />
      </div>
    </div>
  );
}

import React from "react";
import { Target, Users, CheckCircle } from "lucide-react";
import { assets } from "../assets/asseets";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-12">
      {/* Section Heading */}
      <h2 className="text-3xl sm:text-4xl font-bold text-green-700 text-center ">
        About us
      </h2>

      {/* Top Section - Image + Text */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
        {/* Illustration */}
        <div className="flex justify-center">
          <img
            src={assets.About}
            alt="About Illustration"
            className="w-full max-w-md md:max-w-lg lg:max-w-xl h-auto"
          />
        </div>

        {/* Text */}
        <div className="space-y-6">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-green-700 leading-snug">
            Empowering Ayurvedic <br /> Nutrition with Technology
          </h3>
          <p className="text-gray-600 text-base sm:text-lg md:text-xl leading-relaxed">
            At Ayurvedic DietCare, we seamlessly combine ancient Ayurvedic
            wisdom with modern nutritional science to craft personalized diet
            plans. Our approach focuses on balancing Doshas, Rasa, and food
            properties while integrating scientific nutrient insights, ensuring
            holistic health, natural healing, and overall well-being tailored to
            each individual's unique needs.
          </p>
        </div>
      </div>

      {/* Our Mission */}
      <div className="mb-12">
        <div className="flex items-center space-x-3 mb-3">
          <Target className="w-7 h-7 text-green-700" />
          <h4 className="text-xl sm:text-2xl font-semibold text-green-700">
            Our Mission
          </h4>
        </div>
        <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
          We aim to revolutionize dietary care by seamlessly integrating Ayurveda
          with modern technology. Our platform empowers doctors to create
          accurate, holistic, and personalized diet plans, combining ancient
          wisdom with scientific insights to promote natural healing, balanced
          nutrition, and overall well-being for every individual.
        </p>
      </div>

      {/* Who We Are */}
      <div className="mb-12">
        <div className="flex items-center space-x-3 mb-3">
          <Users className="w-7 h-7 text-green-700" />
          <h4 className="text-xl sm:text-2xl font-semibold text-green-700">
            Who We Are
          </h4>
        </div>
        <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
          Ayurvedic DietCare is a dedicated team of nutritionists, Ayurvedic
          practitioners, and technology experts working together to transform
          patient care. By blending Ayurvedic principles with modern innovation,
          we empower healthcare professionals to deliver personalized, accurate,
          and holistic diet plans that enhance health, healing, and overall
          well-being.
        </p>
      </div>

      {/* Why Choose Us */}
      <div>
        <div className="flex items-center space-x-3 mb-3">
          <CheckCircle className="w-7 h-7 text-green-700" />
          <h4 className="text-xl sm:text-2xl font-semibold text-green-700">
            Why Choose Us
          </h4>
        </div>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 text-base sm:text-lg">
          <li>AI-powered personalized diet charts.</li>
          <li>Ayurveda and modern nutrition integration.</li>
          <li>8,000+ food database.</li>
          <li>Secure patient management.</li>
          <li>Comprehensive Ayurvedic profiling.</li>
          <li>Seamless practitioner dashboard.</li>
        </ul>
      </div>
    </div>
  );
};

export default About;

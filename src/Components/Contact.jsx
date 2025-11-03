import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { assets } from "../assets/asseets";

const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-green-700 mb-10">
        Contact Us
      </h2>

      {/* Top Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
        {/* Illustration */}
        <div className="flex justify-center">
          <img
            src={assets.Contact}
            alt="Customer Support"
            className="w-full max-w-lg md:max-w-xl lg:max-w-2xl h-auto"
          />
        </div>

        {/* Text */}
        <div className="space-y-6">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-green-700">
            We’re Here to Help You!
          </h3>
          <p className="text-gray-600 text-base sm:text-lg md:text-xl  leading-relaxed">
            Have questions or need assistance? <br />
            Reach out to Ayurvedic DietCare today. <br />
            Our team is ready to guide you toward personalized Ayurvedic
            nutrition. <br />
            Start your journey to better health with us. <br />
            Connect now — we’d love to hear from you!
          </p>
        </div>
      </div>

      {/* Form + Contact Info */}
      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div>
          <h4 className="text-xl sm:text-3xl font-semibold text-green-700 mb-4">
            Contact Form
          </h4>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="tel"
              placeholder="Phone"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <textarea
              placeholder="Message"
              rows="4"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>
            <button
              type="submit"
              className="bg-green-700 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-800 transition w-full sm:w-auto"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl sm:text-3xl font-semibold text-green-700 mb-4">
            Contact Information
          </h4>
          <ul className="space-y-4 text-gray-700 text-base sm:text-lg">
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-green-700" />
              <span>+91-9874563210</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-green-700" />
              <span>support@ayurvedicdietcare.com</span>
            </li>
            <li className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-green-700" />
              <span>Ayurvedic DietCare HQ, New Delhi, India</span>
            </li>
          </ul>

          {/* Map */}
          <div className="mt-6 w-full h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden shadow-md">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.29072790591!2d77.20902131440666!3d28.613939791353988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfdc5efc6b7e5%3A0xd5b36b2ad9497ed!2sNew%20Delhi%2C%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1693980892045!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

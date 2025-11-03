import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { assets } from "../assets/asseets";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 px-6 md:px-16 lg:px-24 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20">
        {/* Logo & Description */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <img src={assets.logo} alt="AyurDietCare" className="w-44 h-10" />
          </div>
          <p className="text-gray-600 text-md leading-relaxed">
            Ayurvedic DietCare blends Ayurveda and modern nutrition to deliver
            personalized, AI-powered diet plans. With an 8,000+ food database,
            we help doctors create holistic, accurate diet charts for better
            health, natural healing, and overall well-being.
          </p>
        </div>

        {/* Company Links */}
        <div className="ml-0 md:ml-60">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Company</h3>
          <ul className="space-y-3">
            <li>
              <Link
                to="/"
                className="text-gray-600 font-semibold hover:text-green-700 transition-colors"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/aboutus"
                className="text-gray-600 font-semibold hover:text-green-700 transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/contactus"
                className="text-gray-600 font-semibold hover:text-green-700 transition-colors"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                to="/privacypolicy"
                className="text-gray-600 font-semibold hover:text-green-700 transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="ml-0 md:ml-60">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Follow Us</h3>
          <div className="flex flex-col gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="flex items-center gap-2 text-gray-600 hover:text-pink-600 transition-colors"
            >
              <span className="font-semibold">Instagram</span>
              <Instagram size={22} />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="flex items-center gap-2 text-gray-600 hover:text-sky-500 transition-colors"
            >
              <span className="font-semibold">Twitter</span>
              <Twitter size={22} />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <span className="font-semibold">Facebook</span>
              <Facebook size={22} />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
            >
              <span className="font-semibold">YouTube</span>
              <Youtube size={22} />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 mt-10 pt-6 text-center">
        <p className="text-gray-500 font-semibold text-md">
          © {new Date().getFullYear()} AyurDietCare. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

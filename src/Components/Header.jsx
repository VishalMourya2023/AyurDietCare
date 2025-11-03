import { assets } from "../assets/asseets";
import { useNavigate } from "react-router-dom";
import { useState, memo } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // Navigation items
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "About", path: "/aboutus" },
    { name: "Contact", path: "/contactus" },
  ];

  // Reusable styles for NavLinks
  const navLinkClass = ({ isActive }) =>
    `flex flex-col items-center gap-1 transition-colors duration-200 
     ${isActive ? "text-green-700 font-semibold" : "text-gray-700 hover:text-green-700"}`;

  const sidebarLinkClass = ({ isActive }) =>
    `text-lg font-medium transition-colors duration-200 
     ${isActive ? "text-green-900 underline underline-offset-4" : "text-gray-600 hover:text-green-700"}`;

  return (
    <header className="flex justify-between items-center  py-4 bg-white sticky ">
      {/* Logo */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img
          src={assets.logo}
          alt="AyurDietCare Logo"
          className="w-44 h-10 object-contain"
        />
      </div>

      {/* Desktop Navigation */}
      <ul className="hidden sm:flex gap-6 text-xl font-semibold">
        {navItems.map((item) => (
          <NavLink key={item.name} to={item.path} className={navLinkClass}>
            <p>{item.name}</p>
            <span
              className={`block w-8 h-[2px] rounded transition-all duration-300 ${
                location.pathname === item.path
                  ? "bg-green-700 opacity-100"
                  : "bg-green-700 opacity-0"
              }`}
            />
          </NavLink>
        ))}
      </ul>

      {/* Sign In / Up Button & Mobile Menu */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/signinup")}
          className="border border-green-700 text-green-700 font-semibold px-4 py-1 rounded-md hover:bg-green-700 hover:text-white transition"
        >
          Sign In/Up
        </button>

        {/* Hamburger Icon for Mobile */}
        <button
          className="md:hidden text-green-700"
          aria-label="Open Menu"
          onClick={() => setIsOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Sidebar for Mobile */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-50`}
      >
        {/* Sidebar Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <span className="text-xl font-bold text-green-700">
            Ayur<span className="text-green-900">Diet</span>Care
          </span>
          <button onClick={() => setIsOpen(false)} aria-label="Close Menu">
            <X size={28} className="text-green-700" />
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="flex flex-col gap-6 px-6 py-6">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={sidebarLinkClass}
            >
              {item.name}
            </NavLink>
          ))}

          {/* Sign In / Up button inside sidebar */}
          <button
            onClick={() => {
              navigate("/signinup");
              setIsOpen(false);
            }}
            className="border border-green-700 text-green-700 font-semibold px-4 py-2 rounded-md hover:bg-green-700 hover:text-white transition"
          >
            Sign In / Up
          </button>
        </nav>
      </div>

      {/* Overlay for Sidebar */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={() => setIsOpen(false)}
          aria-label="Close Sidebar Overlay"
        />
      )}
    </header>
  );
};

// ✅ Prevent unnecessary re-renders
export default memo(Header);

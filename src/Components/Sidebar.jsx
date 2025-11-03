import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Database,
  BarChart3,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { assets } from "../assets/asseets"; // ✅ Import your logo

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

 const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={20} /> },
  { name: "Patients", path: "/dashboard/patients", icon: <Users size={20} /> },
  { name: "Generate Diet Plan", path: "/dashboard/generate-diet", icon: <ClipboardList size={20} /> },
  { name: "Food Database", path: "/dashboard/food-database", icon: <Database size={20} /> },
  //{ name: "Reports", path: "/dashboard/reports", icon: <BarChart3 size={20} /> },
  //{ name: "Settings", path: "/dashboard/settings", icon: <Settings size={20} /> },
];


  return (
    <>
      {/* Fixed Toggle Button for Mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed left-4 top-[100px] z-50 bg-green-600 text-white p-2 focus:outline-none hover:bg-green-700 transition"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 w-64 bg-white h-screen  transition-transform duration-300 z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* ✅ Logo visible ONLY on mobile */}
        <div className={`flex justify-center items-center p-4 border-b border-gray-200 lg:hidden`}>
          <img
            src={assets.logo}
            alt="AyurDietCare Logo"
            className="w-40 h-12 object-contain"
          />
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-2 mt-4 lg:mt-6">
          <div className="flex flex-col items-center text-center bg-white  rounded-2xl p-4 w-60">
            {/* Image */}
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/044/846/309/small_2x/woman-doctor-standing-and-holding-tablet-on-isolated-transparent-background-free-png.png"
              alt="Doctor"
              className="w-40 h-40 object-cover rounded-full mb-2"
            />

            {/* Name */}
            <h3 className="text-lg font-bold text-green-700">Dr. Martini Deo</h3>

            {/* Title */}
            <p className="text-sm text-gray-600 mt-1">Work Stress Specialist</p>
          </div>

          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"} // ✅ Exact match only for Dashboard
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-3 rounded-lg cursor-pointer transition ${
                  isActive
                    ? "bg-green-100 text-green-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Overlay for Mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-40 lg:hidden z-30"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}

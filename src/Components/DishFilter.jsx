import React, { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import FoodCards from "./FoodCards";

const DishFilter = () => {
  const filters = [
    "All",
    "Breakfast",
    "Snacks",
    "Lunch",
    "Dinner",
    "National",
    "International",
  ];

  const categories = [
    { name: "All Menu", icon: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png" },
    { name: "Fruits", icon: "https://cdn-icons-png.flaticon.com/512/415/415733.png" },
    { name: "Vegetables", icon: "https://cdn-icons-png.flaticon.com/512/2909/2909765.png" },
    { name: "Salads", icon: "https://cdn-icons-png.flaticon.com/512/135/135620.png" },
    { name: "Soups", icon: "https://cdn-icons-png.flaticon.com/512/1046/1046785.png" },
    { name: "Smoothies", icon: "https://cdn-icons-png.flaticon.com/512/3480/3480740.png" },
    { name: "Whole Grains", icon: "https://cdn-icons-png.flaticon.com/512/701/701979.png" },
    { name: "Nuts & Seeds", icon: "https://cdn-icons-png.flaticon.com/512/1997/1997928.png" },
    { name: "Herbal Drinks", icon: "https://cdn-icons-png.flaticon.com/512/3050/3050158.png" },
    { name: "Low-fat Dairy", icon: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png" },
    { name: "Protein-rich", icon: "https://cdn-icons-png.flaticon.com/512/1997/1997908.png" },
    { name: "Ayurvedic", icon: "https://cdn-icons-png.flaticon.com/512/4326/4326886.png" },
  ];

  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All Menu");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      <div className="p-6 bg-white rounded-xl shadow-md">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Welcome Back, <span className="text-green-700">Dr. Martini Deo</span>
          </h2>

          {/* Search Bar */}
          <div className="relative w-full md:w-1/2">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          </div>

          {/* Add New Dish Button */}
          <button className="px-4 py-2 border border-green-600 text-green-700 rounded-full hover:bg-green-700 hover:text-white transition">
            Add New Dish
          </button>
        </div>

        {/* Filter Section */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="flex items-center gap-1 text-green-700 font-semibold text-lg">
            <SlidersHorizontal size={18} /> Filter
          </span>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-1 rounded-full transition ${
                selectedFilter === filter
                  ? "bg-green-500 text-white"
                  : "bg-green-100 text-green-700 hover:bg-green-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Categories Section */}
        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <div
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`flex flex-col items-center cursor-pointer min-w-[80px] rounded-xl p-3 transition ${
                selectedCategory === category.name
                  ? "bg-green-200 border-2 border-green-400"
                  : "bg-gray-50 hover:bg-green-50 border border-transparent"
              }`}
            >
              <img
                src={category.icon}
                alt={category.name}
                className="w-10 h-10 mb-2 object-contain"
              />
              <span
                className={`text-sm ${
                  selectedCategory === category.name
                    ? "text-green-800 font-semibold"
                    : "text-gray-700"
                }`}
              >
                {category.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Pass filters to FoodCards */}
      <FoodCards
        selectedFilter={selectedFilter}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
      />
    </>
  );
};

export default DishFilter;

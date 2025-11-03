import React from "react";
import { foodItems } from "../assets/asseets";

export default function FoodCards({ selectedFilter, selectedCategory, searchQuery }) {
  const filteredItems = foodItems.filter((item) => {
    const matchMeal =
      selectedFilter === "All" || item.mealType === selectedFilter;

    const matchCategory =
      selectedCategory === "All Menu" || item.category === selectedCategory;

    const matchSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase());

    return matchMeal && matchCategory && matchSearch;
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-green-700 mb-6">
        Healthy Food Recommendations
      </h1>

      {filteredItems.length === 0 ? (
        <p className="text-center text-gray-500">No food items found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 overflow-hidden border border-gray-400"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
                <p className="text-sm text-gray-700 mt-2">
                  <span className="font-semibold">Digestibility:</span> {item.digestibility}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Rasa:</span> {item.rasa}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Dosha Impact:</span> {item.doshaImpact}
                </p>
                <p className="text-sm text-gray-700 mb-4">
                  <span className="font-semibold">Virya Hot/Cold:</span> {item.viryaHotCold}
                </p>
                <div className="flex justify-between">
                  <button className="bg-green-100 text-green-700 border border-green-600 hover:bg-green-200 px-6 py-1 rounded-lg text-sm font-medium transition">
                    Add in diet
                  </button>
                  <button className="bg-green-700 text-white hover:bg-green-800 px-10 py-1 rounded-lg text-sm font-medium transition">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

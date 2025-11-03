import React, { useState } from "react";
import { tastes, Tridosha } from "../assets/asseets";

const AyurvedaInputs = () => {

  const [selectedTastes, setSelectedTastes] = useState([]);
  const [selectedTridosha, setSelectedTridosha] = useState([]);

  const [foodProperty, setFoodProperty] = useState("");
  const [digestibility, setDigestibility] = useState("");

  // Handle checkbox selection for 6 tastes
  const handleTasteChange = (taste) => {
    if (selectedTastes.includes(taste)) {
      setSelectedTastes(selectedTastes.filter((item) => item !== taste));
    } else {
      setSelectedTastes([...selectedTastes, taste]);
    }
  };

  // Handle checkbox selection for Tridosha balance
  const handleTridoshaChange = (item) => {
    if (selectedTridosha.includes(item)) {
      setSelectedTridosha(selectedTridosha.filter((t) => t !== item));
    } else {
      setSelectedTridosha([...selectedTridosha, item]);
    }
  };

  return (
    <div className="px-6 mt-[-140px] bg-gray-50 rounded-lg">
      {/* Title */}
      <h2 className="text-2xl font-semibold text-green-700 mb-4">
        Ayurveda Inputs
      </h2>

      {/* Two Panels: 6 Tastes & Tridosha Balance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* 6 Tests */}
        <div className="bg-green-100 p-5 rounded-lg">
          <h3 className="text-green-900 font-semibold mb-3">6 - Tests</h3>
          <div className="grid grid-cols-1 gap-2">
            {tastes.map((taste) => (
              <label key={taste} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={selectedTastes.includes(taste)}
                  onChange={() => handleTasteChange(taste)}
                  className="w-4 h-4 text-green-600 focus:ring-green-500 rounded"
                />
                <span className="text-gray-700 text-md">{taste}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Tridosha Balance */}
        <div className="bg-green-100 p-5 rounded-lg">
          <h3 className="text-green-900 font-semibold mb-3">Tridosha Balance</h3>
          <div className="grid grid-cols-1 gap-2">
            {Tridosha.map((tridosha) => (
              <label key={tridosha} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={selectedTridosha.includes(tridosha)}
                  onChange={() => handleTridoshaChange(tridosha)}
                  className="w-4 h-4 text-green-600 focus:ring-green-500 rounded"
                />
                <span className="text-gray-700 text-md">{tridosha}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Food Properties & Digestibility */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Food Properties */}
        <div>
          <h3 className="text-green-700 text-2xl font-semibold mb-2">
            Food Properties (Hot/Cold)
          </h3>
          <div className="flex gap-4">
            <button
              className={`px-4 py-2 border rounded-md w-1/2 ${
                foodProperty === "Sheetaguna (Cold)"
                  ? "bg-green-500 text-white"
                  : "bg-green-100 text-green-700"
              }`}
              onClick={() => setFoodProperty("Sheetaguna (Cold)")}
            >
              Sheeta guna (Cold)
            </button>
            <button
              className={`px-4 py-2 border rounded-md w-1/2 ${
                foodProperty === "Ushnaguna (Hot)"
                  ? "bg-green-500 text-white"
                  : "bg-green-100 text-green-700"
              }`}
              onClick={() => setFoodProperty("Ushnaguna (Hot)")}
            >
              Ushna guna (Hot)
            </button>
          </div>
        </div>

        {/* Digestibility */}
        <div>
          <h3 className="text-green-700 text-2xl font-semibold mb-2">Digestibility</h3>
          <div className="flex gap-4">
            <button
              className={`px-4 py-2 border rounded-md w-1/2 ${
                digestibility === "Easy to Digest"
                  ? "bg-green-500 text-white"
                  : "bg-green-100 text-green-700"
              }`}
              onClick={() => setDigestibility("Easy to Digest")}
            >
              Easy to Digest (Laghu)
            </button>
            <button
              className={`px-4 py-2 border rounded-md w-1/2 ${
                digestibility === "Hard to Digest"
                  ? "bg-green-500 text-white"
                  : "bg-green-100 text-green-700"
              }`}
              onClick={() => setDigestibility("Hard to Digest")}
            >
              Hard to Digest (Guru Ahara)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AyurvedaInputs;

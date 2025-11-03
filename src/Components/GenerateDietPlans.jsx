import React, { useState } from "react";

const GenerateDietPlans = () => {
  const diseases = [
    "Diabetes",
    "Heart disease",
    "Kidney disease",
    "Cancer",
    "Typhoid",
    "Metabolic",
    "Cardiovascular",
    "Liver disease",
    "Bone & mineral",
    "Hypertension (High BP)",
    "Celiac disease / gluten intolerance",
    "Lactose intolerance",
    "Obesity or underweight issues",
    "Gastrointestinal disorders",
    "Skin disease",
    "Hair fall",
  ];

  const [selectedDiseases, setSelectedDiseases] = useState([]);
  const [pregnancy, setPregnancy] = useState("");

  const handleDiseaseChange = (disease) => {
    if (selectedDiseases.includes(disease)) {
      setSelectedDiseases(selectedDiseases.filter((item) => item !== disease));
    } else {
      setSelectedDiseases([...selectedDiseases, disease]);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
        <div className="relative w-full md:w-1/2">
          <input
            type="text"
            placeholder="Search"
            className="w-full px-4 py-2 rounded-full border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <span className="absolute top-2.5 right-4 text-green-500">
            🔍
          </span>
        </div>
        <button className="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition">
          Add New Patient
        </button>
      </div>

      {/* Patient Details */}
      <h2 className="text-2xl font-semibold text-green-700 mb-3">Patient Details</h2>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-6">
        <input
          type="text"
          placeholder="Unique ID"
          className="border border-gray-400 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
        <input
          type="text"
          placeholder="Name"
          className="border border-gray-400 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
        <input
          type="text"
          placeholder="Gender"
          className="border border-gray-400 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
        <input
          type="number"
          placeholder="Age"
          className="border border-gray-400 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
        <input
          type="number"
          placeholder="Weight"
          className="border border-gray-400 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
        <input
          type="text"
          placeholder="Height"
          className="border border-gray-400 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
        <input
          type="text"
          placeholder="Activity Level (BMI)"
          className="col-span-2 border-gray-400 md:col-span-6 border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-green-400 outline-none"
        />
      </div>

      {/* Medical Conditions */}
      <h3 className="text-2xl font-semibold text-green-700 mb-2">
        Medical Condition (Disease)
      </h3>
      <div className="bg-green-100 p-5 rounded-lg mb-6">
        <h4 className="text-green-900 font-semibold mb-3">Disease</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {diseases.map((disease) => (
            <label key={disease} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedDiseases.includes(disease)}
                onChange={() => handleDiseaseChange(disease)}
                className="w-4 h-4 text-green-600 focus:ring-green-500 rounded"
              />
              <span className="text-gray-700 text-md">{disease}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Pregnancy Section */}
      <h3 className="text-2xl font-semibold text-green-700 mb-2">Pregnancy</h3>
      <div className="flex gap-4">
        <button
          className={`px-5 py-2 rounded-md border ${
            pregnancy === "Yes"
              ? "bg-green-500 text-white"
              : "bg-green-100 text-green-700"
          }`}
          onClick={() => setPregnancy("Yes")}
        >
          Yes
        </button>
        <button
          className={`px-5 py-2 rounded-md border ${
            pregnancy === "No"
              ? "bg-green-500 text-white"
              : "bg-green-100 text-green-700"
          }`}
          onClick={() => setPregnancy("No")}
        >
          No
        </button>
      </div>
    </div>
  );
};

export default GenerateDietPlans;

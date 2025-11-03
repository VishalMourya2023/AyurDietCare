import React from "react";

export default function DietSummaryCard() {
  return (
    <div className="bg-green-50 min-h-screen flex justify-center py-10 px-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-2xl p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-2">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3082/3082032.png"
              alt="logo"
              className="h-8 w-8"
            />
            <h1 className="text-xl font-bold text-green-800">Ayur<span className="text-green-600">Diet</span>Care</h1>
          </div>
          <h2 className="text-lg font-semibold text-green-700">Diet Plan</h2>
        </div>

        {/* Profile Info */}
        <div className="bg-green-50 rounded-xl p-4 mb-5 flex items-center">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/7/7d/Thanos_Infinity_War.jpeg"
            alt="profile"
            className="w-20 h-20 rounded-full object-cover border-2 border-green-300 mr-5"
          />
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-gray-700 text-sm">
            <p><span className="font-semibold">Name :</span> Thanos</p>
            <p><span className="font-semibold">Gender :</span> Male</p>
            <p><span className="font-semibold">ID :</span> Than9876543210</p>
            <p><span className="font-semibold">Disease :</span> Diabetes</p>
            <p><span className="font-semibold">Age :</span> 50 year</p>
            <p><span className="font-semibold">Age :</span> 50 year</p>
          </div>
        </div>

        {/* Diet Summary */}
        <div className="bg-green-50 rounded-xl p-4">
          <h3 className="text-lg font-semibold text-green-700 mb-3">Diet Summary</h3>
          <div className="grid grid-cols-5 gap-4 text-center text-gray-700">
            <div>
              <p className="font-semibold">Calories</p>
              <p>1800 kcal</p>
            </div>
            <div>
              <p className="font-semibold">Protein</p>
              <p>60gm</p>
            </div>
            <div>
              <p className="font-semibold">Tridosha</p>
              <p>Vata Low</p>
            </div>
            <div>
              <p className="font-semibold">Digestibility</p>
              <p>Easy</p>
            </div>
            <div>
              <p className="font-semibold">Tests</p>
              <div className="flex items-center justify-center space-x-1">
                <span>Sweet</span>
                <span className="text-red-600 text-lg">✘</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

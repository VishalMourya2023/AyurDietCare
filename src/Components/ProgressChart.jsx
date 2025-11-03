import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const ProgressChart = () => {
  const [activeRange, setActiveRange] = useState("M");

  const progressData = [
    { name: "Jan", thisMonth: 30, lastMonth: 20 },
    { name: "Feb", thisMonth: 45, lastMonth: 35 },
    { name: "Mar", thisMonth: 60, lastMonth: 55 },
    { name: "Apr", thisMonth: 55, lastMonth: 50 },
    { name: "May", thisMonth: 40, lastMonth: 35 },
    { name: "Jun", thisMonth: 50, lastMonth: 45 },
    { name: "Jul", thisMonth: 65, lastMonth: 55 },
    { name: "Aug", thisMonth: 75, lastMonth: 65 },
    { name: "Sep", thisMonth: 70, lastMonth: 60 },
    { name: "Oct", thisMonth: 72, lastMonth: 62 },
    { name: "Nov", thisMonth: 80, lastMonth: 70 },
    { name: "Dec", thisMonth: 90, lastMonth: 75 },
  ];

  // Custom Tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-xl shadow-md border border-gray-100">
          <p className="text-gray-800 font-semibold">{label}</p>
          <p className="text-green-600 font-bold">{payload[0].value}%</p>
          <span className="text-yellow-500 font-semibold">🌟 Excellent</span>
        </div>
      );
    }
    return null;
  };

  // Mood icons for Y-axis
  const moodIcons = ["😡", "😟", "😐", "🙂", "😄"];

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-green-700">
          Progress of Well-being
        </h3>
        {/* Time range buttons */}
        <div className="flex gap-3">
          {["W", "M", "Y"].map((range) => (
            <button
              key={range}
              onClick={() => setActiveRange(range)}
              className={`px-3 py-1 rounded-md text-sm font-semibold transition ${
                activeRange === range
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={progressData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" />
          <YAxis
            ticks={[20, 40, 60, 80, 100]}
            tickFormatter={(value, index) => moodIcons[index] || ""}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />

          {/* Bars */}
          <Bar
            dataKey="thisMonth"
            fill="url(#colorThisMonth)"
            radius={[6, 6, 0, 0]}
          />
          <Bar
            dataKey="lastMonth"
            fill="url(#colorLastMonth)"
            radius={[6, 6, 0, 0]}
          />

          {/* Gradients */}
          <defs>
            <linearGradient id="colorThisMonth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#16a34a" stopOpacity={0.9} /> {/* Dark green */}
              <stop offset="95%" stopColor="#4ade80" stopOpacity={0.7} /> {/* Light green */}
            </linearGradient>
            <linearGradient id="colorLastMonth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#86efac" stopOpacity={0.9} /> {/* Soft green */}
              <stop offset="95%" stopColor="#bbf7d0" stopOpacity={0.6} /> {/* Pale green */}
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;

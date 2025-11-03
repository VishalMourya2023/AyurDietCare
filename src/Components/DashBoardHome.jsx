import React from "react";
import { appointments, appointmentReq } from "../assets/asseets";
import { Phone, MessageSquare, FileText, Check, X, Save } from "lucide-react";
import ProgressChart from "./ProgressChart";

import {
  BarChart,
  RadialBarChart,
  RadialBar,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// Demo chart data
const progressData = [
  { name: "Jan", value: 40 },
  { name: "Feb", value: 50 },
  { name: "Mar", value: 60 },
  { name: "Apr", value: 75 },
  { name: "May", value: 90 },
  { name: "Jun", value: 100 },
  { name: "Jul", value: 110 },
  { name: "Aug", value: 130 },
  { name: "Sep", value: 120 },
  { name: "Oct", value: 140 },
  { name: "Nov", value: 150 },
  { name: "Dec", value: 160 },
];

const reviewData = [
  { name: "Excellent", value: 12 },
  { name: "Good", value: 15 },
  { name: "Average", value: 9 },
  { name: "Poor", value: 3 },
];

const latestReviews = [
  {
    id: 1,
    name: "Helen Smith",
    img: "https://smileyworldz.com/wp-content/uploads/2023/11/IMG-20250319-WA0008-1024x1024.jpg",
    stars: 5,
    text: "Excellent care and attention from the doctor.",
  },
  {
    id: 2,
    name: "Sarah Brown",
    img: "https://sadgirldp.com/wp-content/uploads/Cute-Girl-Pic-for-Instagram.jpeg",
    stars: 5,
    text: "Very professional and helpful!",
  },
    {
    id: 3,
    name: "Brown",
    img: "https://photosrush.net/wp-content/uploads/instagram-profile-picture-for-girls-attitude_58.webp",
    stars: 3,
    text: "Very professional and helpful!",
  },
];

const DashBoardHome = () => {
  return (
    <div className="p-6 space-y-6 min-h-screen">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl shadow text-center bg-green-100">
          <h3 className="text-lg font-semibold text-gray-600">Total Patients</h3>
          <p className="text-3xl font-bold text-green-600">2000+</p>
          <span className="text-sm font-semibold text-gray-500">Till Today</span>
        </div>

        <div className="p-6 rounded-xl shadow text-center bg-green-100">
          <h3 className="text-lg font-semibold text-gray-600">Today Patient</h3>
          <p className="text-3xl font-bold text-green-600">068</p>
          <span className="text-sm font-semibold text-gray-500">07 sept 2025</span>
        </div>

        <div className="p-6 rounded-xl shadow text-center bg-green-100">
          <h3 className="text-lg font-semibold text-gray-600">
            Today Appointments
          </h3>
          <p className="text-3xl font-bold text-green-600">085</p>
          <span className="text-sm font-semibold text-gray-500">07 sept 2025</span>
        </div>
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patients Summary */}
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-4 text-green-700">Patients Summary</h3>
          <ResponsiveContainer width="100%" height={200} className="py-14">
            <BarChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#419c63" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Patients Appointment */}
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-4 text-green-700">
            Today Appointment
          </h3>

          {/* Table Header */}
          <div className="grid grid-cols-3 gap-6 text-sm font-semibold text-gray-600 mb-3">
            <span>Patient</span>
            <span>Name/Diagnosis</span>
            <span>Time</span>
          </div>

          {/* Appointments */}
          <ul className="space-y-4">
            {appointments.map((patient) => (
              <li
                key={patient.id}
                className="grid grid-cols-3 gap-6 items-center"
              >
                {/* Patient Image */}
                <div className="flex items-center ">
                  <img
                    src={patient.image}
                    alt={patient.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </div>

                {/* Name + Issue */}
                <div>
                  <p className="font-semibold text-green-600 hover:underline cursor-pointer">
                    {patient.name}
                  </p>
                  <p className="text-gray-500 text-sm">{patient.issue}</p>
                </div>

                {/* Time */}
                <div className="flex justify-start">
                  <span className="px-3 py-1 text-sm font-semibold text-green-600 bg-blue-100 rounded-lg">
                    {patient.time}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {/* See All */}
          <div className="mt-4">
            <button className="text-blue-600 font-semibold hover:underline text-sm">
              See All
            </button>
          </div>
        </div>

        {/* Next Patient Details */}
        <div className="p-6 bg-white rounded-2xl shadow w-full max-w-md mx-auto">
          {/* Header */}
          <h3 className="text-lg font-semibold text-green-700 mb-4">
            Next Patient Details
          </h3>

          {/* Patient Info */}
          <div className="flex items-center space-x-4 mb-4">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dXNlciUyMHByb2ZpbGV8ZW58MHx8MHx8fDA%3D"
              alt="Patient"
              className="w-24 h-24 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-gray-900">Sanuth Deo</p>
              <p className="text-sm text-gray-500">Health Checkup</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-sm font-medium text-gray-700">Patient ID</p>
              <p className="text-xs text-gray-500">MIOME3380300</p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-3 gap-4 text-sm text-gray-700 mb-4">
            <div>
              <p className="font-medium">Gender</p>
              <p className="text-gray-500">Male</p>
            </div>
            <div>
              <p className="font-medium">Age</p>
              <p className="text-gray-500">34 Years</p>
            </div>
            <div>
              <p className="font-medium">Weight</p>
              <p className="text-gray-500">70 kg</p>
            </div>
          </div>

          {/* Last Appointment */}
          <div className="text-sm text-gray-700 mb-4">
            <p className="font-medium">Last Appointment</p>
            <p className="text-gray-500">10 Dec 2021 - 10:10 AM</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-2 py-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-xs rounded-lg shadow hover:bg-blue-700">
              <Phone size={14} /> History
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-xs rounded-lg shadow hover:bg-green-700">
              <MessageSquare size={14} /> Prescriptions
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 text-xs rounded-lg shadow hover:bg-gray-300">
              <FileText size={14} /> Log
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Appointment Requests */}
        <div className="p-6 bg-white rounded-2xl shadow-lg w-full">
            <h3 className="text-lg font-semibold text-green-700 mb-4">
            Appointment Request
            </h3>

            <div className="space-y-4">
            {appointmentReq.map((item) => (
                <div
                key={item.id}
                className="flex items-center justify-between pb-2"
                >
                {/* Profile */}
                <div className="flex items-center space-x-3">
                    <img
                    src={item.img}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                    <p className="font-semibold text-gray-900">{item.name}</p>
                    {item.reason && (
                        <p className="text-sm text-gray-500">{item.reason}</p>
                    )}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                    <button className="p-2 rounded-md bg-green-100 text-green-600 hover:bg-green-200">
                    <Check size={18} />
                    </button>
                    <button className="p-2 rounded-md bg-red-100 text-red-600 hover:bg-red-200">
                    <X size={18} />
                    </button>
                    <button className="p-2 rounded-md bg-blue-100 text-blue-600 hover:bg-blue-200">
                    <Save size={18} />
                    </button>
                </div>
                </div>
            ))}
            </div>
        </div>

        {/* Reviews Section (2-column grid inside) */}
        <div className="lg:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Patient Reviews (Chart) */}
            <div className="p-6 bg-white rounded-2xl shadow-lg">
            <h3 className="text-lg font-semibold text-green-700 mb-4 ">
                Patient Reviews
            </h3>
            <ResponsiveContainer width="100%" height={200} className="mt-22">
                <BarChart data={reviewData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#2563eb" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
            </div>

            {/* Latest Reviews (List) */}
            <div className="p-6 bg-white rounded-2xl shadow-lg">
            <h3 className="text-lg font-semibold text-green-700 mb-4">
                Latest Reviews
            </h3>
            <div className="space-y-4">
                {latestReviews.map((review) => (
                <div
                    key={review.id}
                    className="flex items-start space-x-3 px-3 py-2 bg-gray-50 rounded-xl shadow-sm"
                >
                    <img
                    src={review.img}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                    <p className="font-semibold text-gray-900">{review.name}</p>
                    {/* Stars */}
                    <div className="flex text-yellow-500">
                        {Array.from({ length: review.stars }).map((_, i) => (
                        <span key={i}>★</span>
                        ))}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{review.text}</p>
                    </div>
                </div>
                ))}
            </div>
            </div>
        </div>
        </div>


      {/* Progress of Well-being */}
      <ProgressChart/>
    </div>
  );
};

export default DashBoardHome;

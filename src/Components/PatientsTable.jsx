import { useState } from "react";
import { Search } from "lucide-react";
import { patientsTableData } from "../assets/asseets";

export default function PatientsTable() {
  const [search, setSearch] = useState("");

  const filteredPatients = patientsTableData.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const statusColors = {
    Active: "bg-blue-100 text-blue-600",
    Pending: "bg-pink-100 text-pink-600",
    Inactive: "bg-gray-200 text-gray-600",
  };

  return (
    <div className="px-5 bg-white rounded-2xl  w-full max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-semibold text-green-700">Patients</h2>
        <div className="relative">
          <Search className="absolute left-2 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 pr-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-sm font-medium text-gray-700">
              <th className="p-3">Patient</th>
              <th className="p-3">Date</th>
              <th className="p-3">Email ID</th>
              <th className="p-3">Disease</th>
              <th className="p-3">Status</th>
              <th className="p-3">Improve</th>
              <th className="p-3">Profile</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-300 divide-opacity-40">
            {filteredPatients.map((patient) => (
              <tr key={patient.id} className="hover:bg-gray-50">
                <td className="p-3 flex items-center space-x-3">
                  <img
                    src={patient.img}
                    alt={patient.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="font-medium text-gray-900">{patient.name}</span>
                </td>
                <td className="p-3">{patient.date}</td>
                <td className="p-3 text-gray-600">{patient.email}</td>
                <td className="p-3">{patient.disease}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors[patient.status]}`}
                  >
                    {patient.status}
                  </span>
                </td>
                <td className="p-3 text-green-600 font-medium">{patient.improve}</td>
                <td className="p-3">
                  <button className="px-3 py-1 border border-green-600 text-green-600 text-xs rounded-lg hover:bg-green-600 hover:text-white transition">
                    Edit Info
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

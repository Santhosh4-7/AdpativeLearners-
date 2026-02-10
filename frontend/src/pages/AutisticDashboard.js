import React from "react";

export default function AutisticDashboard() {
  return (
    <div className="p-6 bg-blue-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Autistic Dashboard</h1>
      <p className="text-lg">This interface uses structured layouts and predictable navigation.</p>
      <nav className="flex space-x-4 mt-4">
        <button className="bg-indigo-500 text-white px-4 py-2 rounded">Home</button>
        <button className="bg-indigo-500 text-white px-4 py-2 rounded">Profile</button>
        <button className="bg-indigo-500 text-white px-4 py-2 rounded">Settings</button>
      </nav>
    </div>
  );
}
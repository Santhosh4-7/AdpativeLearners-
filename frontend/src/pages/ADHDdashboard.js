import React from "react";

export default function ADHDDashboard() {
  return (
    <div className="p-6 bg-green-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">ADHD Dashboard</h1>
      <p className="text-lg">This interface has minimal distractions and clear task buttons.</p>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <button className="bg-blue-500 text-white p-4 rounded">Task 1</button>
        <button className="bg-blue-500 text-white p-4 rounded">Task 2</button>
        <button className="bg-blue-500 text-white p-4 rounded">Task 3</button>
        <button className="bg-blue-500 text-white p-4 rounded">Task 4</button>
      </div>
    </div>
  );
}

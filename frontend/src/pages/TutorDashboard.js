// src/pages/TutorDashboard.js
import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  TrendingUp,
  ClipboardList,
  FileText,
  Settings,
  Menu,
  X,
} from "lucide-react";
import "./TutorDashboard.css";

export default function TutorDashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [q, setQ] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [assigningTo, setAssigningTo] = useState(null);
  const [file, setFile] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        const res = await axios.get(
          "http://localhost:5000/api/users?role=students",
          { headers: token ? { Authorization: `Bearer ${token}` } : {} }
        );
        setStudents(res.data || []);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.error || "Failed to fetch students");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const filtered = useMemo(() => {
    return students.filter((s) => {
      if (roleFilter !== "all" && s.role !== roleFilter) return false;
      if (!q) return true;
      const ql = q.toLowerCase();
      return (
        (s.name && s.name.toLowerCase().includes(ql)) ||
        (s.email && s.email.toLowerCase().includes(ql)) ||
        (s.role && s.role.toLowerCase().includes(ql))
      );
    });
  }, [students, q, roleFilter]);

  return (
    <div className="tutor-dashboard">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            className="sidebar glass-sidebar"
            initial={{ x: -250 }}
            animate={{ x: 0 }}
            exit={{ x: -250 }}
            transition={{ type: "spring", stiffness: 80 }}
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="logo">Tutor Panel</h2>
              <button onClick={() => setSidebarOpen(false)} className="icon-btn">
                <X className="text-white w-6 h-6" />
              </button>
            </div>
            <ul>
              <li className="active flex items-center gap-2">
                <Users size={18} /> All Students
              </li>
              <li className="flex items-center gap-2">
                <TrendingUp size={18} /> Student Progress
              </li>
              <li className="flex items-center gap-2">
                <ClipboardList size={18} /> Assignments
              </li>
              <li className="flex items-center gap-2">
                <FileText size={18} /> Reports
              </li>
              <li className="flex items-center gap-2">
                <Settings size={18} /> Settings
              </li>
            </ul>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="dashboard-content">
        {!sidebarOpen && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="menu-toggle-btn"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} /> Menu
          </motion.button>
        )}

        <motion.div
          className="header-row"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="page-title">All Students</h1>

          <div className="filter-controls">
            <motion.input
              whileFocus={{ scale: 1.03, boxShadow: "0 0 8px #6366f1" }}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name / email / disability..."
              className="search-box"
            />
            <motion.select
              whileHover={{ scale: 1.03 }}
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All</option>
              <option value="dyslexic">Dyslexic</option>
              <option value="adhd">ADHD</option>
              <option value="autistic">Autistic</option>
            </motion.select>
          </div>
        </motion.div>

        {loading ? (
          <div className="loading-text">Loading students…</div>
        ) : error ? (
          <div className="error-text">Error: {error}</div>
        ) : (
          <motion.div
            className="students-table-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <table className="students-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Disability</th>
                  <th>Assigned</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="no-results">
                      No students found.
                    </td>
                  </tr>
                )}

                {filtered.map((s, idx) => (
                  <motion.tr
                    key={s._id}
                    className="student-row"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <td>{idx + 1}</td>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td className="capitalize">{s.role}</td>
                    <td className="text-center">
                      {s.assignedLessons?.length ?? 0}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() =>
                            (window.location.href = `/tutor/student/${s._id}`)
                          }
                          className="btn-view"
                        >
                          View
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setAssigningTo(s)}
                          className="btn-assign"
                        >
                          Assign
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </main>

      {/* Assign PDF Modal */}
      {assigningTo && (
        <div className="modal-overlay">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="assign-modal"
          >
            <h2 className="modal-title">
              Assign PDF to {assigningTo.name}
            </h2>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files[0])}
              className="file-input"
            />
            <div className="modal-actions">
              <button
                onClick={() => setAssigningTo(null)}
                className="btn-cancel"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  if (!file) return alert("Upload a file first");
                  const formData = new FormData();
                  formData.append("pdf", file);
                  formData.append("email", assigningTo.email);
                  try {
                    await axios.post(
                      "http://localhost:5000/api/assign",
                      formData,
                      {
                        headers: { "Content-Type": "multipart/form-data" },
                      }
                    );
                    alert("Assigned successfully!");
                    setAssigningTo(null);
                    setFile(null);
                  } catch (err) {
                    console.error("Error assigning:", err);
                    alert(err.response?.data?.error || "Assignment failed");
                  }
                }}
                className="btn-upload"
              >
                Upload & Assign
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

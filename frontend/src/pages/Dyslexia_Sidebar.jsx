import React from "react";
import { motion } from "framer-motion";

export default function Sidebar({ open, onToggle, active, onChange }) {
  return (
    <>
      <style>{`
        .sidebar-glass {
          background: linear-gradient(180deg,#111827,#1f2937);
          box-shadow: inset -1px 0 0 rgba(255,255,255,.1);
        }
        .nav-item {
          display:flex;
          align-items:center;
          gap:10px;
          width:100%;
          padding:12px;
          margin-bottom:10px;
          border-radius:12px;
          border:none;
          cursor:pointer;
          font-weight:600;
          transition:.25s ease;
        }
        .nav-item:hover { transform: translateX(6px); }
      `}</style>

      <motion.aside
        className="sidebar-glass"
        animate={{ width: open ? 240 : 64 }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        style={{
          color: "white",
          padding: 14,
          overflow: "hidden",
        }}
      >
        <motion.button
          whileTap={{ scale: .9 }}
          onClick={onToggle}
          style={{
            marginBottom: 24,
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 10,
            padding: "6px 10px",
            cursor: "pointer",
          }}
        >
          ☰
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: open ? 1 : 0 }}
          style={{ fontWeight: "bold", fontSize: 20, marginBottom: 30 }}
        >
          Creativeners
        </motion.div>

        <Nav label="📘 Learn" open={open} active={active === "learn"} onClick={() => onChange("learn")} />
        <Nav label="🧠 Quiz" open={open} active={active === "quiz"} onClick={() => onChange("quiz")} />
        <Nav label="⚙ Settings" open={open} active={active === "settings"} onClick={() => onChange("settings")} />
      </motion.aside>
    </>
  );
}

function Nav({ label, open, active, onClick }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      onClick={onClick}
      className="nav-item"
      style={{
        background: active ? "linear-gradient(90deg,#3b82f6,#6366f1)" : "#1f2937",
        color: "white",
      }}
    >
      <span style={{ fontSize: 18 }}>{label.split(" ")[0]}</span>
      {open && label.slice(2)}
    </motion.button>
  );
}

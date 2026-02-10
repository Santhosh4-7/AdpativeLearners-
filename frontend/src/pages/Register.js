import React, { useState } from "react";
import { motion } from "framer-motion";
import "./Register.css"; // optional extra styles

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "dyslexic", // default
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Registration successful!");
      } else {
        alert("❌ " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="register-container">
      {/* Background Video */}
      <video autoPlay muted loop playsInline className="background-video">
        <source src="/assets/background.mp4" type="video/mp4" />
      </video>

      {/* Register Box */}
      <motion.div
        className="register-box"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="register-title">Join Creativeners</h1>
        <form onSubmit={handleSubmit}>
          <input
            className="register-input"
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            value={formData.name}
            required
          />
          <input
            className="register-input"
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            value={formData.email}
            required
          />
          <input
            className="register-input"
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            value={formData.password}
            required
          />

          {/* Role Selection */}
          <div className="role-options">
            {["Dyslexic", "ADHD", "Autistic"].map((role) => (
              <button
                key={role}
                type="button"
                className={`role-btn ${
                  formData.role === role.toLowerCase() ? "active" : ""
                }`}
                onClick={() =>
                  setFormData({ ...formData, role: role.toLowerCase() })
                }
              >
                {role}
              </button>
            ))}
          </div>

          <button type="submit" className="register-btn">
            Register
          </button>
        </form>
        <p className="login-text">
          Already have an account? <a href="/">Login</a>
        </p>
      </motion.div>
    </div>
  );
}

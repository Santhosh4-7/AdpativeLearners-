  import React, { useState } from "react";
  import { motion } from "framer-motion";
  import { useNavigate } from "react-router-dom";
  import axios from "axios";
  import "./Login.css"; // CSS styles

  export default function Login() {
    const [formData, setFormData] = useState({
      email: "",
      password: "",
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const res = await axios.post("http://localhost:5000/api/auth/login", formData);

        // ✅ Save token & userId
        const requestData = JSON.parse(res.config.data);
        console.log(requestData.email);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", requestData.email);
        console.log("hi",res.data.token);
        // ✅ Redirect based on role
        switch (res.data.role) {
          case "dyslexic":
            navigate("/dyslexic");
            break;
          case "adhd":
            navigate("/adhd");
            break;
          case "autistic":
            navigate("/autistic");
            break;
          case "tutor":
            navigate("/tutor-dashboard");
            break;
          default:
            navigate("/"); // fallback
        }
      } catch (err) {
        alert("❌ Invalid credentials");
        console.error(err);
      }
    };

    return (
      <div className="login-container">
        {/* Background Video */}
        <video autoPlay muted loop playsInline className="background-video">
          <source src="/assets/background.mp4" type="video/mp4" />
        </video>

        {/* Login Box */}
        <motion.div
          className="login-box"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="login-title">Creativeners</h1>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              value={formData.email}
              className="login-input"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              value={formData.password}
              className="login-input"
              required
            />
            <button type="submit" className="login-btn">Login</button>
          </form>
          <p className="signup-text">
            Don’t have an account? <a href="/register">Sign Up</a>
          </p>
        </motion.div>
      </div>
    );
  }

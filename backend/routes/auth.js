import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Lesson from "../models/Lesson.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

 
    const newUser = new User({ name, email, password, role });
    await newUser.save();

    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

  
    if (email === process.env.TUTOR_EMAIL && password === process.env.TUTOR_PASSWORD) {
      const token = jwt.sign(
        { role: "tutor" },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );
      return res.json({ token, role: "tutor" });
    }

    console.log("Hi - normal login attempt");

   
    const user = await User.findOne({ email });
    console.log("Email:", email);
    console.log("User found:", user);

    if (!user) return res.status(400).json({ error: "User not found" });

    // Plain-text password check
    if (password !== user.password) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    // Generate JWT for normal user
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token, role: user.role, userId: user._id });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: err.message });
  }
});



router.post("/assign", async (req, res) => {
  try {
    const { tutorId, studentId, title, content } = req.body;

    const lesson = new Lesson({
      title,
      content,
      createdBy: tutorId,
      assignedTo: studentId,
    });
    await lesson.save();

    await User.findByIdAndUpdate(studentId, {
      $push: { assignedLessons: lesson._id },
    });

    res.status(201).json({ message: "Lesson assigned successfully", lesson });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

import express from "express";
import User from "../models/User.js";
import Lesson from "../models/Lesson.js"; // your Lesson model
const router = express.Router();

// GET /api/students/lessons?email=...
router.get("/lessons", async (req, res) => {
  try {
    const { email } = req.query;

    // find the user
    const student = await User.findOne({ email });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // fetch full lessons by their ObjectIds
    const lessons = await Lesson.find({ _id: { $in: student.assignedLessons } });

    res.json(lessons); // send full lesson documents
  } catch (err) {
    console.error("Error fetching lessons:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;

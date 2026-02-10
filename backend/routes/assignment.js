import express from "express";
import multer from "multer";
import pdf from "pdf-extraction";
import Lesson from "../models/Lesson.js";
import User from "../models/User.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// ✅ Assign lesson
router.post("/assign", upload.single("pdf"), async (req, res) => {
  try {
    console.log("📥 File received:", req.file?.originalname);
    console.log("📩 Request body:", req.body);

    if (!req.file) return res.status(400).json({ error: "No PDF uploaded" });
    if (!req.body.email) return res.status(400).json({ error: "No email provided" });

    // Extract text
    const data = await pdf(req.file.buffer);
    const text = data.text;
    console.log("Hi");
    // Save lesson
    const lesson = new Lesson({
      title: req.file.originalname,
      content: text,
    });
    await lesson.save();

    // Assign to student
    const student = await User.findOne({ email: req.body.email });
    if (!student) return res.status(404).json({ error: "Student not found" });

    student.assignedLessons.push(lesson._id);
    await student.save();

    return res.json({ message: "✅ Lesson assigned successfully", lesson });
  } catch (error) {
    console.error("❌ Error assigning lesson:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;

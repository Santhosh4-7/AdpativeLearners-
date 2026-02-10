import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/Userroutes.js";
import authRoutes from "./routes/auth.js";
import User from "./models/User.js";  // Make sure User model exists

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
import assignmentRoutes from "./routes/assignment.js";

app.use("/api", assignmentRoutes);
// MongoDB connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ✅ Move your lesson route here using `app`
app.get("/api/users/:email/lessons", async (req, res) => {
  try {
    const student = await User.findOne({ email: req.params.email }).populate("assignedLessons");
    if (!student) return res.status(404).json({ error: "Student not found" });

    res.json(student.assignedLessons);
  } catch (err) {
    console.error("Error fetching lessons:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
import studentRoutes from "./routes/studentRoutes.js";

app.use("/api/students", studentRoutes);
import express from "express";
import User from "../models/User.js";

const router = express.Router();

// GET all students (exclude tutors)
router.get("/", async (req, res) => {
  try {
    const role = req.query.role;

    let filter = {};
    if (role && role !== "students") {
      filter.role = role;
    } else if (role === "students") {
      // everything except tutor
      filter.role = { $ne: "tutor" };
    }

    const users = await User.find(filter).lean();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { 
    type: String, 
    enum: ["dyslexic", "autistic", "adhd", "tutor"], 
    required: true 
  },
  assignedLessons: [{ type: mongoose.Schema.Types.ObjectId, ref: "Lesson" }]
});

// ✅ Use export default instead of module.exports
const User = mongoose.model("User", userSchema);
export default User;

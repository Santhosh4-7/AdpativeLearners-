import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema({
  title: String,
  content: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // tutor
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" }  // student
});

const Lesson = mongoose.model("Lesson", lessonSchema);

export default Lesson;
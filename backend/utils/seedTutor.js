// utils/seedTutor.js (ESM)
import bcrypt from "bcryptjs";
import User from "../models/User.js";

export async function seedTutor() {
  const email = process.env.TUTOR_EMAIL;
  const name = process.env.TUTOR_NAME || "Tutor";
  const rawPass = process.env.TUTOR_PASSWORD;

  if (!email || !rawPass) {
    console.warn("⚠ TUTOR_EMAIL / TUTOR_PASSWORD not set. Skipping tutor seed.");
    return;
  }

  let tutor = await User.findOne({ email, role: "tutor" });
  if (!tutor) {
    const hash = await bcrypt.hash(rawPass, 10);
    tutor = new User({
      name,
      email,
      password: hash,
      role: "tutor",
    });
    await tutor.save();
    console.log("✅ Tutor account created:", email);
  } else {
    console.log("ℹ Tutor account already exists:", email);
  }
}

import mongoose from "mongoose";
import { owner } from "./_owner.js";
const s = new mongoose.Schema({
  userId: owner,
  date: { type: String, required: true, match: [/^\d{4}-\d{2}-\d{2}$/, "Invalid date"] },
  mood: { type: String, required: true, enum: ["happy", "sad", "excited", "tired", "peaceful", "anxious", "grateful", "overwhelmed"] },
  note: { type: String, trim: true, maxlength: 2000, default: "" },
}, { timestamps: true });
s.index({ userId: 1, date: 1 }, { unique: true });
export default mongoose.model("MoodEntry", s);

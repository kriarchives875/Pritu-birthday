import mongoose from "mongoose";
import { owner } from "./_owner.js";
const s = new mongoose.Schema({
  userId: owner,
  title: { type: String, required: [true, "Give it a name"], trim: true, maxlength: 200 },
  description: { type: String, trim: true, maxlength: 2000, default: "" },
  category: { type: String, enum: ["travel", "books", "career", "growth", "experiences", "fun", "selfcare"], default: "experiences" },
  targetDate: { type: Date, default: null },
  isCompleted: { type: Boolean, default: false },
  completedAt: { type: Date, default: null },
}, { timestamps: true });
s.index({ userId: 1, createdAt: -1 });
export default mongoose.model("BucketListItem", s);

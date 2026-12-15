import mongoose from "mongoose";
import { owner } from "./_owner.js";
const s = new mongoose.Schema({
  userId: owner,
  title: { type: String, trim: true, maxlength: 150, default: "Untitled" },
  content: { type: String, required: [true, "Write something first"], maxlength: 50000 },
  category: { type: String, enum: ["daily", "random", "wishlist"], default: "daily" },
}, { timestamps: true });
s.index({ userId: 1, createdAt: -1 });
export default mongoose.model("JournalEntry", s);

import mongoose from "mongoose";
import { owner } from "./_owner.js";
const s = new mongoose.Schema({
  userId: owner,
  item: { type: String, required: [true, "Give it a name"], trim: true, maxlength: 200 },
  description: { type: String, trim: true, maxlength: 2000, default: "" },
  category: { type: String, enum: ["buy", "books", "places", "experiences", "learn", "goals"], default: "buy" },
  isCompleted: { type: Boolean, default: false },
}, { timestamps: true });
s.index({ userId: 1, createdAt: -1 });
export default mongoose.model("WishlistItem", s);

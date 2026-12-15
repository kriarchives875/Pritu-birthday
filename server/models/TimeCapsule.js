import mongoose from "mongoose";
import { owner } from "./_owner.js";
const s = new mongoose.Schema({
  userId: { ...owner, unique: true },
  message: { type: String, required: true, maxlength: 20000 },
  targetUnlockDate: { type: Date, required: true },
}, { timestamps: true });
export default mongoose.model("TimeCapsule", s);

import mongoose from "mongoose";
export const owner = { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true };

import mongoose from "mongoose";
export default async function connectDB() {
  if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) throw new Error("Set MONGODB_URI and JWT_SECRET in .env");
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected");
}

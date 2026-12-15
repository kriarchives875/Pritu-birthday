// Usage: npm run create-user -- "Her Name" her@email.com "a-strong-password"
import "dotenv/config";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import User from "../models/User.js";

const [name, email, password] = process.argv.slice(2);
if (!name || !email || !password || password.length < 8) {
  console.error('Usage: npm run create-user -- "Name" email "password(min 8 chars)"');
  process.exit(1);
}
await mongoose.connect(process.env.MONGODB_URI);
if (await User.findOne({ email: email.toLowerCase() })) { console.error("User already exists"); process.exit(1); }
await User.create({ name, email, passwordHash: await bcrypt.hash(password, 12) });
console.log("Account created for", email);
await mongoose.disconnect();

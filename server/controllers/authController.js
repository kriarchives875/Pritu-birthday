import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { wrap, httpError } from "../utils/helpers.js";

const DUMMY = bcrypt.hashSync("not-a-real-password", 12); // keeps timing similar for unknown emails
const cookieOpts = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.COOKIE_SAMESITE || "lax",
  path: "/",
});
const pub = (u) => ({ id: u._id, name: u.name, email: u.email });

export const login = wrap(async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string") throw httpError(400, "Email and password are required");
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");
  const ok = await bcrypt.compare(password, user ? user.passwordHash : DUMMY);
  if (!user || !ok) throw httpError(401, "Those details don't match. Please try again.");
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "30d" });
  res.cookie("token", token, { ...cookieOpts(), maxAge: 30 * 24 * 3600 * 1000 }).json({ user: pub(user) });
});
export const logout = (req, res) => res.clearCookie("token", cookieOpts()).json({ message: "Logged out" });
export const me = (req, res) => res.json({ user: pub(req.user) });

import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { wrap, httpError } from "../utils/helpers.js";

export const protect = wrap(async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) throw httpError(401, "Please log in");
  let payload;
  try { payload = jwt.verify(token, process.env.JWT_SECRET); }
  catch { throw httpError(401, "Session expired. Please log in again."); }
  const user = await User.findById(payload.id);
  if (!user) throw httpError(401, "Account not found");
  req.user = user;
  next();
});

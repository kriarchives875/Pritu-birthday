import { httpError } from "../utils/helpers.js";
export const notFound = (req, res, next) => next(httpError(404, `Route not found: ${req.originalUrl}`));
export const errorHandler = (err, req, res, _next) => {
  let status = err.status || 500, message = err.message;
  if (err.name === "ValidationError") { status = 400; message = Object.values(err.errors).map((e) => e.message).join(", "); }
  else if (err.name === "CastError") { status = 400; message = "Invalid value"; }
  else if (err.code === 11000) { status = 409; message = "That already exists"; }
  if (status === 500) { console.error(err); if (process.env.NODE_ENV === "production") message = "Something went wrong on our side."; }
  res.status(status).json({ message });
};

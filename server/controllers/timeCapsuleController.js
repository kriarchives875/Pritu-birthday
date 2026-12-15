import mongoose from "mongoose";
import TimeCapsule from "../models/TimeCapsule.js";
import { clean } from "./crud.js";
import { wrap, httpError } from "../utils/helpers.js";

// The message is NEVER sent before the unlock date
const view = (d) => {
  const base = { _id: d._id, targetUnlockDate: d.targetUnlockDate, createdAt: d.createdAt };
  return new Date() < d.targetUnlockDate ? { ...base, locked: true } : { ...base, locked: false, message: d.message };
};
const validate = (body) => {
  const { message, targetUnlockDate } = clean(body, ["message", "targetUnlockDate"]);
  if (!message || message.length > 20000) throw httpError(400, "Please write a message (max 20000 characters)");
  const when = new Date(targetUnlockDate);
  if (isNaN(when) || when <= new Date()) throw httpError(400, "Unlock date must be in the future");
  return { message, targetUnlockDate: when };
};

export const get = wrap(async (req, res) => {
  const d = await TimeCapsule.findOne({ userId: req.user._id });
  res.json({ capsule: d ? view(d) : null });
});
export const create = wrap(async (req, res) => {
  if (await TimeCapsule.exists({ userId: req.user._id })) throw httpError(409, "You already have a capsule");
  const d = await TimeCapsule.create({ ...validate(req.body), userId: req.user._id });
  res.status(201).json({ capsule: view(d) });
});
export const update = wrap(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) throw httpError(400, "Invalid id");
  const d = await TimeCapsule.findOne({ _id: req.params.id, userId: req.user._id });
  if (!d) throw httpError(404, "Not found");
  d.set(validate(req.body));
  await d.save();
  res.json({ capsule: view(d) });
});

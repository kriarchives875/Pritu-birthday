import { makeCrud, clean } from "./crud.js";
import MoodEntry from "../models/MoodEntry.js";
import { wrap, httpError } from "../utils/helpers.js";

const crud = makeCrud(MoodEntry, { fields: ["mood", "note"] });
export const { update, remove } = crud;

export const list = wrap(async (req, res) => {
  const f = { userId: req.user._id };
  if (req.query.latest) return res.json({ items: await MoodEntry.find(f).sort("-date").limit(1).lean() });
  const { month } = req.query;
  if (typeof month === "string") {
    if (!/^\d{4}-\d{2}$/.test(month)) throw httpError(400, "month must be YYYY-MM");
    f.date = { $regex: `^${month}` };
  }
  res.json({ items: await MoodEntry.find(f).sort("date").lean() });
});

// One mood per day: POST upserts on (userId, date)
export const create = wrap(async (req, res) => {
  const { date, mood, note = "" } = clean(req.body, ["date", "mood", "note"]);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) throw httpError(400, "A valid date is required");
  const doc = await MoodEntry.findOneAndUpdate(
    { userId: req.user._id, date }, { $set: { mood, note } },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  );
  res.status(201).json(doc);
});

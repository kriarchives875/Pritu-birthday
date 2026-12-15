import mongoose from "mongoose";
import { wrap, httpError } from "../utils/helpers.js";

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Only whitelisted, primitive values pass through (blocks NoSQL operator injection)
export function clean(body = {}, fields) {
  const out = {};
  for (const f of fields) {
    const v = body[f];
    if (v === undefined) continue;
    if (v !== null && typeof v === "object") throw httpError(400, `Invalid value for ${f}`);
    out[f] = typeof v === "string" ? v.trim() : v;
  }
  return out;
}

const owned = (req) => ({ userId: req.user._id }); // identity comes from the verified token only
const checkId = (id) => { if (!mongoose.isValidObjectId(id)) throw httpError(400, "Invalid id"); };

export function makeCrud(Model, { fields, search = [], hook = () => {} }) {
  return {
    list: wrap(async (req, res) => {
      const { q, category, completed, sort = "-createdAt" } = req.query;
      const f = owned(req);
      if (typeof category === "string" && category) f.category = category;
      if (completed === "true" || completed === "false") f.isCompleted = completed === "true";
      if (typeof q === "string" && q.trim() && search.length)
        f.$or = search.map((k) => ({ [k]: { $regex: esc(q.trim()), $options: "i" } }));
      const allowed = ["createdAt", "-createdAt", "targetDate", "-targetDate", "category"];
      const page = Math.max(1, parseInt(req.query.page) || 1);
      const limit = Math.min(200, parseInt(req.query.limit) || 50);
      const [items, total] = await Promise.all([
        Model.find(f).sort(allowed.includes(sort) ? sort : "-createdAt").skip((page - 1) * limit).limit(limit).lean(),
        Model.countDocuments(f),
      ]);
      res.json({ items, total, page, pages: Math.ceil(total / limit) });
    }),
    create: wrap(async (req, res) => {
      const doc = new Model({ ...clean(req.body, fields), ...owned(req) });
      hook(doc);
      await doc.save();
      res.status(201).json(doc);
    }),
    update: wrap(async (req, res) => {
      checkId(req.params.id);
      const doc = await Model.findOne({ _id: req.params.id, ...owned(req) });
      if (!doc) throw httpError(404, "Not found");
      doc.set(clean(req.body, fields));
      hook(doc);
      await doc.save();
      res.json(doc);
    }),
    remove: wrap(async (req, res) => {
      checkId(req.params.id);
      const doc = await Model.findOneAndDelete({ _id: req.params.id, ...owned(req) });
      if (!doc) throw httpError(404, "Not found");
      res.json({ message: "Deleted" });
    }),
  };
}

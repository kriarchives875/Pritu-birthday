import { makeCrud } from "./crud.js";
import BucketListItem from "../models/BucketListItem.js";
export default makeCrud(BucketListItem, {
  fields: ["title", "description", "category", "targetDate", "isCompleted"],
  search: ["title", "description"],
  hook: (d) => { if (d.isCompleted && !d.completedAt) d.completedAt = new Date(); if (!d.isCompleted) d.completedAt = null; },
});

import { makeCrud } from "./crud.js";
import JournalEntry from "../models/JournalEntry.js";
export default makeCrud(JournalEntry, { fields: ["title", "content", "category"], search: ["title", "content"] });

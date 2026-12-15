import { makeCrud } from "./crud.js";
import WishlistItem from "../models/WishlistItem.js";
export default makeCrud(WishlistItem, { fields: ["item", "description", "category", "isCompleted"], search: ["item", "description"] });

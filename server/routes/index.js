import { Router } from "express";
import rateLimit from "express-rate-limit";
import { protect } from "../middleware/authMiddleware.js";
import { login, logout, me } from "../controllers/authController.js";
import journal from "../controllers/journalController.js";
import wishlist from "../controllers/wishlistController.js";
import bucket from "../controllers/bucketListController.js";
import * as mood from "../controllers/moodController.js";
import * as tc from "../controllers/timeCapsuleController.js";

const r = Router();
r.post("/auth/login", rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, message: { message: "Too many attempts. Try again in a few minutes." } }), login);
r.post("/auth/logout", logout);

r.use(protect); // everything below requires a valid session
r.get("/auth/me", me);

const mount = (p, c) => { r.route(p).get(c.list).post(c.create); r.route(p + "/:id").put(c.update).delete(c.remove); };
mount("/journal", journal);
mount("/wishlist", wishlist);
mount("/bucketlist", bucket);
mount("/moods", mood);
r.route("/timecapsule").get(tc.get).post(tc.create);
r.put("/timecapsule/:id", tc.update);

export default r;

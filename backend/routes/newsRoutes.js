import express from "express";
import {
    createNews,
    deleteNews,
    getAllNews,
    getSingleNews,
    updateNews,
    getAdminNews,
    getAdminSingleNews,
    getFeaturedNews,
    getPopularNews
} from "../controllers/newsController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/", protect, adminOnly, createNews);
router.get("/", getAllNews);
router.get("/featured", getFeaturedNews);
router.get("/popular", getPopularNews);
router.get("/admin", protect, adminOnly, getAdminNews);
router.get("/admin/:id", protect, adminOnly, getAdminSingleNews);
router.get("/:id", getSingleNews);
router.put("/:id", protect, adminOnly, updateNews);
router.delete("/:id", protect, adminOnly, deleteNews);
export default router;
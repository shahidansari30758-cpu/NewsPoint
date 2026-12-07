import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// Only Admin Can Access
router.get(
    "/admin",
    protect,
    adminOnly,
    (req, res) => {

        res.status(200).json({
            success: true,
            message: "Welcome Admin! Protected API Working",
            user: req.user
        });

    }
);

export default router;
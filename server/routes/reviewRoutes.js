import express from "express";
import { getReviews, createReview, deleteReview } from "../controllers/reviewController.js";
import { verifyAdmin } from "../middleware/authMiddleware.js";
import upload from "../config/multer.js";

const router = express.Router();

router.get("/", getReviews);
router.post(
  "/",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  createReview
);
router.delete("/:id", verifyAdmin, deleteReview);

export default router;

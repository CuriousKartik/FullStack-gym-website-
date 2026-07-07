import express from "express";
import { loginAdmin, uploadGalleryImage, uploadWorkoutVideo } from "../controllers/adminController.js";
import { verifyAdmin } from "../middleware/authMiddleware.js";
import upload from "../config/multer.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.post("/gallery", verifyAdmin, upload.single("file"), uploadGalleryImage);
router.post("/videos", verifyAdmin, upload.single("file"), uploadWorkoutVideo);

export default router;

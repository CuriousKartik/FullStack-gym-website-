import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import supabase from "../config/supabase.js";
import { validateLoginInput } from "../utils/validators.js";
import { uploadToStorage } from "../utils/uploadToStorage.js";

// POST /api/admin/login
export const loginAdmin = async (req, res, next) => {
  try {
    const errors = validateLoginInput(req.body);
    if (errors.length) return res.status(400).json({ success: false, errors });

    const { username, password } = req.body;

    const { data: admin, error } = await supabase
      .from("admins")
      .select("*")
      .eq("username", username)
      .single();

    if (error || !admin) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin.password_hash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    res.json({ success: true, token, username: admin.username });
  } catch (err) {
    next(err);
  }
};

// POST /api/admin/gallery (upload gym gallery image)
export const uploadGalleryImage = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "No file uploaded" });

    const url = await uploadToStorage(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype,
      "gallery"
    );

    res.status(201).json({ success: true, url });
  } catch (err) {
    next(err);
  }
};

// POST /api/admin/videos (upload workout video)
export const uploadWorkoutVideo = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "No file uploaded" });

    const url = await uploadToStorage(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype,
      "videos"
    );

    res.status(201).json({ success: true, url });
  } catch (err) {
    next(err);
  }
};

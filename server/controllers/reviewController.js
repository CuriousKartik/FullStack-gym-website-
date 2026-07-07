import supabase from "../config/supabase.js";
import { validateReviewInput } from "../utils/validators.js";
import { uploadToStorage } from "../utils/uploadToStorage.js";

// GET /api/reviews — newest first
export const getReviews = async (req, res, next) => {
  try {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);

    res.json({ success: true, reviews: data });
  } catch (err) {
    next(err);
  }
};

// POST /api/reviews — public submission with optional image/video
export const createReview = async (req, res, next) => {
  try {
    const errors = validateReviewInput(req.body);
    if (errors.length) return res.status(400).json({ success: false, errors });

    const { name, rating, review } = req.body;

    let image_url = null;
    let video_url = null;

    // req.files comes from multer.fields() — see reviewRoutes.js
    if (req.files?.image?.[0]) {
      const file = req.files.image[0];
      image_url = await uploadToStorage(file.buffer, file.originalname, file.mimetype, "review-images");
    }

    if (req.files?.video?.[0]) {
      const file = req.files.video[0];
      video_url = await uploadToStorage(file.buffer, file.originalname, file.mimetype, "review-videos");
    }

    const { data, error } = await supabase
      .from("reviews")
      .insert([{ name: name.trim(), rating: Number(rating), review: review.trim(), image_url, video_url }])
      .select()
      .single();

    if (error) throw new Error(error.message);

    res.status(201).json({ success: true, review: data });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/reviews/:id — admin only
export const deleteReview = async (req, res, next) => {
  try {
    const { id } = req.params;

    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (error) throw new Error(error.message);

    res.json({ success: true, message: "Review deleted" });
  } catch (err) {
    next(err);
  }
};

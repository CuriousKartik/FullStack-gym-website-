import api from "./api";

export const fetchReviews = () => api.get("/reviews");

export const submitReview = (formData) =>
  api.post("/reviews", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const removeReview = (id) => api.delete(`/reviews/${id}`);

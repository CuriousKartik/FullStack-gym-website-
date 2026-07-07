import api from "./api";

export const adminLogin = (credentials) => api.post("/admin/login", credentials);

export const uploadGalleryImage = (formData) =>
  api.post("/admin/gallery", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const uploadWorkoutVideo = (formData) =>
  api.post("/admin/videos", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

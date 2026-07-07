import supabase from "../config/supabase.js";

/**
 * Uploads a file buffer to a Supabase Storage bucket and returns its public URL.
 * @param {Buffer} buffer - file buffer from multer memoryStorage
 * @param {string} originalName - original filename
 * @param {string} mimetype - file mimetype
 * @param {string} bucket - target bucket name (gallery | videos | review-images | review-videos)
 */
export const uploadToStorage = async (buffer, originalName, mimetype, bucket) => {
  const ext = originalName.split(".").pop();
  const fileName = `${Date.now()}-${Math.round(Math.random() * 1e6)}.${ext}`;

  const { error } = await supabase.storage.from(bucket).upload(fileName, buffer, {
    contentType: mimetype,
    upsert: false,
  });

  if (error) throw new Error(`Storage upload failed: ${error.message}`);

  const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
  return data.publicUrl;
};

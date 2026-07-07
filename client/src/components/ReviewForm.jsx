// import { useState } from "react";
// import { FaStar } from "react-icons/fa";
// import { submitReview } from "../services/reviewService";

// export default function ReviewForm({ onSubmitted }) {
//   const [name, setName] = useState("");
//   const [rating, setRating] = useState(0);
//   const [review, setReview] = useState("");
//   const [image, setImage] = useState(null);
//   const [video, setVideo] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!name || !rating || !review) {
//       setError("Please fill name, rating and review.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("name", name);
//     formData.append("rating", rating);
//     formData.append("review", review);
//     if (image) formData.append("image", image);
//     if (video) formData.append("video", video);

//     try {
//       setLoading(true);
//       const { data } = await submitReview(formData);
//       onSubmitted?.(data.review);
//       setName("");
//       setRating(0);
//       setReview("");
//       setImage(null);
//       setVideo(null);
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to submit review.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form className="review-form" onSubmit={handleSubmit}>
//       <input
//         type="text"
//         placeholder="Your Name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <div className="star-rating">
//         {[1, 2, 3, 4, 5].map((n) => (
//           <FaStar
//             key={n}
//             className={`star ${n <= rating ? "active" : ""}`}
//             onClick={() => setRating(n)}
//           />
//         ))}
//       </div>

//       <textarea
//         placeholder="Write your review..."
//         value={review}
//         onChange={(e) => setReview(e.target.value)}
//       />

//         <label>Upload Image (optional)</label>
//       <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />

//       <label>Upload Video (optional)</label>
//       <input type="file" accept="video/*" onChange={(e) => setVideo(e.target.files[0])} />

//       {error && <p style={{ color: "#f07167" }}>{error}</p>}

//       <button className="hero-btn" type="submit" disabled={loading}>
//         {loading ? "Submitting..." : "Submit Review"}
//       </button>
//     </form> 
//   );
// }

import { useState } from "react";
import { FaStar, FaCamera, FaVideo } from "react-icons/fa";
import { submitReview } from "../services/reviewService";

export default function ReviewForm({ onSubmitted }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !rating || !review) {
      setError("Please fill name, rating and review.");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("rating", rating);
    formData.append("review", review);

    if (image) formData.append("image", image);
    if (video) formData.append("video", video);

    try {
      setLoading(true);

      const { data } = await submitReview(formData);

      onSubmitted?.(data.review);

      setName("");
      setRating(0);
      setReview("");
      setImage(null);
      setVideo(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit review.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      {/* Name */}
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* Rating */}
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <FaStar
            key={n}
            className={`star ${n <= rating ? "active" : ""}`}
            onClick={() => setRating(n)}
          />
        ))}
      </div>

      {/* Review */}
      <textarea
        placeholder="Write your review..."
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />

      {/* Image Upload */}
      <label className="upload-label">Upload Image (Optional)</label>

      <label className="custom-file-upload">
        <FaCamera />
        Choose Image
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />
      </label>

      {image && <p className="file-name">📷 {image.name}</p>}

      {/* Video Upload */}
      <label className="upload-label">Upload Video (Optional)</label>

      <label className="custom-file-upload">
        <FaVideo />
        Choose Video
        <input
          type="file"
          accept="video/*"
          onChange={(e) => setVideo(e.target.files[0])}
        />
      </label>

      {video && <p className="file-name">🎥 {video.name}</p>}

      {/* Error */}
      {error && (
        <p
          style={{
            color: "#ff4d4d",
            marginTop: "10px",
            fontWeight: "600",
          }}
        >
          {error}
        </p>
      )}

      {/* Submit */}
      <button className="hero-btn" type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
}

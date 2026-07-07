// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { fetchReviews, removeReview } from "../services/reviewService";
// import { uploadGalleryImage, uploadWorkoutVideo } from "../services/adminService";
// import { useAuth } from "../hooks/useAuth";
// import ReviewCard from "../components/ReviewCard";

// export default function Dashboard() {
//   const [reviews, setReviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [galleryFile, setGalleryFile] = useState(null);
//   const [videoFile, setVideoFile] = useState(null);
//   const [message, setMessage] = useState("");
//   const { logout } = useAuth();
//   const navigate = useNavigate();

//   const loadReviews = async () => {
//     try {
//       const { data } = await fetchReviews();
//       setReviews(data.reviews);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadReviews();
//   }, []);

//   const handleDelete = async (id) => {
//     if (!confirm("Delete this review?")) return;
//     await removeReview(id);
//     setReviews((prev) => prev.filter((r) => r.id !== id));
//   };

//   const handleGalleryUpload = async (e) => {
//     e.preventDefault();
//     if (!galleryFile) return;
//     const formData = new FormData();
//     formData.append("file", galleryFile);
//     await uploadGalleryImage(formData);
//     setMessage("Gallery image uploaded successfully.");
//     setGalleryFile(null);
//   };

//   const handleVideoUpload = async (e) => {
//     e.preventDefault();
//     if (!videoFile) return;
//     const formData = new FormData();
//     formData.append("file", videoFile);
//     await uploadWorkoutVideo(formData);
//     setMessage("Workout video uploaded successfully.");
//     setVideoFile(null);
//   };

//   const handleLogout = () => {
//     logout();
//     navigate("/admin/login");
//   };

//   return (
//     <div className="dashboard-container">
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
//         <h2>Admin Dashboard</h2>
//         <button className="delete-btn" onClick={handleLogout}>
//           Logout
//         </button>
//       </div>

//       {message && <p style={{ color: "lime" }}>{message}</p>}

//       <div className="upload-box">
//         <h3>Upload Gallery Image</h3>
//         <form onSubmit={handleGalleryUpload} style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
//           <input type="file" accept="image/*" onChange={(e) => setGalleryFile(e.target.files[0])} />
//           <button className="hero-btn" type="submit">Upload</button>
//         </form>
//       </div>

//       <div className="upload-box">
//         <h3>Upload Workout Video</h3>
//         <form onSubmit={handleVideoUpload} style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
//           <input type="file" accept="video/*" onChange={(e) => setVideoFile(e.target.files[0])} />
//           <button className="hero-btn" type="submit">Upload</button>
//         </form>
//       </div>

//       <h3 style={{ margin: "30px 0 15px" }}>All Reviews ({reviews.length})</h3>
//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         <div className="review-grid">
//           {reviews.map((r) => (
//             <ReviewCard key={r.id} review={r} isAdmin onDelete={handleDelete} />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchReviews, removeReview } from "../services/reviewService";
import { useAuth } from "../hooks/useAuth";
import ReviewCard from "../components/ReviewCard";

export default function Dashboard() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const loadReviews = async () => {
    try {
      const { data } = await fetchReviews();
      setReviews(data.reviews);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this review?")) return;

    await removeReview(id);

    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="dashboard-container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h2>Admin Dashboard</h2>

        <button className="delete-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <h3 style={{ margin: "30px 0 15px" }}>
        All Reviews ({reviews.length})
      </h3>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="review-grid">
          {reviews.map((r) => (
            <ReviewCard
              key={r.id}
              review={r}
              isAdmin
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
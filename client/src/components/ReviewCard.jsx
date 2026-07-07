import { FaStar } from "react-icons/fa";

export default function ReviewCard({ review, onDelete, isAdmin }) {
  return (
    <div className="review-card">
      <h4>{review.name}</h4>
      <div>
        {[1, 2, 3, 4, 5].map((n) => (
          <FaStar key={n} color={n <= review.rating ? "#f07167" : "rgba(255,255,255,.3)"} />
        ))}
      </div>
      <p>{review.review}</p>
      {review.image_url && <img src={review.image_url} alt={`${review.name}'s review`} />}
      {review.video_url && <video controls src={review.video_url} />}
      <span style={{ fontSize: "0.8rem", opacity: 0.7 }}>
        {new Date(review.created_at).toLocaleDateString()}
      </span>

      {isAdmin && (
        <div style={{ marginTop: "12px" }}>
          <button className="delete-btn" onClick={() => onDelete(review.id)}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

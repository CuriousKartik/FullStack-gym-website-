import { useEffect, useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { fetchReviews } from "../services/reviewService";
import ReviewForm from "./ReviewForm";
import ReviewCard from "./ReviewCard";

export default function Reviews() {
  const [ref, active] = useReveal();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadReviews = async () => {
    try {
      const { data } = await fetchReviews();
      setReviews(data.reviews);
    } catch (err) {
      console.error("Failed to load reviews", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleSubmitted = (newReview) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  return (
    <section id="reviews" ref={ref} className={`reveal ${active ? "active" : ""}`}>
      <h2>Customer Reviews</h2>
      <ReviewForm onSubmitted={handleSubmitted} />

      {loading ? (
        <p style={{ textAlign: "center", marginTop: "30px" }}>Loading reviews...</p>
      ) : (
        <div className="review-grid" style={{ marginTop: "40px" }}>
          {reviews.map((r) => (
            <ReviewCard key={r.id} review={r} isAdmin={false} />
          ))}
        </div>
      )}
    </section>
  );
}

// Simple validation helpers — no external validation library needed for this scale.

export const validateReviewInput = ({ name, rating, review }) => {
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push("Name must be at least 2 characters");
  }
  if (!rating || Number(rating) < 1 || Number(rating) > 5) {
    errors.push("Rating must be between 1 and 5");
  }
  if (!review || review.trim().length < 5) {
    errors.push("Review must be at least 5 characters");
  }

  return errors;
};

export const validateLoginInput = ({ username, password }) => {
  const errors = [];
  if (!username) errors.push("Username is required");
  if (!password) errors.push("Password is required");
  return errors;
};

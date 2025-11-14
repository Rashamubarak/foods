import React, { useState } from "react";

export default function AddReviewForm({ onSubmit, initial = {} }) {
  const [rating, setRating] = useState(initial.rating || 0);
  const [comment, setComment] = useState(initial.comment || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ rating: Number(rating), comment });
    setRating(0);
    setComment("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3 style={{ margin: 0 }}>Write a review</h3>

      <label style={styles.label}>
        Rating
        <select value={rating} onChange={(e) => setRating(e.target.value)} style={styles.select} required>
          <option value="0">Choose rating</option>
          <option value="1">1 — Poor</option>
          <option value="2">2 — Fair</option>
          <option value="3">3 — Good</option>
          <option value="4">4 — Very good</option>
          <option value="5">5 — Excellent</option>
        </select>
      </label>

      <textarea
        style={styles.textarea}
        placeholder="Leave your comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
      />

      <button style={styles.button} type="submit">Submit Review</button>
    </form>
  );
}

const styles = {
  form: { maxWidth: 700, margin: "16px 0", display: "flex", flexDirection: "column", gap: 10 },
  label: { display: "flex", flexDirection: "column", fontSize: 14 },
  select: { padding: 8, borderRadius: 6, marginTop: 6 },
  textarea: { minHeight: 100, padding: 10, borderRadius: 6, border: "1px solid #ddd", fontSize: 14 },
  button: { padding: 10, borderRadius: 6, border: "none", background: "#4caf50", color: "white", cursor: "pointer" },
};

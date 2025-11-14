import React, { useState } from "react";

export default function AddRestaurantForm({ onSubmit, initial = {} }) {
  const [name, setName] = useState(initial.name || "");
  const [location, setLocation] = useState(initial.location || "");
  const [cuisine, setCuisine] = useState(initial.cuisine || "");
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // call parent with object; parent is responsible for uploading file if needed
    onSubmit({ name, location, cuisine, file });
    // keep fields (or clear if you'd like)
    setName("");
    setLocation("");
    setCuisine("");
    setFile(null);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.heading}>Add Restaurant</h2>

      <input
        style={styles.input}
        placeholder="Restaurant name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        style={styles.input}
        placeholder="Location (city, area)"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        required
      />

      <input
        style={styles.input}
        placeholder="Cuisine (optional)"
        value={cuisine}
        onChange={(e) => setCuisine(e.target.value)}
      />

      <input
        style={styles.input}
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button style={styles.button} type="submit">Save Restaurant</button>
    </form>
  );
}

const styles = {
  form: { maxWidth: 600, margin: "24px auto", display: "flex", flexDirection: "column", gap: 12 },
  heading: { margin: 0 },
  input: { padding: 10, borderRadius: 8, border: "1px solid #ddd", fontSize: 16 },
  button: { padding: 12, borderRadius: 8, border: "none", background: "#ff7043", color: "#fff", cursor: "pointer" },
};

import React from "react";
import { Link } from "react-router-dom";

export default function DishCard({ restaurantId, dish }) {
  return (
    <Link to={`/restaurant/${restaurantId}/dish/${dish.id}`} style={cardStyles.link}>
      <div style={cardStyles.card}>
        <img
          src={dish.imageUrl || "https://via.placeholder.com/300x180?text=Dish"}
          alt={dish.name}
          style={cardStyles.image}
        />
        <div style={cardStyles.body}>
          <h4 style={{ margin: "6px 0" }}>{dish.name}</h4>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <small>₹{dish.price ?? "-"}</small>
            <small>⭐ {Number(dish.rating || 0).toFixed(1)}</small>
          </div>
        </div>
      </div>
    </Link>
  );
}

const cardStyles = {
  link: { textDecoration: "none", color: "inherit" },
  card: { borderRadius: 10, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", background: "#fff" },
  image: { width: "100%", height: 160, objectFit: "cover", display: "block" },
  body: { padding: 12 },
};

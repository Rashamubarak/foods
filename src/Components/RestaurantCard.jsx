import React from "react";
import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {
  return (
    <div className="card shadow-sm p-3" style={{ width: "22rem", borderRadius: "12px" }}>
      
      {/* 🖼 Image Wrapper */}
      <div
        style={{
          width: "100%",
          height: "220px",
          background: "white",
          borderRadius: "10px",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={restaurant.imageUrl}
          alt={restaurant.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
          onError={(e) =>
            (e.target.src =
              "https://via.placeholder.com/400x220?text=No+Image")
          }
        />
      </div>

      {/* 🏷 Details */}
      <h4 className="mt-3">{restaurant.name}</h4>
      <p className="text-muted">{restaurant.location}</p>
      <p> <strong>{restaurant.rating || 0}</strong></p>

      <Link
        to={`/restaurant/${restaurant.id}`}
        className="btn btn-primary w-100"
      >
        View Details
      </Link>
    </div>
  );
}

export default RestaurantCard;

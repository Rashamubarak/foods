import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRestaurantById, updateRestaurant } from "../services/restaurantService";
import Navbar from "../Components/Navbar";

export default function EditRestaurant() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    const loadData = async () => {
      const res = await getRestaurantById(id);
      setName(res.name);
      setLocation(res.location);
    };
    loadData();
  }, [id]);

  const handleSave = async () => {
    await updateRestaurant(id, { name, location });
    alert("Restaurant updated successfully!");
    navigate(`/restaurant/${id}`);
  };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: "600px", margin: "50px auto" }}>
        <h2>Edit Restaurant</h2>

        <input
          type="text"
          value={name}
          placeholder="Restaurant Name"
          onChange={(e) => setName(e.target.value)}
          style={input}
        />
        <input
          type="text"
          value={location}
          placeholder="Location"
          onChange={(e) => setLocation(e.target.value)}
          style={input}
        />

        <button onClick={handleSave} style={btn}>Save Changes</button>
      </div>
    </>
  );
}

const btn = {
  background: "#ff7043",
  color: "#fff",
  padding: "10px 20px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
};

const input = {
  width: "100%",
  padding: 12,
  marginBottom: 10,
  borderRadius: 6,
  border: "1px solid #ccc",
};

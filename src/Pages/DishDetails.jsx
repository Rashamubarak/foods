import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../Components/Navbar";
import { getDishById } from "../services/dishService";

export default function DishDetails() {
  const { dishId } = useParams();
  const [dish, setDish] = useState(null);

  useEffect(() => {
    getDishById(dishId).then(setDish);
  }, [dishId]);

  if (!dish) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 700, margin: "20px auto" }}>
        <img src={dish.imageUrl} style={styles.image} alt="" />
        <h2>{dish.name}</h2>
        <p>Price: ₹{dish.price}</p>
        <p> {dish.rating}</p>
        <p>{dish.description}</p>
      </div>
    </>
  );
}

const styles = {
  image: { width: "100%", borderRadius: 10, marginBottom: 20 },
};

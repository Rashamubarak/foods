import React from "react";
import AddRestaurantForm from "../Components/AddRestaurantForm";
import Navbar from "../Components/Navbar";
import { addDish } from "../services/dishService";

export default function AddDish() {
  const handleSubmit = async (data) => {
    const res = await addDish(data);
    if (res.success) alert("Dish added!");
    else alert(res.message);
  };

  return (
    <>
      <Navbar />
      <AddRestaurantForm onSubmit={handleSubmit} />
    </>
  );
}

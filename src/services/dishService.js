// src/services/dishService.js

import { db } from "../firebase/config";
import { collection, addDoc, getDocs, doc, getDoc, deleteDoc, updateDoc } from "firebase/firestore";

// Add a dish to restaurant
export const addDish = async (restaurantId, dish) => {
  try {
    const ref = collection(db, "restaurants", restaurantId, "dishes");
    const added = await addDoc(ref, dish);
    return { success: true, id: added.id };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// Fetch all dishes for a restaurant  ✅ FIXED
export const getDishes = async (restaurantId) => {
  try {
    const ref = collection(db, "restaurants", restaurantId, "dishes");
    const snap = await getDocs(ref);
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (err) {
    return [];
  }
};

// Get a single dish
export const getDishById = async (restaurantId, dishId) => {
  const ref = doc(db, "restaurants", restaurantId, "dishes", dishId);
  const snap = await getDoc(ref);
  return { id: snap.id, ...snap.data() };
};

// Edit dish
export const updateDish = async (restaurantId, dishId, updatedData) => {
  const ref = doc(db, "restaurants", restaurantId, "dishes", dishId);
  await updateDoc(ref, updatedData);
};

// Delete dish
export const deleteDish = async (restaurantId, dishId) => {
  const ref = doc(db, "restaurants", restaurantId, "dishes", dishId);
  await deleteDoc(ref);
};

// src/services/restaurantService.js
import { db } from "../firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  deleteDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

const restaurantsCollection = collection(db, "restaurants");

// Default images
const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1555992336-03a23c90c6a9?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1460306855393-0410f61241c7?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
];


const randomImage = () =>
  DEFAULT_IMAGES[Math.floor(Math.random() * DEFAULT_IMAGES.length)];

// ⭐ ADD restaurant
export const addRestaurant = async (data) => {
  try {
    const payload = {
      ...data,
      imageUrl: randomImage(),
      rating: 0,
      createdAt: serverTimestamp(),
    };

    const res = await addDoc(restaurantsCollection, payload);
    return { success: true, id: res.id };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// ⭐ GET all restaurants
export const getRestaurants = async () => {
  const snap = await getDocs(restaurantsCollection);
  return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

// ⭐ GET single restaurant
export const getRestaurantById = async (id) => {
  const snap = await getDoc(doc(db, "restaurants", id));
  return { id: snap.id, ...snap.data() };
};

// ⭐ DELETE restaurant  (⬅ required)
export const deleteRestaurant = async (id) => {
  try {
    await deleteDoc(doc(db, "restaurants", id));
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// ⭐ UPDATE restaurant  (⬅ required)
export const updateRestaurant = async (id, updatedData) => {
  try {
    await updateDoc(doc(db, "restaurants", id), updatedData);
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

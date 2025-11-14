import { db } from "../firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
  doc,
  deleteDoc
} from "firebase/firestore";
import { updateRestaurant } from "./restaurantService";
import { getCurrentUser } from "./authService";

// ⭐ Add Review
export const addReview = async (restaurantId, { rating, comment }) => {
  try {
    const user = getCurrentUser()?.email;

    if (!user) return { success: false, message: "Login required" };

    const ref = collection(db, "restaurants", restaurantId, "reviews");

    await addDoc(ref, {
      rating: Number(rating),
      comment,
      user,  
      createdAt: serverTimestamp(),
    });

    await recalcRestaurantRating(restaurantId);

    return { success: true };
  } catch (err) {
    console.error(err);
    return { success: false, message: err.message };
  }
};

// ⭐ Get Reviews
export const getReviews = async (restaurantId) => {
  try {
    const ref = collection(db, "restaurants", restaurantId, "reviews");
    const snap = await getDocs(ref);
    return {
      success: true,
      data: snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// ⭐ Delete Review
export const deleteReview = async (restaurantId, reviewId) => {
  await deleteDoc(doc(db, "restaurants", restaurantId, "reviews", reviewId));
  await recalcRestaurantRating(restaurantId);
};

// ⭐ Update Average Rating After Each Review
const recalcRestaurantRating = async (restaurantId) => {
  try {
    const ref = collection(db, "restaurants", restaurantId, "reviews");
    const snap = await getDocs(ref);

    const reviews = snap.docs.map((d) => d.data());
    const avg =
      reviews.length > 0
        ? reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length
        : 0;

    await updateRestaurant(restaurantId, { rating: Number(avg.toFixed(1)) });
  } catch (err) {
    console.error("Rating update failed:", err);
  }
};

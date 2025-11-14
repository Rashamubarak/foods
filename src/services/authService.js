import { auth } from "../firebase/config";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged 
} from "firebase/auth";

// Signup
export const registerUser = async (email, password) => {
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// Login
export const loginUser = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// Logout
export const logoutUser = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
};

// Check logged in user
export const onAuthChanged = (callback) => {
  return onAuthStateChanged(auth, callback);
};

// Get current user (optional helper)
export const getCurrentUser = () => auth.currentUser;

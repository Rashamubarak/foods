import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD24BkerN0LTUN3z4QdsJIEkx24BVFbk6g",
  authDomain: "foodie-review-app.firebaseapp.com",
  projectId: "foodie-review-app",
  storageBucket: "foodie-review-app.firebasestorage.app",
  messagingSenderId: "464398999998",
  appId: "1:464398999998:web:f5d924af00609e6cca99ef"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

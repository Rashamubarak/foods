// src/services/imageupload.js
import { storage } from "../firebase/config";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

/**
 * uploadImage(file, path) -> returns download URL or throws
 * default path: 'restaurantImages'
 */
export const uploadImage = async (file, path = "restaurantImages") => {
  if (!file) return "";
  try {
    const fileRef = ref(storage, `${path}/${Date.now()}_${file.name}`);
    await uploadBytes(fileRef, file);
    const url = await getDownloadURL(fileRef);
    return url;
  } catch (err) {
    console.error("uploadImage error:", err);
    throw err;
  }
};

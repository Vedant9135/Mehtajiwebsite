import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAK10ZoSTCUsVsXTOg3bT_EK1SPo5q1YFU",
  authDomain: "mahetaji-81d3e.firebaseapp.com",
  projectId: "mahetaji-81d3e",
  storageBucket: "mahetaji-81d3e.firebasestorage.app",
  messagingSenderId: "1057659589094",
  appId: "1:1057659589094:web:d1e456cccdf9ca78ebc627"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

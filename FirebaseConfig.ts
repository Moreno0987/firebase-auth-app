import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Konfigurasi Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCl_vMSJiiPIt_-7NeEX2FSPyUsifht2e0",
  authDomain: "fir-auth-app-5aa5d.firebaseapp.com",
  projectId: "fir-auth-app-5aa5d",
  storageBucket: "fir-auth-app-5aa5d.firebasestorage.app",
  messagingSenderId: "249431966713",
  appId: "1:249431966713:web:3ea4005764efbdb92a7328",
  measurementId: "G-84D6Z217Q6",
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
export const FIREBASE_AUTH = getAuth(app); // Tanpa getReactNativePersistence
export const FIREBASE_DB = getFirestore(app);

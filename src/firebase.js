// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAx7Kfq2lZY9_Yo3s0fjcR95bVfZ6jOKP4",
  authDomain: "law-connect-6c330.firebaseapp.com",
  projectId: "law-connect-6c330",
  storageBucket: "law-connect-6c330.firebasestorage.app",
  messagingSenderId: "708653908107",
  appId: "1:708653908107:web:c9459dce28b2f5292f948e",
  measurementId: "G-0H0L41XM5D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth service for Google/Phone sign-in
export const auth = getAuth(app);
export default app;

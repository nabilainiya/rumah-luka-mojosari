import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyC5X5EKpPfV247LbjF3Yf1gWeesULLjm0Y",
    authDomain: "rumah-luka-mojosari.firebaseapp.com",
    projectId: "rumah-luka-mojosari",
    storageBucket: "rumah-luka-mojosari.firebasestorage.app",
    messagingSenderId: "70075065244",
    appId: "1:70075065244:web:d0e5e494bf5940f0835e59",
    measurementId: "G-SZGLD8K28Y"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

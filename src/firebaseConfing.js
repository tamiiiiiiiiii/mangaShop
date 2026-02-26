// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBBAm6q-tIsPmjqmA1nS-klcIVrQZDWeec",
  authDomain: "mangashop-cc841.firebaseapp.com",
  projectId: "mangashop-cc841",
  storageBucket: "mangashop-cc841.firebasestorage.app",
  messagingSenderId: "802218157762",
  appId: "1:802218157762:web:f0bdd249c76de577b47d5b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db= getFirestore(app);
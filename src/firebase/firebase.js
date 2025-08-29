// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { GoogleAuthProvider } from "firebase/auth/web-extension";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBNYVSg0NiS2V9A0rBLSY_2lhJuHE3YWLI",
  authDomain: "authemail-daa88.firebaseapp.com",
  projectId: "authemail-daa88",
  storageBucket: "authemail-daa88.firebasestorage.app",
  messagingSenderId: "414388382624",
  appId: "1:414388382624:web:510dbaf9e522eb2f9992c5",
  measurementId: "G-YH40VW6SBF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const  googleProvider = new GoogleAuthProvider();
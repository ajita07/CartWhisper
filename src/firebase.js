// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAcaE-PNsckhPpa0xIGZ7mfQpMdy2oklNQ",
  authDomain: "cartwhisper-642fd.firebaseapp.com",
  projectId: "cartwhisper-642fd",
  storageBucket: "cartwhisper-642fd.firebasestorage.app",
  messagingSenderId: "643710618494",
  appId: "1:643710618494:web:985a637142d630e8c5412f",
  measurementId: "G-LKK6CR7N65"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);
export const auth = getAuth(app);
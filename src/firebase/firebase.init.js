// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCisLwpR9sZbgE3KdaVjZ8vaaM9fCH9V10",
  authDomain: "react-firebase-integrati-6986b.firebaseapp.com",
  projectId: "react-firebase-integrati-6986b",
  storageBucket: "react-firebase-integrati-6986b.firebasestorage.app",
  messagingSenderId: "218770489879",
  appId: "1:218770489879:web:f09f0b82a38263abecd252"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
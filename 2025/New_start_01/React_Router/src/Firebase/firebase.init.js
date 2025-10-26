// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDhK6yrn8ydf8xjvpRIBFMGvgh703Uw6TE",
  authDomain: "react-router-6e40a.firebaseapp.com",
  projectId: "react-router-6e40a",
  storageBucket: "react-router-6e40a.firebasestorage.app",
  messagingSenderId: "835959413565",
  appId: "1:835959413565:web:a29d7f64ce8bf90acdc354"
};

// Initialize Firebase
const App = initializeApp(firebaseConfig);
export const auth = getAuth(App);
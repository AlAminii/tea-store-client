// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDMJ5OCvUSH__Fp1yjFpy8_me6IFApHiEQ",
  authDomain: "tea-store-d0eb2.firebaseapp.com",
  projectId: "tea-store-d0eb2",
  storageBucket: "tea-store-d0eb2.firebasestorage.app",
  messagingSenderId: "263623363047",
  appId: "1:263623363047:web:038bdd536aca5a96a3d542"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
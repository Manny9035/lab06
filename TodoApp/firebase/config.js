
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD9fseShm-OwLev5yXzcENHcO2FOBSUx6E",
  authDomain: "todo-app-41ac6.firebaseapp.com",
  projectId: "todo-app-41ac6",
  storageBucket: "todo-app-41ac6.firebasestorage.app",
  messagingSenderId: "1013640387677",
  appId: "1:1013640387677:web:3706cd16585f9c4e8b41b4",
  measurementId: "G-CPM208WW6S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
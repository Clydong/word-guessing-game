import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDPtI2xvcLlfwOkKWDmk9V_m-5Kb1cH69Q",
  authDomain: "wordmastergame-d6edd.firebaseapp.com",
  projectId: "wordmastergame-d6edd",
  storageBucket: "wordmastergame-d6edd.firebasestorage.app",
  messagingSenderId: "334201705198",
  appId: "1:334201705198:web:d63763d63a1646c81059ff"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);    
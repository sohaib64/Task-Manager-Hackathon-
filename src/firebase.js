import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDf8GceLKaAHkqfVEJUV8fKIj1hIutScQs",
  authDomain: "smit-1280e.firebaseapp.com",
  projectId: "smit-1280e",
  storageBucket: "smit-1280e.firebasestorage.app",
  messagingSenderId: "156871368144",
  appId: "1:156871368144:web:3663b9466abd674fea2dd5"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAugtZ4bZyO6DqTRcQlKgNhEN4JHkwteiQ",
  authDomain: "laundydbtest.firebaseapp.com",
  projectId: "laundydbtest",
  storageBucket: "laundydbtest.firebasestorage.app",
  messagingSenderId: "102549077516",
  appId: "1:102549077516:web:683edf5013050217c33829",
  measurementId: "G-C8128GSJHT",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDOHOyc2lliqB8CWi8A0MldJgU7-QZglbk",
  authDomain: "exideus-48c49.firebaseapp.com",
  projectId: "exideus-48c49",
  storageBucket: "exideus-48c49.firebasestorage.app",
  messagingSenderId: "887795576810",
  appId: "1:887795576810:web:496097cd91a8479e37cc93",
  measurementId: "G-NETY6TVHVW",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
auth.useDeviceLanguage();

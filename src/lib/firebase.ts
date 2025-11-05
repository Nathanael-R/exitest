import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, indexedDBLocalPersistence, browserLocalPersistence } from "firebase/auth";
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

// Ensure auth persists across app restarts (e.g., Android PWA)
// Prefer IndexedDB (more resilient on mobile) and fall back to localStorage if needed.
try {
  // Fire and forget — persistence choice is stored and reused by Firebase.
  setPersistence(auth, indexedDBLocalPersistence).catch(() =>
    setPersistence(auth, browserLocalPersistence).catch(() => void 0)
  );
} catch {
  // Ignore — default persistence will apply.
}

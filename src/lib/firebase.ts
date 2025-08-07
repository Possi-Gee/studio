import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "swiftshop-gh.firebaseapp.com",
  projectId: "swiftshop-gh",
  storageBucket: "swiftshop-gh.appspot.com",
  messagingSenderId: "1057404474472",
  appId: "1:1057404474472:web:13e56c7128532f1f51e01b",
  measurementId: "G-G652RLH5E1"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

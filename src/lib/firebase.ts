import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, browserSessionPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCbpEAPhvdDVsa0xej-I5tbNmkK-scOVFA",
  authDomain: "swiftshop-gh.firebaseapp.com",
  projectId: "swiftshop-gh",
  storageBucket: "swiftshop-gh.firebasestorage.app",
  messagingSenderId: "437203818271",
  appId: "1:437203818271:web:5fb2605b51cd173453422a"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Get the auth instance. This will use browser session persistence.
const auth = getAuth(app);
auth.setPersistence(browserSessionPersistence);


const db = getFirestore(app);

export { app, auth, db };

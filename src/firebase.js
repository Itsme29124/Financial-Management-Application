import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const app = initializeApp({
  apiKey: "AIzaSyD2jjJIAXV2UvDD-OopLKcBlNpUyFT9nJU",
  authDomain: "financial-management-app-55457.firebaseapp.com",
  projectId: "financial-management-app-55457",
  storageBucket: "financial-management-app-55457.firebasestorage.app",
  messagingSenderId: "502410752897",
  appId: "1:502410752897:web:705098780cdb0fed7c6e80",
  measurementId: "G-1XFYLFXZS1"
});

const auth = getAuth(app);
const firestore = getFirestore(app);

export { auth, firestore };

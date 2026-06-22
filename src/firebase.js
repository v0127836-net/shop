import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyC5fkOSQG8qdyssJXrZeXVHhwZnq2A8oeY",
  authDomain: "gadjet-shop.firebaseapp.com",
  projectId: "gadjet-shop",
  storageBucket: "gadjet-shop.firebasestorage.app",
  messagingSenderId: "957740477972",
  appId: "1:957740477972:web:55b6ac56034d91fbb88101",
  measurementId: "G-CS4TCN1XW2"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

export default app;

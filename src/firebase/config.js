// ─── FIREBASE CONFIGURATION ──────────────────────────────────────────────────
// Replace the values below with your actual Firebase project credentials.
// Get them from: Firebase Console → Project Settings → Your Apps → Firebase SDK snippet
//
// HOW TO GET YOUR CONFIG:
// 1. Go to https://console.firebase.google.com
// 2. Create a project (e.g. "dhanvantari-hms")
// 3. Click the </> (Web) icon to register your app
// 4. Copy the firebaseConfig object and paste the values below
// 5. Enable Firestore: Build → Firestore Database → Create database
// 6. Enable Authentication: Build → Authentication → Get started → Email/Password

import { initializeApp }     from "firebase/app";
import { getFirestore }      from "firebase/firestore";
import { getAuth }           from "firebase/auth";
import { getStorage }        from "firebase/storage";

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY            || "YOUR_API_KEY",
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN        || "YOUR_PROJECT.firebaseapp.com",
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID         || "YOUR_PROJECT_ID",
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET     || "YOUR_PROJECT.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID|| "YOUR_SENDER_ID",
  appId:             import.meta.env.VITE_FIREBASE_APP_ID             || "YOUR_APP_ID",
};

const app     = initializeApp(firebaseConfig);

export const db      = getFirestore(app);   // Firestore database
export const auth    = getAuth(app);        // Authentication
export const storage = getStorage(app);     // Cloud Storage (for future file uploads)

export default app;

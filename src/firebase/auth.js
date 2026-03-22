// ─── AUTHENTICATION SERVICE ───────────────────────────────────────────────────
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "./config";
import { usersService } from "./firestore";

// ── Core auth operations ──────────────────────────────────────────────────────
export const authService = {
  /** Login with email + password */
  async login(email, password) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  },

  /** Register new user + create Firestore profile */
  async register(email, password, { displayName, role = "doctor" }) {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName });
    await usersService.createProfile(cred.user.uid, {
      displayName,
      email,
      role,   // "admin" | "doctor" | "pharmacist"
    });
    return cred.user;
  },

  /** Logout */
  async logout() {
    await signOut(auth);
  },

  /** Send password reset email */
  async resetPassword(email) {
    await sendPasswordResetEmail(auth, email);
  },

  /** Listen to auth state changes */
  onAuthStateChanged(callback) {
    return onAuthStateChanged(auth, callback);
  },

  /** Get current user */
  get currentUser() {
    return auth.currentUser;
  },
};

export default authService;

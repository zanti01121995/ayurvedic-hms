// ─── useAuth ──────────────────────────────────────────────────────────────────
// Tracks Firebase auth state and the user's Firestore profile (role, displayName).
import { useState, useEffect } from "react";
import { authService }  from "../firebase/auth";
import { usersService } from "../firebase/firestore";

export function useAuth() {
  const [user,    setUser]    = useState(null);   // Firebase Auth user object
  const [profile, setProfile] = useState(null);   // Firestore user profile {role, displayName}
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    const unsub = authService.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        try {
          const prof = await usersService.getProfile(firebaseUser.uid);
          setProfile(prof);
        } catch (e) {
          console.warn("Could not load user profile:", e.message);
        }
      } else {
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const login = async (email, password) => {
    setError(null);
    try {
      await authService.login(email, password);
    } catch (e) {
      setError(friendlyError(e.code));
      throw e;
    }
  };

  const register = async (email, password, meta) => {
    setError(null);
    try {
      await authService.register(email, password, meta);
    } catch (e) {
      setError(friendlyError(e.code));
      throw e;
    }
  };

  const logout        = () => authService.logout();
  const resetPassword = (email) => authService.resetPassword(email);

  // Helper: role checks
  const isAdmin      = profile?.role === "admin";
  const isDoctor     = profile?.role === "doctor" || isAdmin;
  const isPharmacist = profile?.role === "pharmacist" || isAdmin;

  return {
    user, profile, loading, error,
    login, register, logout, resetPassword,
    isAdmin, isDoctor, isPharmacist,
  };
}

// Map Firebase error codes to user-friendly messages
function friendlyError(code) {
  const map = {
    "auth/user-not-found":        "No account found with this email.",
    "auth/wrong-password":        "Incorrect password. Please try again.",
    "auth/email-already-in-use":  "An account with this email already exists.",
    "auth/weak-password":         "Password must be at least 6 characters.",
    "auth/invalid-email":         "Please enter a valid email address.",
    "auth/too-many-requests":     "Too many attempts. Please try again later.",
    "auth/network-request-failed":"Network error. Check your internet connection.",
  };
  return map[code] || "An error occurred. Please try again.";
}

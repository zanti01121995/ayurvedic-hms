import { useState } from "react";
import { useAuthContext } from "../../context/AuthContext";

export default function LoginPage() {
  const { login, register, resetPassword, loading, error } = useAuthContext();

  const [mode,     setMode]     = useState("login");  // "login" | "register" | "reset"
  const [form,     setForm]     = useState({ email: "", password: "", displayName: "", role: "doctor" });
  const [submitting, setSubmitting] = useState(false);
  const [resetSent,  setResetSent]  = useState(false);
  const [localError, setLocalError] = useState("");

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    setSubmitting(true);
    try {
      if (mode === "login") {
        await login(form.email, form.password);
      } else if (mode === "register") {
        if (!form.displayName.trim()) { setLocalError("Full name is required."); setSubmitting(false); return; }
        await register(form.email, form.password, { displayName: form.displayName, role: form.role });
      } else if (mode === "reset") {
        await resetPassword(form.email);
        setResetSent(true);
      }
    } catch {
      // error already set via useAuth
    }
    setSubmitting(false);
  };

  const displayError = localError || error;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a0a00 0%, #3b1f0a 50%, #5c3317 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20, fontFamily: "Georgia, serif",
    }}>
      {/* Decorative pattern */}
      <div style={{ position: "fixed", inset: 0, opacity: 0.04, backgroundImage: "radial-gradient(circle, #c9a97a 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />

      <div style={{
        background: "#fffdf7", borderRadius: 16, width: "100%", maxWidth: 440,
        boxShadow: "0 32px 80px rgba(0,0,0,0.5)", border: "1.5px solid #c9a97a",
        overflow: "hidden", position: "relative",
      }}>
        {/* Header */}
        <div style={{ background: "linear-gradient(135deg, #3b1f0a, #5c3317)", padding: "32px 36px 24px", textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 10 }}>🏺</div>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: "#f5d99a", letterSpacing: ".04em" }}>
            Dhanvantari HMS
          </div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: 14, color: "#c9a97a", marginTop: 4 }}>
            Ayurvedic Hospital Management System
          </div>
        </div>

        {/* Form */}
        <div style={{ padding: "28px 36px 32px" }}>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18, fontWeight: 700, color: "#3b1f0a", marginBottom: 20, textAlign: "center" }}>
            {mode === "login"    ? "Sign In to Your Account" :
             mode === "register" ? "Create New Account" :
             "Reset Password"}
          </div>

          {resetSent ? (
            <div style={{ background: "#e8f5e9", border: "1px solid #a5d6a7", borderRadius: 8, padding: 16, textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>📧</div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 15, color: "#1b5e20", fontWeight: 700 }}>Reset Email Sent!</div>
              <div style={{ fontSize: 14, color: "#2e7d32", marginTop: 6 }}>Check your inbox for password reset instructions.</div>
              <button onClick={() => { setResetSent(false); setMode("login"); }}
                style={{ marginTop: 14, padding: "8px 20px", background: "#5c3317", color: "#fdf3e3", border: "none", borderRadius: 4, cursor: "pointer", fontFamily: "Georgia, serif", fontSize: 14 }}>
                Back to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Name field (register only) */}
              {mode === "register" && (
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", marginBottom: 5, fontSize: 12, textTransform: "uppercase", letterSpacing: ".06em", color: "#7a5c3a", fontWeight: 700 }}>Full Name *</label>
                  <input
                    type="text" required value={form.displayName}
                    onChange={e => set("displayName", e.target.value)}
                    placeholder="Dr. Anand Sharma"
                    style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #c9a97a", borderRadius: 6, fontFamily: "Georgia, serif", fontSize: 15, background: "#fdf8f0", color: "#2d1a0e", outline: "none" }}
                  />
                </div>
              )}

              {/* Role selector (register only) */}
              {mode === "register" && (
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: "block", marginBottom: 5, fontSize: 12, textTransform: "uppercase", letterSpacing: ".06em", color: "#7a5c3a", fontWeight: 700 }}>Role</label>
                  <select value={form.role} onChange={e => set("role", e.target.value)}
                    style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #c9a97a", borderRadius: 6, fontFamily: "Georgia, serif", fontSize: 15, background: "#fdf8f0", color: "#2d1a0e" }}>
                    <option value="doctor">🩺 Doctor (Vaidya)</option>
                    <option value="pharmacist">🌿 Pharmacist</option>
                    <option value="admin">⚙ Administrator</option>
                  </select>
                </div>
              )}

              {/* Email */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", marginBottom: 5, fontSize: 12, textTransform: "uppercase", letterSpacing: ".06em", color: "#7a5c3a", fontWeight: 700 }}>Email Address</label>
                <input
                  type="email" required value={form.email}
                  onChange={e => set("email", e.target.value)}
                  placeholder="doctor@dhanvantari.com"
                  style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #c9a97a", borderRadius: 6, fontFamily: "Georgia, serif", fontSize: 15, background: "#fdf8f0", color: "#2d1a0e", outline: "none" }}
                />
              </div>

              {/* Password */}
              {mode !== "reset" && (
                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", marginBottom: 5, fontSize: 12, textTransform: "uppercase", letterSpacing: ".06em", color: "#7a5c3a", fontWeight: 700 }}>
                    {mode === "register" ? "Password (min. 6 chars)" : "Password"}
                  </label>
                  <input
                    type="password" required value={form.password}
                    onChange={e => set("password", e.target.value)}
                    placeholder="••••••••"
                    minLength={6}
                    style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #c9a97a", borderRadius: 6, fontFamily: "Georgia, serif", fontSize: 15, background: "#fdf8f0", color: "#2d1a0e", outline: "none" }}
                  />
                </div>
              )}

              {/* Error */}
              {displayError && (
                <div style={{ background: "#ffebee", border: "1px solid #ef9a9a", borderRadius: 6, padding: "10px 14px", marginBottom: 16, fontFamily: "Georgia, serif", fontSize: 14, color: "#c62828" }}>
                  ⚠ {displayError}
                </div>
              )}

              {/* Submit */}
              <button type="submit" disabled={submitting || loading}
                style={{ width: "100%", padding: "12px", background: submitting ? "#c9a97a" : "#5c3317", color: "#fdf3e3", border: "none", borderRadius: 6, cursor: submitting ? "not-allowed" : "pointer", fontFamily: "'Playfair Display', Georgia, serif", fontSize: 16, fontWeight: 700, transition: "background .2s" }}>
                {submitting ? "Please wait…" :
                 mode === "login"    ? "Sign In →" :
                 mode === "register" ? "Create Account →" :
                 "Send Reset Link →"}
              </button>
            </form>
          )}

          {/* Mode switchers */}
          {!resetSent && (
            <div style={{ marginTop: 20, textAlign: "center", fontFamily: "Georgia, serif", fontSize: 14, color: "#7a5c3a" }}>
              {mode === "login" && (
                <>
                  <span>Don't have an account? </span>
                  <button onClick={() => { setMode("register"); setLocalError(""); }}
                    style={{ background: "none", border: "none", color: "#5c3317", cursor: "pointer", fontWeight: 700, textDecoration: "underline", fontFamily: "Georgia, serif", fontSize: 14 }}>
                    Register
                  </button>
                  <span style={{ margin: "0 8px" }}>·</span>
                  <button onClick={() => { setMode("reset"); setLocalError(""); }}
                    style={{ background: "none", border: "none", color: "#7a5c3a", cursor: "pointer", textDecoration: "underline", fontFamily: "Georgia, serif", fontSize: 14 }}>
                    Forgot password?
                  </button>
                </>
              )}
              {mode !== "login" && (
                <>
                  <button onClick={() => { setMode("login"); setLocalError(""); }}
                    style={{ background: "none", border: "none", color: "#5c3317", cursor: "pointer", fontWeight: 700, textDecoration: "underline", fontFamily: "Georgia, serif", fontSize: 14 }}>
                    ← Back to Login
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: "12px 36px", background: "#fdf3e3", borderTop: "1px solid #e2c9a0", textAlign: "center", fontFamily: "Georgia, serif", fontSize: 12, color: "#7a5c3a", fontStyle: "italic" }}>
          "Sarve Bhavantu Sukhinah" — May all beings be healthy and happy
        </div>
      </div>
    </div>
  );
}

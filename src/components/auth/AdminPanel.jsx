import { useState } from "react";
import { useAuthContext } from "../../context/AuthContext";
import { runSeeder }      from "../../firebase/seeder";
import { usersService }   from "../../firebase/firestore";
import { authService }    from "../../firebase/auth";

export default function AdminPanel({ onClose }) {
  const { profile, isAdmin } = useAuthContext();
  const [seeding,    setSeeding]    = useState(false);
  const [seedResult, setSeedResult] = useState(null);
  const [newUser,    setNewUser]    = useState({ email: "", password: "", displayName: "", role: "doctor" });
  const [creating,   setCreating]   = useState(false);
  const [createMsg,  setCreateMsg]  = useState("");

  if (!isAdmin) {
    return (
      <div style={overlay}>
        <div style={{ ...modal, maxWidth: 400, textAlign: "center", padding: 40 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔒</div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, color: "#3b1f0a", marginBottom: 8 }}>Access Denied</div>
          <div style={{ color: "#7a5c3a", marginBottom: 20 }}>Only administrators can access this panel.</div>
          <button onClick={onClose} style={btnPrimary}>Close</button>
        </div>
      </div>
    );
  }

  const handleSeed = async (force = false) => {
    setSeeding(true);
    setSeedResult(null);
    try {
      const result = await runSeeder({ force });
      setSeedResult(result.skipped
        ? { type: "info", msg: "Data already seeded. Use Force Re-seed to overwrite." }
        : { type: "success", msg: "✅ All initial data seeded to Firebase successfully!" }
      );
    } catch (e) {
      setSeedResult({ type: "error", msg: "❌ Seeding failed: " + e.message });
    }
    setSeeding(false);
  };

  const handleCreateUser = async () => {
    if (!newUser.email || !newUser.password || !newUser.displayName) {
      setCreateMsg("All fields are required.");
      return;
    }
    setCreating(true);
    setCreateMsg("");
    try {
      await authService.register(newUser.email, newUser.password, {
        displayName: newUser.displayName,
        role: newUser.role,
      });
      setCreateMsg(`✅ User "${newUser.displayName}" created as ${newUser.role}.`);
      setNewUser({ email: "", password: "", displayName: "", role: "doctor" });
    } catch (e) {
      setCreateMsg("❌ " + e.message);
    }
    setCreating(false);
  };

  return (
    <div style={overlay}>
      <div style={{ ...modal, maxWidth: 680 }}>
        {/* Header */}
        <div style={{ background: "linear-gradient(135deg,#3b1f0a,#5c3317)", padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", borderRadius: "12px 12px 0 0" }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700, color: "#fdf3e3" }}>⚙ Admin Panel</div>
            <div style={{ fontFamily: "'Crimson Text',serif", fontSize: 13, color: "#c9a97a", marginTop: 2 }}>Signed in as {profile?.displayName}</div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.3)", color: "#fdf3e3", width: 30, height: 30, borderRadius: "50%", cursor: "pointer", fontSize: 18 }}>×</button>
        </div>

        <div style={{ padding: 24, overflowY: "auto", maxHeight: "80vh" }}>

          {/* ── Database Seeding ── */}
          <section style={{ marginBottom: 28 }}>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 16, fontWeight: 700, color: "#3b1f0a", marginBottom: 6 }}>🌱 Database Seeding</div>
            <div style={{ fontFamily: "'Crimson Text',serif", fontSize: 14, color: "#7a5c3a", marginBottom: 14, lineHeight: 1.6 }}>
              Populate Firebase with the initial Medicine Library, Therapy Library, and Pharmacy Stock data.
              Run this <strong>once</strong> after setting up your Firebase project.
            </div>
            {seedResult && (
              <div style={{ padding: "10px 14px", borderRadius: 6, marginBottom: 12, fontFamily: "'Crimson Text',serif", fontSize: 14,
                background: seedResult.type === "success" ? "#e8f5e9" : seedResult.type === "info" ? "#e3f2fd" : "#ffebee",
                color:      seedResult.type === "success" ? "#1b5e20" : seedResult.type === "info" ? "#1565c0" : "#c62828",
                border: `1px solid ${seedResult.type === "success" ? "#a5d6a7" : seedResult.type === "info" ? "#90caf9" : "#ef9a9a"}`,
              }}>
                {seedResult.msg}
              </div>
            )}
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => handleSeed(false)} disabled={seeding} style={{ ...btnHerb, opacity: seeding ? .6 : 1 }}>
                {seeding ? "Seeding…" : "🌿 Seed Initial Data"}
              </button>
              <button onClick={() => handleSeed(true)} disabled={seeding}
                style={{ ...btnSecondary, color: "#c0392b", borderColor: "#c0392b", opacity: seeding ? .6 : 1 }}>
                ⚠ Force Re-seed
              </button>
            </div>
          </section>

          <hr style={{ border: "none", borderTop: "1px solid #e2c9a0", marginBottom: 24 }} />

          {/* ── Create New User ── */}
          <section>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 16, fontWeight: 700, color: "#3b1f0a", marginBottom: 6 }}>👤 Create New User Account</div>
            <div style={{ fontFamily: "'Crimson Text',serif", fontSize: 14, color: "#7a5c3a", marginBottom: 14 }}>
              Add doctors, pharmacists, or administrators to the system.
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div>
                <label style={lbl}>Full Name</label>
                <input style={inp} value={newUser.displayName} onChange={e => setNewUser(u => ({ ...u, displayName: e.target.value }))} placeholder="Dr. Anand Sharma" />
              </div>
              <div>
                <label style={lbl}>Role</label>
                <select style={inp} value={newUser.role} onChange={e => setNewUser(u => ({ ...u, role: e.target.value }))}>
                  <option value="doctor">🩺 Doctor (Vaidya)</option>
                  <option value="pharmacist">🌿 Pharmacist</option>
                  <option value="admin">⚙ Administrator</option>
                </select>
              </div>
              <div>
                <label style={lbl}>Email Address</label>
                <input style={inp} type="email" value={newUser.email} onChange={e => setNewUser(u => ({ ...u, email: e.target.value }))} placeholder="doctor@clinic.com" />
              </div>
              <div>
                <label style={lbl}>Temporary Password</label>
                <input style={inp} type="password" value={newUser.password} onChange={e => setNewUser(u => ({ ...u, password: e.target.value }))} placeholder="Min. 6 characters" />
              </div>
            </div>

            {createMsg && (
              <div style={{ padding: "9px 14px", borderRadius: 6, marginBottom: 12, fontFamily: "'Crimson Text',serif", fontSize: 14,
                background: createMsg.startsWith("✅") ? "#e8f5e9" : "#ffebee",
                color:      createMsg.startsWith("✅") ? "#1b5e20" : "#c62828",
                border:     `1px solid ${createMsg.startsWith("✅") ? "#a5d6a7" : "#ef9a9a"}`,
              }}>
                {createMsg}
              </div>
            )}

            <button onClick={handleCreateUser} disabled={creating} style={{ ...btnPrimary, opacity: creating ? .6 : 1 }}>
              {creating ? "Creating…" : "Create User Account"}
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const overlay   = { position: "fixed", inset: 0, background: "rgba(10,4,1,.75)", zIndex: 400, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 };
const modal     = { background: "#fffdf7", borderRadius: 12, width: "100%", boxShadow: "0 24px 70px rgba(10,4,1,.5)", border: "1.5px solid #c9a97a", overflow: "hidden" };
const btnPrimary  = { padding: "9px 20px", background: "#5c3317", color: "#fdf3e3", border: "none", borderRadius: 4, cursor: "pointer", fontFamily: "'Crimson Text',serif", fontSize: 15 };
const btnHerb     = { padding: "9px 20px", background: "#1b5e20", color: "#fdf3e3", border: "none", borderRadius: 4, cursor: "pointer", fontFamily: "'Crimson Text',serif", fontSize: 15 };
const btnSecondary= { padding: "9px 20px", background: "transparent", border: "1.5px solid #5c3317", color: "#5c3317", borderRadius: 4, cursor: "pointer", fontFamily: "'Crimson Text',serif", fontSize: 15 };
const lbl         = { display: "block", marginBottom: 4, fontSize: 12, textTransform: "uppercase", letterSpacing: ".05em", color: "#7a5c3a", fontWeight: 700, fontFamily: "'Crimson Text',serif" };
const inp         = { width: "100%", padding: "9px 12px", border: "1.5px solid #c9a97a", borderRadius: 4, fontFamily: "'Crimson Text',serif", fontSize: 15, background: "#fdf8f0", color: "#2d1a0e", outline: "none" };

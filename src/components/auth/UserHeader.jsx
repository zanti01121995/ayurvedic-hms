import { useAuthContext } from "../../context/AuthContext";

const ROLE_LABELS = {
  admin:      "⚙ Administrator",
  doctor:     "🩺 Vaidya (Doctor)",
  pharmacist: "🌿 Pharmacist",
};

const ROLE_COLORS = {
  admin:      { bg: "#f3e5f5", color: "#6a1b9a" },
  doctor:     { bg: "#e8f5e9", color: "#1b5e20" },
  pharmacist: { bg: "#e3f2fd", color: "#1565c0" },
};

export default function UserHeader() {
  const { user, profile, logout } = useAuthContext();

  if (!user) return null;

  const role   = profile?.role || "doctor";
  const name   = profile?.displayName || user.displayName || user.email;
  const colors = ROLE_COLORS[role] || ROLE_COLORS.doctor;

  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      padding: "8px 14px", borderTop: "1px solid rgba(201,169,122,.3)",
      margin: "8px 8px 0",
    }}>
      {/* Avatar */}
      <div style={{
        width: 36, height: 36, borderRadius: "50%",
        background: "linear-gradient(135deg, #c9a97a, #f5d99a)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 16, fontWeight: 700, color: "#3b1f0a", flexShrink: 0,
      }}>
        {name.charAt(0).toUpperCase()}
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: "'Crimson Text', Georgia, serif",
          fontSize: 14, fontWeight: 700, color: "#fdf3e3",
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}>
          {name}
        </div>
        <div style={{
          display: "inline-block", marginTop: 2,
          background: colors.bg, color: colors.color,
          borderRadius: 10, padding: "1px 8px",
          fontFamily: "'Crimson Text', Georgia, serif",
          fontSize: 11, fontWeight: 700,
        }}>
          {ROLE_LABELS[role] || role}
        </div>
      </div>

      {/* Logout */}
      <button
        onClick={logout}
        title="Sign out"
        style={{
          background: "rgba(255,255,255,.08)",
          border: "1px solid rgba(255,255,255,.2)",
          color: "#c9a97a", borderRadius: 4,
          padding: "4px 10px", cursor: "pointer",
          fontFamily: "'Crimson Text', Georgia, serif",
          fontSize: 12, flexShrink: 0,
        }}
      >
        Sign out
      </button>
    </div>
  );
}

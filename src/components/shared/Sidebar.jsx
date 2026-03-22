import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { useAuthContext } from "../../context/AuthContext";
import UserHeader  from "../auth/UserHeader";
import AdminPanel  from "../auth/AdminPanel";

export default function Sidebar() {
  const [showAdmin, setShowAdmin] = useState(false);
  const {
    view, setView, handleNew,
    medDB, therapyDB,
    setShowMedRef, setShowTherapyRef, setShowPharmacy, setShowAI,
    sidebarOpen, setSidebarOpen,
  } = useApp();
  const { isAdmin } = useAuthContext();

  const navItems = [
    { id: "dashboard", icon: "⌂", label: "Dashboard" },
    { id: "list",      icon: "☰", label: "All Patients" },
    { id: "form",      icon: "+", label: "New Patient" },
  ];

  const NavContent = ({ onClose }) => (
    <>
      <div style={{ padding: "26px 20px 18px", borderBottom: "1px solid rgba(201,169,122,.3)" }}>
        <div style={{ color: "#c9a97a", fontSize: 11, letterSpacing: ".15em", textTransform: "uppercase", marginBottom: 5, fontFamily: "'Crimson Text',serif" }}>✦ Ayurveda ✦</div>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, color: "#fdf3e3", fontWeight: 700, lineHeight: 1.3 }}>Dhanvantari<br />Hospital</div>
        <div style={{ color: "#c9a97a", fontSize: 13, marginTop: 4, fontFamily: "'Crimson Text',serif" }}>Management System</div>
      </div>

      <nav style={{ padding: "14px 12px", flex: 1 }}>
        {navItems.map(n => (
          <div key={n.id}
            className={`nav-item ${view === n.id ? "active" : ""}`}
            onClick={() => { if (n.id === "form") handleNew(); else setView(n.id); onClose?.(); }}>
            <span style={{ fontSize: 18, width: 24, textAlign: "center" }}>{n.icon}</span>
            <span>{n.label}</span>
          </div>
        ))}

        <div style={{ margin: "10px 0", borderTop: "1px solid rgba(201,169,122,.3)" }} />

        <div className="nav-item" onClick={() => { setShowMedRef(true); onClose?.(); }}>
          <span style={{ fontSize: 18, width: 24, textAlign: "center" }}>☘</span>
          <div>
            <div>Medicine Library</div>
            <div style={{ fontSize: 12, color: "#c9a97a", marginTop: 1 }}>{Object.keys(medDB).length} conditions</div>
          </div>
        </div>

        <div className="nav-item" onClick={() => { setShowTherapyRef(true); onClose?.(); }}>
          <span style={{ fontSize: 18, width: 24, textAlign: "center" }}>⚕</span>
          <div>
            <div>Therapy Library</div>
            <div style={{ fontSize: 12, color: "#c9a97a", marginTop: 1 }}>{Object.keys(therapyDB).length} conditions</div>
          </div>
        </div>

        <div className="nav-item" onClick={() => { setShowPharmacy(true); onClose?.(); }}>
          <span style={{ fontSize: 18, width: 24, textAlign: "center" }}>🌿</span>
          <div>
            <div>Pharmacy</div>
            <div style={{ fontSize: 12, color: "#c9a97a", marginTop: 1 }}>Stock &amp; Sales</div>
          </div>
        </div>

        <div style={{ margin: "10px 0", borderTop: "1px solid rgba(201,169,122,.3)" }} />

        {isAdmin && (
              <div className="nav-item" onClick={() => { setShowAdmin(true); onClose?.(); }}>
                <span style={{ fontSize: 16, width: 22, textAlign: "center" }}>⚙</span>
                <div><div>Admin Panel</div><div style={{ fontSize: 11, color: "#c9a97a" }}>Settings & Users</div></div>
              </div>
            )}
      <div className="nav-item nav-ai" onClick={() => { setShowAI(true); onClose?.(); }}>
          <span style={{ fontSize: 18, width: 24, textAlign: "center" }}>🏺</span>
          <div>
            <div style={{ color: "#f5d99a", fontWeight: 600 }}>AI Doctor</div>
            <div style={{ fontSize: 12, color: "#c9a97a", marginTop: 1 }}>Dhanvantari AI</div>
          </div>
        </div>
      </nav>

      <div style={{ padding: "14px 20px", borderTop: "1px solid rgba(201,169,122,.3)", color: "#c9a97a", fontSize: 13, fontFamily: "'Crimson Text',serif", textAlign: "center" }}>
        <div style={{ fontSize: 20, marginBottom: 4 }}>☯</div>
        <div style={{ fontStyle: "italic" }}>"Sarve Bhavantu Sukhinah"</div>
      </div>
      <UserHeader />
    </>
  );

  return (
    <>
      {/* ── Desktop Sidebar ── */}
      <aside className="sidebar-desktop" style={{ width: 240, background: "linear-gradient(180deg,#3b1f0a 0%,#5c3317 100%)", padding: "0 0 24px", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <NavContent />
      </aside>

      {/* ── Mobile Top Bar ── */}
      <div className="mobile-topbar">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="hamburger" onClick={() => setSidebarOpen(true)}>
            <span /><span /><span />
          </button>
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 16, fontWeight: 700, color: "#fdf3e3" }}>🏺 Dhanvantari HMS</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => setShowPharmacy(true)} style={{ background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.3)", color: "#fdf3e3", borderRadius: 4, padding: "5px 10px", fontSize: 12, cursor: "pointer" }}>🌿</button>
          <button onClick={() => setShowAI(true)} style={{ background: "rgba(201,169,122,.2)", border: "1px solid rgba(201,169,122,.4)", color: "#f5d99a", borderRadius: 4, padding: "5px 10px", fontSize: 12, cursor: "pointer" }}>🏺</button>
        </div>
      </div>

      {showAdmin && <AdminPanel onClose={() => setShowAdmin(false)} />}

      {/* ── Mobile Drawer Overlay ── */}
      <div className={`mobile-nav-overlay ${sidebarOpen ? "open" : ""}`} onClick={() => setSidebarOpen(false)}>
        <div className="mobile-nav-drawer" onClick={e => e.stopPropagation()}>
          <NavContent onClose={() => setSidebarOpen(false)} />
        </div>
      </div>
    </>
  );
}

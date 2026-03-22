import { useApp } from "../../context/AppContext";
import { THERAPIES } from "../../data/constants";

export default function Dashboard() {
  const {
    patients, stats, medDB, therapyDB,
    totalLibMeds, totalLibTherapies,
    setShowMedRef, setShowTherapyRef, setShowPharmacy, setShowAI,
    handleViewPatient,
  } = useApp();

  // Safe array accessor — Firestore docs may omit array fields
  const safeArr = (p, key) => Array.isArray(p?.[key]) ? p[key] : [];

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100%", width: "100%" }}>
      {/* Page Header */}
      <div style={{ marginBottom: 24 }}>
        <div className="serif" style={{ fontSize: 27, fontWeight: 700, color: "#3b1f0a" }}>
          Welcome to Dhanvantari HMS
        </div>
        <div className="body-font" style={{ color: "#7a5c3a", marginTop: 5 }}>
          Holistic patient management rooted in ancient wisdom
        </div>
      </div>

      {/* ── Library & Module Banners ── */}
      <div className="lib-banner" onClick={() => setShowMedRef(true)}>
        <div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 700, color: "#fdf3e3" }}>
            ☘ Medicine Reference Library
          </div>
          <div style={{ fontFamily: "'Crimson Text',serif", fontSize: 14, color: "rgba(255,255,255,.82)", marginTop: 2 }}>
            {Object.keys(medDB).length} conditions · {totalLibMeds} medicines — browse by disease &amp; add to Rx
          </div>
        </div>
        <span style={{ padding: "9px 20px", background: "rgba(255,255,255,.15)", color: "#fdf3e3", border: "1.5px solid rgba(255,255,255,.4)", borderRadius: 6, fontFamily: "'Crimson Text',serif", fontSize: 15, flexShrink: 0 }}>
          Open Library →
        </span>
      </div>

      <div style={{ background: "linear-gradient(90deg,#4a1060,#7b1fa2)", borderRadius: 8, padding: "13px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, cursor: "pointer" }}
        onClick={() => setShowTherapyRef(true)}>
        <div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 700, color: "#fdf3e3" }}>⚕ Therapy Reference Library</div>
          <div style={{ fontFamily: "'Crimson Text',serif", fontSize: 14, color: "rgba(255,255,255,.82)", marginTop: 2 }}>
            {Object.keys(therapyDB).length} conditions · {totalLibTherapies} therapies — procedure, benefits &amp; contraindications
          </div>
        </div>
        <span style={{ padding: "9px 20px", background: "rgba(255,255,255,.15)", color: "#fdf3e3", border: "1.5px solid rgba(255,255,255,.4)", borderRadius: 6, fontFamily: "'Crimson Text',serif", fontSize: 15, flexShrink: 0 }}>
          Open Library →
        </span>
      </div>

      <div style={{ background: "linear-gradient(90deg,#0d3320,#1b5e20)", borderRadius: 8, padding: "13px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, cursor: "pointer" }}
        onClick={() => setShowPharmacy(true)}>
        <div>
          <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 16, fontWeight: 700, color: "#fdf3e3" }}>🌿 Pharmacy &amp; Inventory Management</div>
          <div style={{ fontFamily: "'Crimson Text',serif", fontSize: 13, color: "rgba(255,255,255,.82)", marginTop: 2 }}>
            Stock levels · Sales data · Purchase orders · Critical stock warnings
          </div>
        </div>
        <span style={{ padding: "8px 18px", background: "rgba(255,255,255,.15)", color: "#fdf3e3", border: "1.5px solid rgba(255,255,255,.4)", borderRadius: 6, fontFamily: "'Crimson Text',serif", fontSize: 14, flexShrink: 0 }}>
          Open Pharmacy →
        </span>
      </div>

      <div style={{ background: "linear-gradient(135deg,#1a0a00,#3b1f0a)", borderRadius: 8, padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, cursor: "pointer", border: "1px solid #c9a97a" }}
        onClick={() => setShowAI(true)}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 42, height: 42, borderRadius: "50%", background: "linear-gradient(135deg,#c9a97a,#f5d99a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>🏺</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 700, color: "#f5d99a" }}>Dhanvantari AI — Ayurvedic Clinical Assistant</div>
            <div style={{ fontFamily: "'Crimson Text',serif", fontSize: 14, color: "#c9a97a", marginTop: 2 }}>
              Discuss diagnoses, treatment plans, herb interactions &amp; Panchakarma protocols
            </div>
          </div>
        </div>
        <span style={{ padding: "9px 20px", background: "rgba(201,169,122,.15)", color: "#f5d99a", border: "1.5px solid rgba(201,169,122,.4)", borderRadius: 6, fontFamily: "'Crimson Text',serif", fontSize: 15, flexShrink: 0, whiteSpace: "nowrap" }}>
          Chat Now →
        </span>
      </div>

      {/* ── Stat Cards ── */}
      <div className="four-col-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        {[
          { label: "Total Patients",   value: stats.total,  icon: "♦" },
          { label: "Registered Today", value: stats.today,  icon: "☀" },
          { label: "Active Therapies", value: stats.active, icon: "✦" },
          { label: "Prescriptions",    value: stats.rx,     icon: "⚕" },
        ].map((s, i) => (
          <div key={i} style={{ background: "linear-gradient(135deg,#5c3317,#7a4520)", color: "#fdf3e3", borderRadius: 10, padding: "20px 24px" }}>
            <div style={{ fontSize: 26, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 30, fontWeight: 700 }}>{s.value}</div>
            <div style={{ fontSize: 14, opacity: .85, fontFamily: "'Crimson Text',serif", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── Recent Patients + Therapy Overview ── */}
      <div className="two-col-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
        <div className="card">
          <div className="section-title">⊕ Recent Patients</div>
          {patients.length === 0 ? (
            <div style={{ color: "#7a5c3a", fontFamily: "'Crimson Text',serif", fontSize: 15, padding: "12px 0", fontStyle: "italic" }}>
              No patients registered yet. Click "+ Register New Patient" to begin.
            </div>
          ) : (
            [...patients].reverse().slice(0, 5).map(p => (
              <div key={p.firestoreId || p.id}
                onClick={() => handleViewPatient(p)}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #ede0c8", cursor: "pointer" }}>
                <div>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 600, fontSize: 16 }}>{p.name}</div>
                  <div style={{ fontSize: 14, color: "#7a5c3a", fontFamily: "'Crimson Text',serif" }}>
                    {p.id || p.firestoreId?.slice(0, 8)} · {p.prakriti || "—"} Prakriti
                  </div>
                </div>
                <span className="badge badge-brown">{p.registrationDate || "—"}</span>
              </div>
            ))
          )}
        </div>

        <div className="card">
          <div className="section-title">✦ Therapy Overview</div>
          {THERAPIES.slice(0, 7).map(t => {
            // Safe: use safeArr to handle patients whose therapies field may be undefined
            const count = patients.filter(p => safeArr(p, "therapies").includes(t)).length;
            return (
              <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid #ede0c8" }}>
                <span className="body-font">{t}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 80, height: 6, background: "#f0e6d3", borderRadius: 3 }}>
                    <div style={{ width: `${(count / Math.max(1, patients.length)) * 100}%`, height: "100%", background: "#5c3317", borderRadius: 3 }} />
                  </div>
                  <span style={{ fontSize: 14, color: "#7a5c3a", minWidth: 16 }}>{count}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

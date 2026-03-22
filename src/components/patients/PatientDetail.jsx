import { useApp } from "../../context/AppContext";
import { exportPatientPDF } from "../../utils/pdfExport";

const s = (v) => (v === null || v === undefined) ? "" : String(v);
const a = (v) => Array.isArray(v) ? v : [];

export default function PatientDetail() {
  const { selected, setView, handleEdit, setShowMedRef, setShowTherapyRef, setShowAI, handleDeletePatient } = useApp();
  if (!selected) return null;

  const symptoms      = a(selected.symptoms);
  const investigations = a(selected.investigations);
  const therapies     = a(selected.therapies);
  const prescriptions = a(selected.prescriptions);

  return (
    <div>
      {/* Header */}
      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:22, flexWrap:"wrap" }}>
        <button className="btn-secondary" onClick={() => setView("list")}>← Back</button>
        <div className="serif" style={{ fontSize:23, fontWeight:700, color:"#3b1f0a" }}>{s(selected.name)}</div>
        <span className="badge badge-brown">{s(selected.id) || s(selected.firestoreId)?.slice(0,8)}</span>
        <div style={{ marginLeft:"auto", display:"flex", gap:8, flexWrap:"wrap" }}>
          <button onClick={() => exportPatientPDF(selected)}
            style={{ padding:"8px 16px", background:"#c0392b", color:"white", border:"none", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:14 }}>
            📄 Export PDF
          </button>
          <button className="btn-ai" onClick={() => setShowAI(true)}>🏺 Ask AI</button>
          <button className="btn-therapy" onClick={() => setShowTherapyRef(true)}>⚕ Therapy Library</button>
          <button className="btn-herb" onClick={() => setShowMedRef(true)}>☘ Medicine Library</button>
          <button className="btn-primary" onClick={() => handleEdit(selected)}>Edit Record</button>
        </div>
      </div>

      {/* Info + Constitution */}
      <div className="two-col-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, marginBottom:18 }}>
        <div className="card">
          <div className="section-title">♦ Patient Information</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            {[["Age", s(selected.age)], ["Gender", s(selected.gender)], ["Blood Group", s(selected.bloodGroup)], ["Phone", s(selected.phone)], ["Occupation", s(selected.occupation)], ["Marital Status", s(selected.maritalStatus)]].map(([label, val]) =>
              val ? (
                <div key={label}>
                  <div style={{ fontSize:12, textTransform:"uppercase", letterSpacing:".07em", color:"#7a5c3a", fontFamily:"'Crimson Text',serif" }}>{label}</div>
                  <div className="body-font" style={{ fontWeight:600 }}>{val}</div>
                </div>
              ) : null
            )}
          </div>
        </div>

        <div className="card">
          <div className="section-title">⊕ Constitution</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <div style={{ fontSize:12, textTransform:"uppercase", letterSpacing:".07em", color:"#7a5c3a", fontFamily:"'Crimson Text',serif" }}>Prakriti</div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:"#5c3317", marginTop:4 }}>{s(selected.prakriti) || "—"}</div>
            </div>
            <div>
              <div style={{ fontSize:12, textTransform:"uppercase", letterSpacing:".07em", color:"#7a5c3a", fontFamily:"'Crimson Text',serif" }}>Vikriti</div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:"#c0392b", marginTop:4 }}>{s(selected.vikriti) || "—"}</div>
            </div>
          </div>
          {s(selected.diagnosis) && (
            <>
              <hr className="divider" />
              <div style={{ fontSize:12, textTransform:"uppercase", letterSpacing:".07em", color:"#7a5c3a", fontFamily:"'Crimson Text',serif", marginBottom:5 }}>Diagnosis</div>
              <div className="body-font" style={{ fontStyle:"italic" }}>{s(selected.diagnosis)}</div>
            </>
          )}
        </div>
      </div>

      {/* Symptoms + Therapies */}
      <div className="two-col-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, marginBottom:18 }}>
        <div className="card">
          <div className="section-title">✦ Symptoms</div>
          {symptoms.length > 0
            ? symptoms.map((sym, i) => <span key={i} className="pill">{sym}</span>)
            : <span style={{ color:"#7a5c3a", fontStyle:"italic" }}>None recorded</span>}
          {investigations.length > 0 && (
            <>
              <hr className="divider" />
              <div className="section-title" style={{ fontSize:15 }}>Investigations</div>
              {investigations.map((inv, i) => (
                <div key={i} className="body-font" style={{ padding:"4px 0", borderBottom:"1px solid #ede0c8" }}>· {inv}</div>
              ))}
            </>
          )}
        </div>

        <div className="card">
          <div className="section-title">⚕ Therapies</div>
          {therapies.length > 0
            ? therapies.map((t, i) => <span key={i} className="pill pill-green">{t}</span>)
            : <span style={{ color:"#7a5c3a", fontStyle:"italic" }}>None assigned</span>}
          {s(selected.treatmentPlan) && (
            <>
              <hr className="divider" />
              <div className="section-title" style={{ fontSize:15 }}>Treatment Plan</div>
              <div className="body-font" style={{ fontStyle:"italic", color:"#5c3317" }}>{s(selected.treatmentPlan)}</div>
            </>
          )}
        </div>
      </div>

      {/* Prescriptions */}
      {prescriptions.length > 0 && (
        <div className="card" style={{ marginBottom:18 }}>
          <div className="section-title">☘ Prescriptions ({prescriptions.length})</div>
          <div style={{ overflowX:"auto", WebkitOverflowScrolling:"touch" }}>
            <table className="table" style={{ minWidth:500 }}>
              <thead>
                <tr><th>Herb / Formulation</th><th>Dose</th><th>Frequency</th><th>Duration</th><th>Anupana / Instructions</th></tr>
              </thead>
              <tbody>
                {prescriptions.map((rx, i) => (
                  <tr key={i}>
                    <td><strong>{s(rx.herb)}</strong></td>
                    <td>{s(rx.dose) || "—"}</td>
                    <td>{s(rx.frequency) || "—"}</td>
                    <td>{s(rx.duration) || "—"}</td>
                    <td>{s(rx.instructions) || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {s(selected.notes) && (
        <div className="card">
          <div className="section-title">📝 Clinical Notes</div>
          <div className="body-font" style={{ fontStyle:"italic" }}>{s(selected.notes)}</div>
        </div>
      )}
    </div>
  );
}

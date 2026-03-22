import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { exportPatientPDF } from "../../utils/pdfExport";

export default function PatientList() {
  const {
    patients, handleNew, handleViewPatient, handleEdit,
    setShowMedRef, setShowTherapyRef, setShowPharmacy, setShowAI,
  } = useApp();

  const [search, setSearch] = useState("");

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.id.includes(search) ||
    p.phone.includes(search)
  );

  return (
    <div>
      {/* Header */}
      <div className="topbar-row" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22, gap: 10 }}>
        <div className="serif" style={{ fontSize: 25, fontWeight: 700, color: "#3b1f0a" }}>Patient Registry</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button className="btn-pharmacy" onClick={() => setShowPharmacy(true)}>🌿 Pharmacy</button>
          <button className="btn-ai" onClick={() => setShowAI(true)}>🏺 AI Doctor</button>
          <button className="btn-therapy" onClick={() => setShowTherapyRef(true)}>⚕ Therapy Library</button>
          <button className="btn-herb" onClick={() => setShowMedRef(true)}>☘ Medicine Library</button>
          <button className="btn-primary" onClick={handleNew}>+ Register New Patient</button>
        </div>
      </div>

      {/* Search */}
      <div className="card" style={{ marginBottom: 18, padding: "13px 18px" }}>
        <input
          className="input"
          placeholder="Search by name, ID or phone number…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
          <table className="table patient-list-table" style={{ minWidth: 700 }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age / Gender</th>
                <th>Prakriti</th>
                <th>Diagnosis</th>
                <th>Therapies</th>
                <th>Registered</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ textAlign: "center", padding: 32, color: "#7a5c3a" }}>
                    No patients found
                  </td>
                </tr>
              )}
              {filtered.map(p => (
                <tr key={p.id}>
                  <td><span className="badge badge-brown">{p.id}</span></td>
                  <td><strong style={{ fontFamily: "'Playfair Display',serif" }}>{p.name}</strong></td>
                  <td>{p.age}{p.age && p.gender ? " / " : ""}{p.gender}</td>
                  <td>{p.prakriti && <span className="pill">{p.prakriti}</span>}</td>
                  <td style={{ maxWidth: 170, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {p.diagnosis || "—"}
                  </td>
                  <td>
                    {(Array.isArray(p.therapies) && p.therapies.length > 0)
                      ? <span className="badge badge-green">{(p.therapies || []).length} active</span>
                      : "—"}
                  </td>
                  <td style={{ fontSize: 14, color: "#7a5c3a" }}>{p.registrationDate}</td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn-secondary" onClick={() => handleViewPatient(p)} style={{ padding: "5px 11px", fontSize: 14 }}>View</button>
                      <button className="btn-secondary" onClick={() => handleEdit(p)} style={{ padding: "5px 11px", fontSize: 14 }}>Edit</button>
                      <button onClick={() => exportPatientPDF(p)} style={{ padding: "5px 11px", background: "#c0392b", color: "white", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 13, fontFamily: "'Crimson Text',serif" }}>PDF</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

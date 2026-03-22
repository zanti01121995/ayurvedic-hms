import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { DOSHAS, PRAKRITI, THERAPIES, FREQUENCIES } from "../../data/constants";
import { exportPatientPDF } from "../../utils/pdfExport";
import CaseSheet from "../casesheet/CaseSheet";

// Safe helpers — Firestore can return null for any field
const s  = (v) => (v === null || v === undefined) ? "" : String(v);  // string
const a  = (v) => Array.isArray(v) ? v : [];                          // array

export default function PatientForm() {
  const {
    form, setForm, selected, setView,
    tab, setTab, handleSave,
    setShowMedRef, setShowTherapyRef,
    totalLibMeds, medDB, showToast,
  } = useApp();

  const [symptomInput,       setSymptomInput]       = useState("");
  const [investigationInput, setInvestigationInput] = useState("");
  const [rxForm, setRxForm] = useState({ herb:"", dose:"", frequency:"", duration:"", instructions:"" });

  // ── Array helpers (all safe against null/undefined) ────────────────────────
  const addSymptom = () => {
    if (!symptomInput.trim()) return;
    setForm(f => ({ ...f, symptoms: [...a(f.symptoms), symptomInput.trim()] }));
    setSymptomInput("");
  };
  const removeSymptom = (i) =>
    setForm(f => ({ ...f, symptoms: a(f.symptoms).filter((_, j) => j !== i) }));

  const addInvestigation = () => {
    if (!investigationInput.trim()) return;
    setForm(f => ({ ...f, investigations: [...a(f.investigations), investigationInput.trim()] }));
    setInvestigationInput("");
  };
  const removeInvestigation = (i) =>
    setForm(f => ({ ...f, investigations: a(f.investigations).filter((_, j) => j !== i) }));

  const addRx = () => {
    if (!rxForm.herb) return;
    setForm(f => ({ ...f, prescriptions: [...a(f.prescriptions), { ...rxForm }] }));
    setRxForm({ herb:"", dose:"", frequency:"", duration:"", instructions:"" });
    showToast("Medicine added to prescription");
  };
  const removeRx = (i) =>
    setForm(f => ({ ...f, prescriptions: a(f.prescriptions).filter((_, j) => j !== i) }));

  const toggleTherapy = (t) =>
    setForm(f => {
      const cur = a(f.therapies);
      return { ...f, therapies: cur.includes(t) ? cur.filter(x => x !== t) : [...cur, t] };
    });

  // ── Field updater shorthand ───────────────────────────────────────────────
  const upd = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const tabs = [
    { id:"personal",     label:"Personal Info" },
    { id:"clinical",     label:"Clinical Details" },
    { id:"casesheet",    label:"📋 Case Sheet" },
    { id:"therapies",    label:"Therapies" },
    { id:"prescription", label:"Prescriptions" },
  ];

  const symptoms      = a(form.symptoms);
  const investigations = a(form.investigations);
  const therapies     = a(form.therapies);
  const prescriptions = a(form.prescriptions);

  return (
    <div>
      {/* Header */}
      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:22, flexWrap:"wrap" }}>
        <button className="btn-secondary" onClick={() => setView("list")}>← Back</button>
        <div className="serif" style={{ fontSize:23, fontWeight:700, color:"#3b1f0a" }}>
          {selected ? "Edit Patient Record" : "Register New Patient"}
        </div>
        <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:10 }}>
          <button onClick={() => exportPatientPDF(form)}
            style={{ padding:"8px 16px", background:"#c0392b", color:"white", border:"none", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:14 }}>
            📄 Export PDF
          </button>
          <span className="badge badge-brown">{s(form.id) || "NEW"}</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", borderBottom:"2px solid #e2c9a0", marginBottom:22, overflowX:"auto", WebkitOverflowScrolling:"touch" }}>
        {tabs.map(t => (
          <button key={t.id} className={`tab ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ── PERSONAL INFO ─────────────────────────────────────────────────── */}
      {tab === "personal" && (
        <div className="card">
          <div className="three-col-form" style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
            <div className="field" style={{ gridColumn:"span 2" }}>
              <label className="label">Full Name *</label>
              <input className="input" value={s(form.name)} onChange={upd("name")} placeholder="Patient's full name" />
            </div>
            <div className="field">
              <label className="label">Date of Birth</label>
              <input className="input" type="date" value={s(form.dob)} onChange={upd("dob")} />
            </div>
            <div className="field">
              <label className="label">Age</label>
              <input className="input" type="number" value={s(form.age)} onChange={upd("age")} placeholder="Years" />
            </div>
            <div className="field">
              <label className="label">Gender</label>
              <select className="select" value={s(form.gender)} onChange={upd("gender")}>
                <option value="">Select</option>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
            <div className="field">
              <label className="label">Blood Group</label>
              <select className="select" value={s(form.bloodGroup)} onChange={upd("bloodGroup")}>
                <option value="">Select</option>
                {["A+","A-","B+","B-","O+","O-","AB+","AB-"].map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div className="field">
              <label className="label">Phone *</label>
              <input className="input" value={s(form.phone)} onChange={upd("phone")} placeholder="10-digit number" />
            </div>
            <div className="field">
              <label className="label">Email</label>
              <input className="input" type="email" value={s(form.email)} onChange={upd("email")} placeholder="email@example.com" />
            </div>
            <div className="field">
              <label className="label">Marital Status</label>
              <select className="select" value={s(form.maritalStatus)} onChange={upd("maritalStatus")}>
                <option value="">Select</option>
                <option>Single</option><option>Married</option><option>Divorced</option><option>Widowed</option>
              </select>
            </div>
            <div className="field">
              <label className="label">Occupation</label>
              <input className="input" value={s(form.occupation)} onChange={upd("occupation")} placeholder="Profession" />
            </div>
            <div className="field" style={{ gridColumn:"span 3" }}>
              <label className="label">Address</label>
              <textarea className="textarea" rows={2} value={s(form.address)} onChange={upd("address")} placeholder="Full address" />
            </div>
            <div className="field">
              <label className="label">Emergency Contact</label>
              <input className="input" value={s(form.emergencyContact)} onChange={upd("emergencyContact")} placeholder="Name & phone" />
            </div>
            <div className="field">
              <label className="label">Registration Date</label>
              <input className="input" type="date" value={s(form.registrationDate)} onChange={upd("registrationDate")} />
            </div>
          </div>
        </div>
      )}

      {/* ── CLINICAL DETAILS ──────────────────────────────────────────────── */}
      {tab === "clinical" && (
        <div className="card">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18 }}>
            <div className="field">
              <label className="label">Prakriti</label>
              <select className="select" value={s(form.prakriti)} onChange={upd("prakriti")}>
                <option value="">Select</option>
                {PRAKRITI.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="field">
              <label className="label">Vikriti (Imbalance)</label>
              <select className="select" value={s(form.vikriti)} onChange={upd("vikriti")}>
                <option value="">Select</option>
                {DOSHAS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>

          <div className="field">
            <label className="label">Presenting Symptoms</label>
            <div style={{ display:"flex", gap:10, marginBottom:10 }}>
              <input className="input" value={symptomInput}
                onChange={e => setSymptomInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && addSymptom()}
                placeholder="Type symptom and press Enter" />
              <button className="btn-secondary" onClick={addSymptom} style={{ flexShrink:0 }}>Add</button>
            </div>
            <div>
              {symptoms.map((sym, i) => (
                <span key={i} className="pill" style={{ cursor:"pointer" }} onClick={() => removeSymptom(i)}>
                  {sym} ×
                </span>
              ))}
            </div>
          </div>

          <div className="field">
            <label className="label">Diagnosis</label>
            <textarea className="textarea" value={s(form.diagnosis)} onChange={upd("diagnosis")}
              placeholder="e.g., Ardhavabhedaka (Migraine)…" />
          </div>

          <div className="field">
            <label className="label">Investigations</label>
            <div style={{ display:"flex", gap:10, marginBottom:10 }}>
              <input className="input" value={investigationInput}
                onChange={e => setInvestigationInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && addInvestigation()}
                placeholder="e.g., CBC, Pulse diagnosis…" />
              <button className="btn-secondary" onClick={addInvestigation} style={{ flexShrink:0 }}>Add</button>
            </div>
            <div>
              {investigations.map((inv, i) => (
                <div key={i} className="body-font" style={{ padding:"7px 12px", background:"#fdf3e3", borderRadius:4, marginBottom:6, display:"flex", justifyContent:"space-between" }}>
                  <span>· {inv}</span>
                  <span style={{ cursor:"pointer", color:"#c0392b" }} onClick={() => removeInvestigation(i)}>×</span>
                </div>
              ))}
            </div>
          </div>

          <div className="field">
            <label className="label">Treatment Plan</label>
            <textarea className="textarea" rows={4} value={s(form.treatmentPlan)} onChange={upd("treatmentPlan")}
              placeholder="Detailed approach, Pathya-Apathya…" />
          </div>
          <div className="field">
            <label className="label">Clinical Notes</label>
            <textarea className="textarea" rows={3} value={s(form.notes)} onChange={upd("notes")}
              placeholder="Additional observations…" />
          </div>
        </div>
      )}

      {/* ── CASE SHEET ────────────────────────────────────────────────────── */}
      {tab === "casesheet" && <CaseSheet />}

      {/* ── THERAPIES ─────────────────────────────────────────────────────── */}
      {tab === "therapies" && (
        <div className="card">
          <div style={{ background:"linear-gradient(90deg,#4a1060,#7b1fa2)", borderRadius:8, padding:"13px 18px", marginBottom:20, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#fdf3e3" }}>⚕ Browse Therapy by Disease</div>
              <div style={{ fontFamily:"'Crimson Text',serif", fontSize:14, color:"rgba(255,255,255,.82)", marginTop:2 }}>
                See procedure, duration, materials &amp; contraindications
              </div>
            </div>
            <button onClick={() => {}} style={{ padding:"8px 16px", background:"rgba(255,255,255,.15)", color:"#fdf3e3", border:"1.5px solid rgba(255,255,255,.5)", borderRadius:6, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:15, flexShrink:0 }}>
              Open Library →
            </button>
          </div>
          <div className="section-title">Select Applicable Therapies</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:20 }}>
            {THERAPIES.map(t => (
              <button key={t} className={`therapy-btn ${therapies.includes(t) ? "selected" : ""}`} onClick={() => toggleTherapy(t)}>
                {t}
              </button>
            ))}
          </div>
          {therapies.length > 0 && (
            <>
              <hr className="divider" />
              <div className="section-title" style={{ fontSize:15 }}>Selected Therapies</div>
              <div>{therapies.map((t, i) => <span key={i} className="pill pill-green">{t}</span>)}</div>
            </>
          )}
        </div>
      )}

      {/* ── PRESCRIPTIONS ─────────────────────────────────────────────────── */}
      {tab === "prescription" && (
        <div className="card">
          <div style={{ background:"linear-gradient(90deg,#1b5e20,#2e7d32)", borderRadius:8, padding:"13px 18px", marginBottom:20, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#fdf3e3" }}>☘ Browse Medicine by Disease</div>
              <div style={{ fontFamily:"'Crimson Text',serif", fontSize:14, color:"rgba(255,255,255,.82)", marginTop:2 }}>
                {totalLibMeds} medicines across {Object.keys(medDB).length} conditions
              </div>
            </div>
            <button onClick={() => setShowMedRef(true)} style={{ padding:"8px 16px", background:"rgba(255,255,255,.15)", color:"#fdf3e3", border:"1.5px solid rgba(255,255,255,.5)", borderRadius:6, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:15, flexShrink:0 }}>
              Open Library →
            </button>
          </div>

          <div className="section-title">✏ Add Medicine Manually</div>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 2fr 1fr", gap:13, marginBottom:12 }}>
            <div className="field" style={{ marginBottom:0 }}>
              <label className="label">Herb / Formulation</label>
              <input className="input" value={rxForm.herb} onChange={e => setRxForm(r => ({ ...r, herb:e.target.value }))} placeholder="Type medicine name" />
            </div>
            <div className="field" style={{ marginBottom:0 }}>
              <label className="label">Dose</label>
              <input className="input" value={rxForm.dose} onChange={e => setRxForm(r => ({ ...r, dose:e.target.value }))} placeholder="e.g. 500mg" />
            </div>
            <div className="field" style={{ marginBottom:0 }}>
              <label className="label">Frequency</label>
              <select className="select" value={rxForm.frequency} onChange={e => setRxForm(r => ({ ...r, frequency:e.target.value }))}>
                <option value="">Select</option>
                {FREQUENCIES.map(f => <option key={f}>{f}</option>)}
              </select>
            </div>
            <div className="field" style={{ marginBottom:0 }}>
              <label className="label">Duration</label>
              <input className="input" value={rxForm.duration} onChange={e => setRxForm(r => ({ ...r, duration:e.target.value }))} placeholder="e.g. 30 days" />
            </div>
          </div>
          <div className="field">
            <label className="label">Anupana / Instructions</label>
            <input className="input" value={rxForm.instructions} onChange={e => setRxForm(r => ({ ...r, instructions:e.target.value }))} placeholder="e.g. Take with warm milk or honey" />
          </div>
          <button className="btn-primary" onClick={addRx} style={{ marginBottom:22 }}>+ Add Manually</button>

          {prescriptions.length > 0 && (
            <>
              <hr className="divider" />
              <div className="section-title" style={{ fontSize:15 }}>Current Prescriptions ({prescriptions.length})</div>
              <div style={{ overflowX:"auto", WebkitOverflowScrolling:"touch" }}>
                <table className="table" style={{ minWidth:500 }}>
                  <thead>
                    <tr><th>Herb / Formulation</th><th>Dose</th><th>Frequency</th><th>Duration</th><th>Instructions</th><th></th></tr>
                  </thead>
                  <tbody>
                    {prescriptions.map((rx, i) => (
                      <tr key={i}>
                        <td><strong>{s(rx.herb)}</strong></td>
                        <td>{s(rx.dose) || "—"}</td>
                        <td>{s(rx.frequency) || "—"}</td>
                        <td>{s(rx.duration) || "—"}</td>
                        <td>{s(rx.instructions) || "—"}</td>
                        <td><button className="btn-danger" onClick={() => removeRx(i)}>Remove</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}

      {/* Save / Cancel */}
      <div style={{ display:"flex", gap:14, marginTop:22 }}>
        <button className="btn-primary" onClick={handleSave} style={{ padding:"12px 30px", fontSize:17 }}>
          {selected ? "Update Record" : "Register Patient"}
        </button>
        <button className="btn-secondary" onClick={() => setView("list")}>Cancel</button>
      </div>
    </div>
  );
}

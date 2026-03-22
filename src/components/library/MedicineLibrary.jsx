import { useState } from "react";

// EditMedRow helper
// ─── EDIT MED ROW ─────────────────────────────────────────────────────────────
function EditMedRow({ med, onSave, onCancel }) {
  const [val, setVal] = useState({ ...med });
  const iS = { padding:"7px 10px",border:"1.5px solid #c9a97a",borderRadius:4,fontFamily:"'Crimson Text',serif",fontSize:15,background:"#fffdf7",width:"100%",outline:"none" };
  return (
    <div>
      <div style={{ fontFamily:"'Playfair Display',serif",fontSize:14,fontWeight:600,color:"#5c3317",marginBottom:10 }}>✏ Editing Medicine</div>
      <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:8,marginBottom:8 }}>
        <input style={iS} value={val.name}      onChange={e=>setVal(v=>({...v,name:e.target.value}))}      placeholder="Medicine name *" />
        <input style={iS} value={val.form}      onChange={e=>setVal(v=>({...v,form:e.target.value}))}      placeholder="Form" />
        <input style={iS} value={val.dose}      onChange={e=>setVal(v=>({...v,dose:e.target.value}))}      placeholder="Dose" />
        <input style={iS} value={val.frequency} onChange={e=>setVal(v=>({...v,frequency:e.target.value}))} placeholder="Frequency" />
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 2fr",gap:8,marginBottom:10 }}>
        <input style={iS} value={val.anupana} onChange={e=>setVal(v=>({...v,anupana:e.target.value}))} placeholder="Anupana" />
        <input style={iS} value={val.notes}   onChange={e=>setVal(v=>({...v,notes:e.target.value}))}   placeholder="Notes / Indications" />
      </div>
      <div style={{ display:"flex",gap:8 }}>
        <button onClick={()=>onSave(val)} style={{ padding:"7px 18px",background:"#5c3317",color:"#fdf3e3",border:"none",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:14 }}>Save Changes</button>
        <button onClick={onCancel}        style={{ padding:"7px 14px",background:"transparent",color:"#5c3317",border:"1.5px solid #5c3317",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:14 }}>Cancel</button>
      </div>
    </div>
  );
}

// ─── MED CARD ─────────────────────────────────────────────────────────────────
function MedCard({ med, realIdx, editingIdx, setEditingIdx, onSave, onDelete, onAdd, setAddingMed }) {
  const isEditing = editingIdx === realIdx;
  return (
    <div style={{ background:isEditing?"#f5ead8":"#fff",border:`1.5px solid ${isEditing?"#c9a97a":"#e8d8b8"}`,borderRadius:8,padding:"13px 17px",marginBottom:9,transition:"all 0.18s" }}>
      {isEditing
        ? <EditMedRow med={med} onSave={u=>onSave(realIdx,u)} onCancel={()=>setEditingIdx(null)} />
        : (
          <div style={{ display:"flex",alignItems:"flex-start",gap:13 }}>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex",alignItems:"center",gap:9,marginBottom:4,flexWrap:"wrap" }}>
                <span style={{ fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:"#3b1f0a" }}>{med.name}</span>
                {med.form && <span style={{ background:"#f0e6d3",color:"#5c3317",borderRadius:12,padding:"1px 9px",fontSize:12,fontFamily:"'Crimson Text',serif" }}>{med.form}</span>}
              </div>
              <div style={{ display:"flex",gap:18,fontFamily:"'Crimson Text',serif",fontSize:14,color:"#5c3317",flexWrap:"wrap",marginBottom:med.notes?4:0 }}>
                {med.dose      && <span>💊 <strong>Dose:</strong> {med.dose}</span>}
                {med.frequency && <span>🕐 <strong>Freq:</strong> {med.frequency}</span>}
                {med.anupana   && <span>🌿 <strong>Anupana:</strong> {med.anupana}</span>}
              </div>
              {med.notes && <div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#7a5c3a",fontStyle:"italic" }}>📝 {med.notes}</div>}
            </div>
            <div style={{ display:"flex",gap:6,flexShrink:0,flexWrap:"wrap",justifyContent:"flex-end" }}>
              <button onClick={()=>onAdd({herb:med.name,dose:med.dose,frequency:med.frequency,duration:"",instructions:med.anupana})}
                style={{ padding:"5px 13px",background:"#1b5e20",color:"white",border:"none",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:12 }}>+ Add to Rx</button>
              <button onClick={()=>{setEditingIdx(realIdx);setAddingMed(false);}}
                style={{ padding:"5px 11px",background:"transparent",color:"#5c3317",border:"1.5px solid #5c3317",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:12 }}>Edit</button>
              <button onClick={()=>onDelete(realIdx)}
                style={{ padding:"5px 9px",background:"transparent",color:"#c0392b",border:"1.5px solid #c0392b",borderRadius:4,cursor:"pointer",fontSize:12 }}>✕</button>
            </div>
          </div>
        )
      }
    </div>
  );
}

// ─── MEDICINE REFERENCE MODAL ─────────────────────────────────────────────────
function MedicineReferenceModal({ db: initialDb, onClose, onAddToPatient }) {
  const [db, setDb] = useState(initialDb);

  // navigation state: { disease, subCondition|null }
  const [sel, setSel] = useState({ disease: Object.keys(initialDb)[0], sub: null });

  const [editingIdx,    setEditingIdx]    = useState(null);
  const [addingMed,     setAddingMed]     = useState(false);
  const [newMed,        setNewMed]        = useState({ name:"",form:"",dose:"",frequency:"",anupana:"",notes:"" });
  const [addingDisease, setAddingDisease] = useState(false);
  const [newDisease,    setNewDisease]    = useState("");
  const [addingSub,     setAddingSub]     = useState(false);
  const [newSub,        setNewSub]        = useState("");
  const [searchMed,     setSearchMed]     = useState("");
  const [confirmDel,    setConfirmDel]    = useState(null);   // { type:"disease"|"sub", key, parent? }
  const [expandedDiseases, setExpandedDiseases] = useState(
    Object.keys(initialDb).reduce((acc, k) => ({ ...acc, [k]: true }), {})
  );

  // ── helpers to read current scope ──────────────────────────────────────────
  const currentNode = () => {
    if (!db[sel.disease]) return { medicines: [] };
    if (sel.sub) return db[sel.disease].subConditions?.[sel.sub] || { medicines: [] };
    return db[sel.disease];
  };

  const getMeds     = () => currentNode().medicines || [];
  const filtered    = getMeds().filter(m =>
    m.name.toLowerCase().includes(searchMed.toLowerCase()) ||
    m.form.toLowerCase().includes(searchMed.toLowerCase()) ||
    (m.notes||"").toLowerCase().includes(searchMed.toLowerCase())
  );

  // count all meds including sub-conditions for a disease
  const totalForDisease = (d) => {
    const node = db[d];
    if (!node) return 0;
    const own = (node.medicines||[]).length;
    const sub = Object.values(node.subConditions||{}).reduce((a,s)=>a+(s.medicines||[]).length,0);
    return own + sub;
  };
  const totalMeds = Object.keys(db).reduce((a,d)=>a+totalForDisease(d),0);

  // ── CRUD helpers ───────────────────────────────────────────────────────────
  const setMeds = (updater) => {
    setDb(prevDb => {
      const newDb = JSON.parse(JSON.stringify(prevDb));
      const node = sel.sub
        ? newDb[sel.disease].subConditions[sel.sub]
        : newDb[sel.disease];
      node.medicines = updater(node.medicines || []);
      return newDb;
    });
  };

  const saveMed   = (idx, updated) => { setMeds(ms => ms.map((m,i)=>i===idx?updated:m)); setEditingIdx(null); };
  const deleteMed = (idx)          => { setMeds(ms => ms.filter((_,i)=>i!==idx)); };
  const addNewMed = () => {
    if (!newMed.name.trim()) return;
    setMeds(ms => [...ms, { ...newMed }]);
    setNewMed({ name:"",form:"",dose:"",frequency:"",anupana:"",notes:"" });
    setAddingMed(false);
  };

  const addDisease = () => {
    if (!newDisease.trim()) return;
    setDb(d => ({ ...d, [newDisease.trim()]: { medicines:[], subConditions:{} } }));
    setSel({ disease: newDisease.trim(), sub: null });
    setExpandedDiseases(e => ({ ...e, [newDisease.trim()]: true }));
    setNewDisease(""); setAddingDisease(false);
  };

  const deleteDisease = (key) => {
    const keys = Object.keys(db);
    if (keys.length <= 1) return;
    const newDb = { ...db };
    delete newDb[key];
    const idx = keys.indexOf(key);
    const next = keys[idx+1] || keys[idx-1];
    setDb(newDb);
    setSel({ disease: next, sub: null });
    setConfirmDel(null); setEditingIdx(null); setAddingMed(false);
  };

  const addSubCondition = () => {
    if (!newSub.trim()) return;
    setDb(prevDb => {
      const newDb = JSON.parse(JSON.stringify(prevDb));
      if (!newDb[sel.disease].subConditions) newDb[sel.disease].subConditions = {};
      newDb[sel.disease].subConditions[newSub.trim()] = { medicines: [] };
      return newDb;
    });
    setSel(s => ({ ...s, sub: newSub.trim() }));
    setNewSub(""); setAddingSub(false);
  };

  const deleteSubCondition = (diseaseKey, subKey) => {
    setDb(prevDb => {
      const newDb = JSON.parse(JSON.stringify(prevDb));
      delete newDb[diseaseKey].subConditions[subKey];
      return newDb;
    });
    setSel(s => s.sub === subKey ? { ...s, sub: null } : s);
    setConfirmDel(null); setEditingIdx(null); setAddingMed(false);
  };

  const toggleExpand = (d, e) => { e.stopPropagation(); setExpandedDiseases(ex => ({ ...ex, [d]: !ex[d] })); };

  const navigate = (disease, sub=null) => {
    setSel({ disease, sub });
    setSearchMed(""); setEditingIdx(null); setAddingMed(false); setConfirmDel(null);
  };

  const iS = { padding:"7px 10px",border:"1.5px solid #c9a97a",borderRadius:4,fontFamily:"'Crimson Text',serif",fontSize:14,background:"#fffdf7",width:"100%",outline:"none" };

  // ── breadcrumb label ───────────────────────────────────────────────────────
  const panelTitle = sel.sub ? `${sel.disease} › ${sel.sub}` : sel.disease;

  return (
    <div style={{ position:"fixed",inset:0,background:"rgba(20,8,2,0.72)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16 }}>
      <div style={{ background:"#fffdf7",borderRadius:12,width:"100%",maxWidth:1080,maxHeight:"92vh",display:"flex",flexDirection:"column",boxShadow:"0 24px 70px rgba(20,8,2,0.5)",border:"1.5px solid #c9a97a" }}>

        {/* ── Header ── */}
        <div style={{ padding:"17px 24px",borderBottom:"1px solid #e2c9a0",display:"flex",justifyContent:"space-between",alignItems:"center",background:"linear-gradient(90deg,#2d1a0e,#5c3317)",borderRadius:"10px 10px 0 0",flexShrink:0 }}>
          <div>
            <div style={{ fontFamily:"'Playfair Display',serif",fontSize:19,fontWeight:700,color:"#fdf3e3" }}>☘ Medicine Reference Library</div>
            <div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#c9a97a",marginTop:2 }}>
              {Object.keys(db).length} conditions · {totalMeds} medicines — browse, edit & add to prescriptions
            </div>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.3)",color:"#fdf3e3",fontSize:21,width:34,height:34,borderRadius:"50%",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>×</button>
        </div>

        <div style={{ display:"flex",flex:1,overflow:"hidden" }}>

          {/* ── Sidebar ── */}
          <div style={{ width:248,borderRight:"1px solid #e2c9a0",overflow:"auto",background:"#fdf8f0",flexShrink:0 }}>

            {/* Add condition */}
            <div style={{ padding:"11px 13px",borderBottom:"1px solid #e2c9a0",position:"sticky",top:0,background:"#fdf8f0",zIndex:1 }}>
              <div style={{ fontFamily:"'Crimson Text',serif",fontSize:11,textTransform:"uppercase",letterSpacing:".1em",color:"#7a5c3a",marginBottom:7,fontWeight:700 }}>Conditions</div>
              {!addingDisease
                ? <button onClick={()=>setAddingDisease(true)} style={{ width:"100%",padding:"6px 10px",border:"1.5px dashed #c9a97a",background:"transparent",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:13,color:"#5c3317" }}>+ Add Condition</button>
                : <div style={{ display:"flex",gap:5 }}>
                    <input style={{ ...iS,fontSize:13 }} value={newDisease} onChange={e=>setNewDisease(e.target.value)} placeholder="Condition name" onKeyDown={e=>e.key==="Enter"&&addDisease()} autoFocus />
                    <button onClick={addDisease} style={{ padding:"5px 9px",background:"#5c3317",color:"#fdf3e3",border:"none",borderRadius:4,cursor:"pointer",fontSize:13 }}>✓</button>
                    <button onClick={()=>setAddingDisease(false)} style={{ padding:"5px 7px",background:"transparent",border:"1px solid #c9a97a",borderRadius:4,cursor:"pointer",fontSize:13,color:"#7a5c3a" }}>✕</button>
                  </div>
              }
            </div>

            {/* Disease + sub-condition tree */}
            {Object.keys(db).map(d => {
              const subs = Object.keys(db[d]?.subConditions || {});
              const isActive   = sel.disease === d && !sel.sub;
              const hasActive  = sel.disease === d;
              const isExpanded = expandedDiseases[d];

              return (
                <div key={d} style={{ borderBottom:"1px solid #eee" }}>

                  {/* ── Confirm delete disease ── */}
                  {confirmDel?.type==="disease" && confirmDel.key===d ? (
                    <div style={{ padding:"10px 12px",background:"#fff3f3",borderLeft:"3px solid #c0392b" }}>
                      <div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#7a0000",marginBottom:7,lineHeight:1.4 }}>
                        Delete <strong>{d}</strong>?<br />
                        <span style={{ fontSize:12,opacity:.8 }}>Removes all {totalForDisease(d)} medicine(s) including sub-conditions.</span>
                      </div>
                      <div style={{ display:"flex",gap:6 }}>
                        <button onClick={()=>deleteDisease(d)} style={{ flex:1,padding:"5px 0",background:"#c0392b",color:"white",border:"none",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:13,fontWeight:700 }}>Yes, Delete</button>
                        <button onClick={()=>setConfirmDel(null)} style={{ flex:1,padding:"5px 0",background:"transparent",color:"#5c3317",border:"1px solid #c9a97a",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:13 }}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Disease row */}
                      <div style={{ display:"flex",alignItems:"center",padding:"9px 10px 9px 13px",cursor:"pointer",background:isActive?"#f5ead8":hasActive?"#fdf3e3":"transparent",borderLeft:isActive?"3px solid #5c3317":hasActive?"3px solid #c9a97a":"3px solid transparent",transition:"all .15s",gap:5 }}
                        onClick={()=>navigate(d)}>
                        {/* expand toggle */}
                        {subs.length>0 && (
                          <button onClick={e=>toggleExpand(d,e)} style={{ background:"transparent",border:"none",cursor:"pointer",fontSize:11,color:"#7a5c3a",padding:0,lineHeight:1,flexShrink:0,width:16 }}>
                            {isExpanded?"▾":"▸"}
                          </button>
                        )}
                        {subs.length===0 && <span style={{ width:16,flexShrink:0 }} />}
                        <div style={{ flex:1,minWidth:0 }}>
                          <div style={{ fontFamily:"'Crimson Text',serif",fontSize:14,color:isActive?"#3b1f0a":"#5c3317",fontWeight:isActive?700:400,lineHeight:1.3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{d}</div>
                          <div style={{ fontSize:11,color:"#7a5c3a",marginTop:1 }}>{totalForDisease(d)} meds{subs.length>0?` · ${subs.length} sub`:""}</div>
                        </div>
                        <button onClick={e=>{e.stopPropagation();setConfirmDel({type:"disease",key:d});navigate(d);}}
                          title="Delete condition" style={{ flexShrink:0,width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",background:"transparent",border:"1px solid transparent",borderRadius:3,cursor:"pointer",color:"#c0392b",fontSize:13,opacity:hasActive?1:0.3,transition:"opacity .15s" }}
                          onMouseEnter={e=>e.currentTarget.style.opacity="1"}
                          onMouseLeave={e=>e.currentTarget.style.opacity=hasActive?"1":"0.3"}>🗑</button>
                      </div>

                      {/* Sub-conditions */}
                      {isExpanded && (
                        <div style={{ background:"rgba(0,0,0,0.02)" }}>
                          {subs.map(sub => {
                            const subActive = sel.disease===d && sel.sub===sub;
                            return (
                              <div key={sub}>
                                {confirmDel?.type==="sub" && confirmDel.key===sub && confirmDel.parent===d ? (
                                  <div style={{ padding:"8px 12px 8px 28px",background:"#fff3f3",borderLeft:"3px solid #c0392b" }}>
                                    <div style={{ fontFamily:"'Crimson Text',serif",fontSize:12,color:"#7a0000",marginBottom:6,lineHeight:1.4 }}>
                                      Delete <strong>{sub}</strong>?<br/>
                                      <span style={{ fontSize:11,opacity:.8 }}>Removes {(db[d].subConditions[sub].medicines||[]).length} medicine(s).</span>
                                    </div>
                                    <div style={{ display:"flex",gap:5 }}>
                                      <button onClick={()=>deleteSubCondition(d,sub)} style={{ flex:1,padding:"4px 0",background:"#c0392b",color:"white",border:"none",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:12,fontWeight:700 }}>Delete</button>
                                      <button onClick={()=>setConfirmDel(null)} style={{ flex:1,padding:"4px 0",background:"transparent",color:"#5c3317",border:"1px solid #c9a97a",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:12 }}>Cancel</button>
                                    </div>
                                  </div>
                                ) : (
                                  <div style={{ display:"flex",alignItems:"center",padding:"8px 10px 8px 30px",cursor:"pointer",background:subActive?"#eaf5ea":"transparent",borderLeft:subActive?"3px solid #2e7d32":"3px solid transparent",transition:"all .15s",gap:5 }}
                                    onClick={()=>navigate(d,sub)}>
                                    <div style={{ flex:1,minWidth:0 }}>
                                      <div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:subActive?"#1b5e20":"#3a7a3a",fontWeight:subActive?700:400,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>↳ {sub}</div>
                                      <div style={{ fontSize:11,color:"#7a5c3a",marginTop:1 }}>{(db[d].subConditions[sub].medicines||[]).length} meds</div>
                                    </div>
                                    <button onClick={e=>{e.stopPropagation();setConfirmDel({type:"sub",key:sub,parent:d});navigate(d,sub);}}
                                      title="Delete sub-condition" style={{ flexShrink:0,width:18,height:18,display:"flex",alignItems:"center",justifyContent:"center",background:"transparent",border:"none",cursor:"pointer",color:"#c0392b",fontSize:12,opacity:subActive?1:0.25,transition:"opacity .15s" }}
                                      onMouseEnter={e=>e.currentTarget.style.opacity="1"}
                                      onMouseLeave={e=>e.currentTarget.style.opacity=subActive?"1":"0.25"}>🗑</button>
                                  </div>
                                )}
                              </div>
                            );
                          })}

                          {/* Add sub-condition inline (shown only when disease is expanded & selected) */}
                          {sel.disease===d && (
                            <div style={{ padding:"6px 10px 8px 30px" }}>
                              {!addingSub
                                ? <button onClick={()=>setAddingSub(true)} style={{ fontSize:12,color:"#2e7d32",background:"transparent",border:"1px dashed #a5c9a5",borderRadius:3,padding:"4px 10px",cursor:"pointer",fontFamily:"'Crimson Text',serif",width:"100%" }}>+ Add Sub-Condition</button>
                                : <div style={{ display:"flex",gap:4 }}>
                                    <input style={{ ...iS,fontSize:12 }} value={newSub} onChange={e=>setNewSub(e.target.value)} placeholder="Sub-condition name" onKeyDown={e=>e.key==="Enter"&&addSubCondition()} autoFocus />
                                    <button onClick={addSubCondition} style={{ padding:"4px 8px",background:"#2e7d32",color:"white",border:"none",borderRadius:3,cursor:"pointer",fontSize:12 }}>✓</button>
                                    <button onClick={()=>{setAddingSub(false);setNewSub("");}} style={{ padding:"4px 6px",background:"transparent",border:"1px solid #c9a97a",borderRadius:3,cursor:"pointer",fontSize:12,color:"#7a5c3a" }}>✕</button>
                                  </div>
                              }
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* ── Medicine Panel ── */}
          <div style={{ flex:1,overflow:"auto",padding:"16px 22px" }}>

            {/* Breadcrumb + top actions */}
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:13,gap:12,flexWrap:"wrap" }}>
              <div style={{ flex:1,minWidth:0 }}>
                <div style={{ fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:"#3b1f0a",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>
                  {sel.sub
                    ? <><span style={{ color:"#7a5c3a",fontWeight:400,fontSize:15 }}>{sel.disease} ›</span> {sel.sub}</>
                    : sel.disease
                  }
                </div>
                <div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#7a5c3a",marginTop:2 }}>
                  {getMeds().length} medicine{getMeds().length!==1?"s":""}{sel.sub?" in this sub-condition":" at top level"}
                </div>
              </div>
              <input value={searchMed} onChange={e=>setSearchMed(e.target.value)} placeholder="Search medicines…" style={{ ...iS,width:180,fontSize:13 }} />
              <button onClick={()=>{setAddingMed(true);setEditingIdx(null);}}
                style={{ padding:"7px 16px",background:"#5c3317",color:"#fdf3e3",border:"none",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:14,whiteSpace:"nowrap" }}>+ Add Medicine</button>
            </div>

            {/* Add medicine form */}
            {addingMed && (
              <div style={{ background:"#f5ead8",border:"1.5px solid #c9a97a",borderRadius:8,padding:15,marginBottom:13 }}>
                <div style={{ fontFamily:"'Playfair Display',serif",fontSize:14,fontWeight:600,color:"#3b1f0a",marginBottom:11 }}>✦ New Medicine — {sel.sub || sel.disease}</div>
                <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:8,marginBottom:7 }}>
                  <input style={iS} value={newMed.name}      onChange={e=>setNewMed(m=>({...m,name:e.target.value}))}      placeholder="Medicine name *" />
                  <input style={iS} value={newMed.form}      onChange={e=>setNewMed(m=>({...m,form:e.target.value}))}      placeholder="Form" />
                  <input style={iS} value={newMed.dose}      onChange={e=>setNewMed(m=>({...m,dose:e.target.value}))}      placeholder="Dose" />
                  <input style={iS} value={newMed.frequency} onChange={e=>setNewMed(m=>({...m,frequency:e.target.value}))} placeholder="Frequency" />
                </div>
                <div style={{ display:"grid",gridTemplateColumns:"1fr 2fr",gap:8,marginBottom:11 }}>
                  <input style={iS} value={newMed.anupana} onChange={e=>setNewMed(m=>({...m,anupana:e.target.value}))} placeholder="Anupana (vehicle)" />
                  <input style={iS} value={newMed.notes}   onChange={e=>setNewMed(m=>({...m,notes:e.target.value}))}   placeholder="Notes / Indications" />
                </div>
                <div style={{ display:"flex",gap:8 }}>
                  <button onClick={addNewMed} style={{ padding:"7px 18px",background:"#5c3317",color:"#fdf3e3",border:"none",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:14 }}>Save Medicine</button>
                  <button onClick={()=>{setAddingMed(false);setNewMed({name:"",form:"",dose:"",frequency:"",anupana:"",notes:""});}} style={{ padding:"7px 13px",background:"transparent",color:"#5c3317",border:"1.5px solid #5c3317",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:14 }}>Cancel</button>
                </div>
              </div>
            )}

            {/* Empty state */}
            {filtered.length===0 && !addingMed && (
              <div style={{ textAlign:"center",padding:44,color:"#7a5c3a",fontFamily:"'Crimson Text',serif",fontSize:16 }}>
                {searchMed?"No medicines match your search.":"No medicines here yet — click \"+ Add Medicine\" to begin."}
              </div>
            )}

            {/* Medicine cards */}
            {filtered.map(med => {
              const realIdx = getMeds().indexOf(med);
              return (
                <MedCard key={realIdx} med={med} realIdx={realIdx}
                  editingIdx={editingIdx} setEditingIdx={setEditingIdx}
                  onSave={saveMed} onDelete={deleteMed} onAdd={onAddToPatient}
                  setAddingMed={setAddingMed} />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}


export default MedicineReferenceModal;

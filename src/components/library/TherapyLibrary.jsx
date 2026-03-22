import { useState } from "react";

// ─── THERAPY LIBRARY MODAL ────────────────────────────────────────────────────
function TherapyCard({ th, realIdx, editingIdx, setEditingIdx, onSave, onDelete, onAssign, setAddingTh }) {
  const isEditing = editingIdx === realIdx;
  const typeColor = { "Panchakarma":"#7b1fa2", "External":"#1565c0", "Internal":"#2e7d32" };
  const bg = typeColor[th.type] || "#5c3317";

  if (isEditing) {
    return (
      <div style={{ background:"#f5ead8",border:"1.5px solid #c9a97a",borderRadius:8,padding:14,marginBottom:9 }}>
        <EditTherapyRow th={th} onSave={u=>{onSave(realIdx,u);setEditingIdx(null);}} onCancel={()=>setEditingIdx(null)} />
      </div>
    );
  }
  return (
    <div style={{ background:"#fff",border:"1.5px solid #e8d8b8",borderRadius:8,marginBottom:10,overflow:"hidden" }}>
      {/* header band */}
      <div style={{ background:`${bg}12`,borderBottom:`2px solid ${bg}30`,padding:"10px 16px",display:"flex",alignItems:"center",gap:10 }}>
        <span style={{ fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:"#3b1f0a",flex:1 }}>{th.name}</span>
        <span style={{ background:bg,color:"white",borderRadius:10,padding:"2px 10px",fontSize:11,fontFamily:"'Crimson Text',serif",fontWeight:700,flexShrink:0 }}>{th.type}</span>
      </div>
      <div style={{ padding:"12px 16px" }}>
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:10 }}>
          {th.duration && <div><div style={{ fontSize:11,textTransform:"uppercase",letterSpacing:".07em",color:"#7a5c3a",fontFamily:"'Crimson Text',serif",fontWeight:700 }}>Duration</div><div style={{ fontFamily:"'Crimson Text',serif",fontSize:14,color:"#2d1a0e" }}>⏱ {th.duration}</div></div>}
          {th.frequency && <div><div style={{ fontSize:11,textTransform:"uppercase",letterSpacing:".07em",color:"#7a5c3a",fontFamily:"'Crimson Text',serif",fontWeight:700 }}>Frequency</div><div style={{ fontFamily:"'Crimson Text',serif",fontSize:14,color:"#2d1a0e" }}>🔄 {th.frequency}</div></div>}
          {th.materials && <div><div style={{ fontSize:11,textTransform:"uppercase",letterSpacing:".07em",color:"#7a5c3a",fontFamily:"'Crimson Text',serif",fontWeight:700 }}>Materials</div><div style={{ fontFamily:"'Crimson Text',serif",fontSize:14,color:"#2d1a0e" }}>🌿 {th.materials}</div></div>}
        </div>
        {th.procedure && <div style={{ marginBottom:8 }}><div style={{ fontSize:11,textTransform:"uppercase",letterSpacing:".07em",color:"#7a5c3a",fontFamily:"'Crimson Text',serif",fontWeight:700,marginBottom:3 }}>Procedure</div><div style={{ fontFamily:"'Crimson Text',serif",fontSize:14,color:"#3b1f0a",lineHeight:1.5,background:"#fdf8f0",borderRadius:4,padding:"8px 10px",borderLeft:"3px solid #c9a97a" }}>{th.procedure}</div></div>}
        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:8 }}>
          {th.benefits && <div><div style={{ fontSize:11,textTransform:"uppercase",letterSpacing:".07em",color:"#2e7d32",fontFamily:"'Crimson Text',serif",fontWeight:700,marginBottom:3 }}>✔ Benefits</div><div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#2d1a0e",lineHeight:1.4 }}>{th.benefits}</div></div>}
          {th.contraindications && <div><div style={{ fontSize:11,textTransform:"uppercase",letterSpacing:".07em",color:"#c0392b",fontFamily:"'Crimson Text',serif",fontWeight:700,marginBottom:3 }}>⚠ Contraindications</div><div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#2d1a0e",lineHeight:1.4 }}>{th.contraindications}</div></div>}
        </div>
        {th.notes && <div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#7a5c3a",fontStyle:"italic",borderTop:"1px solid #f0e6d3",paddingTop:8 }}>📝 {th.notes}</div>}
        <div style={{ display:"flex",gap:7,marginTop:10,justifyContent:"flex-end",flexWrap:"wrap" }}>
          <button onClick={()=>onAssign(th.name)} style={{ padding:"5px 13px",background:"#7b1fa2",color:"white",border:"none",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:12 }}>+ Assign to Patient</button>
          <button onClick={()=>{setEditingIdx(realIdx);setAddingTh(false);}} style={{ padding:"5px 11px",background:"transparent",color:"#5c3317",border:"1.5px solid #5c3317",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:12 }}>Edit</button>
          <button onClick={()=>onDelete(realIdx)} style={{ padding:"5px 9px",background:"transparent",color:"#c0392b",border:"1.5px solid #c0392b",borderRadius:4,cursor:"pointer",fontSize:12 }}>✕</button>
        </div>
      </div>
    </div>
  );
}

function EditTherapyRow({ th, onSave, onCancel }) {
  const [val, setVal] = useState({ name:"",type:"External",duration:"",frequency:"",materials:"",procedure:"",benefits:"",contraindications:"",notes:"", ...th });
  const iS = { padding:"7px 10px",border:"1.5px solid #c9a97a",borderRadius:4,fontFamily:"'Crimson Text',serif",fontSize:14,background:"#fffdf7",width:"100%",outline:"none" };
  const taS = { ...iS,resize:"vertical",minHeight:60 };
  return (
    <div>
      <div style={{ fontFamily:"'Playfair Display',serif",fontSize:14,fontWeight:600,color:"#5c3317",marginBottom:10 }}>✏ Editing Therapy</div>
      <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:8,marginBottom:8 }}>
        <input style={iS} value={val.name}      onChange={e=>setVal(v=>({...v,name:e.target.value}))}      placeholder="Therapy name *" />
        <select style={iS} value={val.type}     onChange={e=>setVal(v=>({...v,type:e.target.value}))}>
          <option>Panchakarma</option><option>External</option><option>Internal</option>
        </select>
        <input style={iS} value={val.duration}  onChange={e=>setVal(v=>({...v,duration:e.target.value}))}  placeholder="Duration" />
        <input style={iS} value={val.frequency} onChange={e=>setVal(v=>({...v,frequency:e.target.value}))} placeholder="Frequency" />
      </div>
      <div style={{ marginBottom:8 }}><input style={iS} value={val.materials} onChange={e=>setVal(v=>({...v,materials:e.target.value}))} placeholder="Materials / Oils used" /></div>
      <div style={{ marginBottom:8 }}><textarea style={taS} value={val.procedure} onChange={e=>setVal(v=>({...v,procedure:e.target.value}))} placeholder="Procedure description" /></div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8 }}>
        <input style={iS} value={val.benefits}         onChange={e=>setVal(v=>({...v,benefits:e.target.value}))}         placeholder="Benefits" />
        <input style={iS} value={val.contraindications}onChange={e=>setVal(v=>({...v,contraindications:e.target.value}))} placeholder="Contraindications" />
      </div>
      <div style={{ marginBottom:10 }}><input style={iS} value={val.notes} onChange={e=>setVal(v=>({...v,notes:e.target.value}))} placeholder="Clinical notes" /></div>
      <div style={{ display:"flex",gap:8 }}>
        <button onClick={()=>onSave(val)} style={{ padding:"7px 18px",background:"#5c3317",color:"#fdf3e3",border:"none",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:14 }}>Save Changes</button>
        <button onClick={onCancel}        style={{ padding:"7px 13px",background:"transparent",color:"#5c3317",border:"1.5px solid #5c3317",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:14 }}>Cancel</button>
      </div>
    </div>
  );
}

function TherapyLibraryModal({ db: initialDb, onClose, onAssignToPatient }) {
  const [db, setDb] = useState(initialDb);
  const [sel, setSel] = useState({ disease: Object.keys(initialDb)[0], sub: null });
  const [editingIdx,    setEditingIdx]    = useState(null);
  const [addingTh,      setAddingTh]      = useState(false);
  const [newTh,         setNewTh]         = useState({ name:"",type:"External",duration:"",frequency:"",materials:"",procedure:"",benefits:"",contraindications:"",notes:"" });
  const [addingDisease, setAddingDisease] = useState(false);
  const [newDisease,    setNewDisease]    = useState("");
  const [addingSub,     setAddingSub]     = useState(false);
  const [newSub,        setNewSub]        = useState("");
  const [searchTh,      setSearchTh]      = useState("");
  const [confirmDel,    setConfirmDel]    = useState(null);
  const [expandedD,     setExpandedD]     = useState(Object.keys(initialDb).reduce((a,k)=>({...a,[k]:true}),{}));

  const currentNode = () => {
    if (!db[sel.disease]) return { therapies:[] };
    if (sel.sub) return db[sel.disease].subConditions?.[sel.sub] || { therapies:[] };
    return db[sel.disease];
  };
  const getThs = () => currentNode().therapies || [];
  const filtered = getThs().filter(t =>
    t.name.toLowerCase().includes(searchTh.toLowerCase()) ||
    (t.type||"").toLowerCase().includes(searchTh.toLowerCase()) ||
    (t.benefits||"").toLowerCase().includes(searchTh.toLowerCase())
  );

  const totalForDisease = d => {
    const node = db[d]; if (!node) return 0;
    return (node.therapies||[]).length + Object.values(node.subConditions||{}).reduce((a,s)=>a+(s.therapies||[]).length,0);
  };
  const totalThs = Object.keys(db).reduce((a,d)=>a+totalForDisease(d),0);

  const setThs = updater => {
    setDb(prev => {
      const nd = JSON.parse(JSON.stringify(prev));
      const node = sel.sub ? nd[sel.disease].subConditions[sel.sub] : nd[sel.disease];
      node.therapies = updater(node.therapies||[]);
      return nd;
    });
  };

  const saveTh   = (idx,u) => { setThs(ts=>ts.map((t,i)=>i===idx?u:t)); setEditingIdx(null); };
  const deleteTh = idx     => setThs(ts=>ts.filter((_,i)=>i!==idx));
  const addNewTh = () => {
    if (!newTh.name.trim()) return;
    setThs(ts=>[...ts,{...newTh}]);
    setNewTh({name:"",type:"External",duration:"",frequency:"",materials:"",procedure:"",benefits:"",contraindications:"",notes:""});
    setAddingTh(false);
  };

  const addDisease = () => {
    if (!newDisease.trim()) return;
    setDb(d=>({...d,[newDisease.trim()]:{therapies:[],subConditions:{}}}));
    setSel({disease:newDisease.trim(),sub:null});
    setExpandedD(e=>({...e,[newDisease.trim()]:true}));
    setNewDisease(""); setAddingDisease(false);
  };
  const deleteDisease = key => {
    const keys=Object.keys(db); if(keys.length<=1)return;
    const nd={...db}; delete nd[key];
    setDb(nd); const idx=keys.indexOf(key);
    setSel({disease:keys[idx+1]||keys[idx-1],sub:null});
    setConfirmDel(null); setEditingIdx(null); setAddingTh(false);
  };
  const addSubCondition = () => {
    if (!newSub.trim()) return;
    setDb(prev=>{const nd=JSON.parse(JSON.stringify(prev));if(!nd[sel.disease].subConditions)nd[sel.disease].subConditions={};nd[sel.disease].subConditions[newSub.trim()]={therapies:[]};return nd;});
    setSel(s=>({...s,sub:newSub.trim()}));
    setNewSub(""); setAddingSub(false);
  };
  const deleteSubCondition = (dKey,sKey) => {
    setDb(prev=>{const nd=JSON.parse(JSON.stringify(prev));delete nd[dKey].subConditions[sKey];return nd;});
    setSel(s=>s.sub===sKey?{...s,sub:null}:s);
    setConfirmDel(null); setEditingIdx(null); setAddingTh(false);
  };

  const navigate = (disease,sub=null) => { setSel({disease,sub}); setSearchTh(""); setEditingIdx(null); setAddingTh(false); setConfirmDel(null); };
  const toggleExpand = (d,e) => { e.stopPropagation(); setExpandedD(ex=>({...ex,[d]:!ex[d]})); };

  const iS = { padding:"7px 10px",border:"1.5px solid #c9a97a",borderRadius:4,fontFamily:"'Crimson Text',serif",fontSize:14,background:"#fffdf7",width:"100%",outline:"none" };
  const taS = { ...iS,resize:"vertical",minHeight:60 };

  return (
    <div style={{ position:"fixed",inset:0,background:"rgba(20,8,2,0.72)",zIndex:201,display:"flex",alignItems:"center",justifyContent:"center",padding:16 }}>
      <div style={{ background:"#fffdf7",borderRadius:12,width:"100%",maxWidth:1100,maxHeight:"92vh",display:"flex",flexDirection:"column",boxShadow:"0 24px 70px rgba(20,8,2,0.5)",border:"1.5px solid #9c27b0" }}>

        {/* Header */}
        <div style={{ padding:"17px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",background:"linear-gradient(90deg,#4a1060,#7b1fa2)",borderRadius:"10px 10px 0 0",flexShrink:0 }}>
          <div>
            <div style={{ fontFamily:"'Playfair Display',serif",fontSize:19,fontWeight:700,color:"#fdf3e3" }}>⚕ Therapy Reference Library</div>
            <div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#e1bee7",marginTop:2 }}>
              {Object.keys(db).length} conditions · {totalThs} therapies — browse by disease, edit & assign to patients
            </div>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.3)",color:"#fdf3e3",fontSize:21,width:34,height:34,borderRadius:"50%",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>×</button>
        </div>

        <div style={{ display:"flex",flex:1,overflow:"hidden" }}>

          {/* Sidebar */}
          <div style={{ width:248,borderRight:"1px solid #e2c9a0",overflow:"auto",background:"#fdf8f0",flexShrink:0 }}>
            <div style={{ padding:"11px 13px",borderBottom:"1px solid #e2c9a0",position:"sticky",top:0,background:"#fdf8f0",zIndex:1 }}>
              <div style={{ fontFamily:"'Crimson Text',serif",fontSize:11,textTransform:"uppercase",letterSpacing:".1em",color:"#7a5c3a",marginBottom:7,fontWeight:700 }}>Conditions</div>
              {!addingDisease
                ? <button onClick={()=>setAddingDisease(true)} style={{ width:"100%",padding:"6px 10px",border:"1.5px dashed #9c27b0",background:"transparent",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:13,color:"#7b1fa2" }}>+ Add Condition</button>
                : <div style={{ display:"flex",gap:5 }}>
                    <input style={{ ...iS,fontSize:13 }} value={newDisease} onChange={e=>setNewDisease(e.target.value)} placeholder="Condition name" onKeyDown={e=>e.key==="Enter"&&addDisease()} autoFocus />
                    <button onClick={addDisease} style={{ padding:"5px 9px",background:"#7b1fa2",color:"white",border:"none",borderRadius:4,cursor:"pointer",fontSize:13 }}>✓</button>
                    <button onClick={()=>setAddingDisease(false)} style={{ padding:"5px 7px",background:"transparent",border:"1px solid #c9a97a",borderRadius:4,cursor:"pointer",fontSize:13,color:"#7a5c3a" }}>✕</button>
                  </div>
              }
            </div>

            {Object.keys(db).map(d => {
              const subs = Object.keys(db[d]?.subConditions||{});
              const isActive  = sel.disease===d && !sel.sub;
              const hasActive = sel.disease===d;
              const isExpanded= expandedD[d];
              return (
                <div key={d} style={{ borderBottom:"1px solid #eee" }}>
                  {confirmDel?.type==="disease"&&confirmDel.key===d?(
                    <div style={{ padding:"10px 12px",background:"#fff3f3",borderLeft:"3px solid #c0392b" }}>
                      <div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#7a0000",marginBottom:7,lineHeight:1.4 }}>Delete <strong>{d}</strong>?<br/><span style={{ fontSize:12,opacity:.8 }}>Removes all {totalForDisease(d)} therapy/ies.</span></div>
                      <div style={{ display:"flex",gap:6 }}>
                        <button onClick={()=>deleteDisease(d)} style={{ flex:1,padding:"5px 0",background:"#c0392b",color:"white",border:"none",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:13,fontWeight:700 }}>Delete</button>
                        <button onClick={()=>setConfirmDel(null)} style={{ flex:1,padding:"5px 0",background:"transparent",color:"#5c3317",border:"1px solid #c9a97a",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:13 }}>Cancel</button>
                      </div>
                    </div>
                  ):(
                    <>
                      <div style={{ display:"flex",alignItems:"center",padding:"9px 10px 9px 13px",cursor:"pointer",background:isActive?"#f3e5f5":hasActive?"#fce4ec":"transparent",borderLeft:isActive?"3px solid #7b1fa2":hasActive?"3px solid #ce93d8":"3px solid transparent",transition:"all .15s",gap:5 }}
                        onClick={()=>navigate(d)}>
                        {subs.length>0&&<button onClick={e=>toggleExpand(d,e)} style={{ background:"transparent",border:"none",cursor:"pointer",fontSize:11,color:"#7a5c3a",padding:0,lineHeight:1,flexShrink:0,width:16 }}>{isExpanded?"▾":"▸"}</button>}
                        {subs.length===0&&<span style={{ width:16,flexShrink:0 }}/>}
                        <div style={{ flex:1,minWidth:0 }}>
                          <div style={{ fontFamily:"'Crimson Text',serif",fontSize:14,color:isActive?"#3b1f0a":"#5c3317",fontWeight:isActive?700:400,lineHeight:1.3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{d}</div>
                          <div style={{ fontSize:11,color:"#7a5c3a",marginTop:1 }}>{totalForDisease(d)} therapy{totalForDisease(d)!==1?"ies":"y"}{subs.length>0?` · ${subs.length} sub`:""}</div>
                        </div>
                        <button onClick={e=>{e.stopPropagation();setConfirmDel({type:"disease",key:d});navigate(d);}} title="Delete condition"
                          style={{ flexShrink:0,width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",background:"transparent",border:"1px solid transparent",borderRadius:3,cursor:"pointer",color:"#c0392b",fontSize:13,opacity:hasActive?1:0.3,transition:"opacity .15s" }}
                          onMouseEnter={e=>e.currentTarget.style.opacity="1"} onMouseLeave={e=>e.currentTarget.style.opacity=hasActive?"1":"0.3"}>🗑</button>
                      </div>
                      {isExpanded&&(
                        <div style={{ background:"rgba(0,0,0,0.02)" }}>
                          {subs.map(sub=>{
                            const subActive=sel.disease===d&&sel.sub===sub;
                            return(
                              <div key={sub}>
                                {confirmDel?.type==="sub"&&confirmDel.key===sub&&confirmDel.parent===d?(
                                  <div style={{ padding:"8px 12px 8px 28px",background:"#fff3f3",borderLeft:"3px solid #c0392b" }}>
                                    <div style={{ fontFamily:"'Crimson Text',serif",fontSize:12,color:"#7a0000",marginBottom:6,lineHeight:1.4 }}>Delete <strong>{sub}</strong>?<br/><span style={{ fontSize:11,opacity:.8 }}>Removes {(db[d].subConditions[sub].therapies||[]).length} therapy/ies.</span></div>
                                    <div style={{ display:"flex",gap:5 }}>
                                      <button onClick={()=>deleteSubCondition(d,sub)} style={{ flex:1,padding:"4px 0",background:"#c0392b",color:"white",border:"none",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:12,fontWeight:700 }}>Delete</button>
                                      <button onClick={()=>setConfirmDel(null)} style={{ flex:1,padding:"4px 0",background:"transparent",color:"#5c3317",border:"1px solid #c9a97a",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:12 }}>Cancel</button>
                                    </div>
                                  </div>
                                ):(
                                  <div style={{ display:"flex",alignItems:"center",padding:"8px 10px 8px 30px",cursor:"pointer",background:subActive?"#ede7f6":"transparent",borderLeft:subActive?"3px solid #7b1fa2":"3px solid transparent",transition:"all .15s",gap:5 }}
                                    onClick={()=>navigate(d,sub)}>
                                    <div style={{ flex:1,minWidth:0 }}>
                                      <div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:subActive?"#4a1060":"#5c3317",fontWeight:subActive?700:400,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>↳ {sub}</div>
                                      <div style={{ fontSize:11,color:"#7a5c3a",marginTop:1 }}>{(db[d].subConditions[sub].therapies||[]).length} therapy/ies</div>
                                    </div>
                                    <button onClick={e=>{e.stopPropagation();setConfirmDel({type:"sub",key:sub,parent:d});navigate(d,sub);}} title="Delete sub-condition"
                                      style={{ flexShrink:0,width:18,height:18,display:"flex",alignItems:"center",justifyContent:"center",background:"transparent",border:"none",cursor:"pointer",color:"#c0392b",fontSize:12,opacity:subActive?1:0.25,transition:"opacity .15s" }}
                                      onMouseEnter={e=>e.currentTarget.style.opacity="1"} onMouseLeave={e=>e.currentTarget.style.opacity=subActive?"1":"0.25"}>🗑</button>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                          {sel.disease===d&&(
                            <div style={{ padding:"6px 10px 8px 30px" }}>
                              {!addingSub
                                ? <button onClick={()=>setAddingSub(true)} style={{ fontSize:12,color:"#7b1fa2",background:"transparent",border:"1px dashed #ce93d8",borderRadius:3,padding:"4px 10px",cursor:"pointer",fontFamily:"'Crimson Text',serif",width:"100%" }}>+ Add Sub-Condition</button>
                                : <div style={{ display:"flex",gap:4 }}>
                                    <input style={{ ...iS,fontSize:12 }} value={newSub} onChange={e=>setNewSub(e.target.value)} placeholder="Sub-condition name" onKeyDown={e=>e.key==="Enter"&&addSubCondition()} autoFocus />
                                    <button onClick={addSubCondition} style={{ padding:"4px 8px",background:"#7b1fa2",color:"white",border:"none",borderRadius:3,cursor:"pointer",fontSize:12 }}>✓</button>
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

          {/* Therapy Panel */}
          <div style={{ flex:1,overflow:"auto",padding:"16px 22px" }}>
            {/* Top bar */}
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:13,gap:12,flexWrap:"wrap" }}>
              <div style={{ flex:1,minWidth:0 }}>
                <div style={{ fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:"#3b1f0a",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>
                  {sel.sub ? <><span style={{ color:"#7a5c3a",fontWeight:400,fontSize:15 }}>{sel.disease} ›</span> {sel.sub}</> : sel.disease}
                </div>
                <div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#7a5c3a",marginTop:2 }}>
                  {getThs().length} therapy/ies{sel.sub?" in this sub-condition":" at top level"}
                </div>
              </div>
              <input value={searchTh} onChange={e=>setSearchTh(e.target.value)} placeholder="Search therapies…" style={{ ...iS,width:180,fontSize:13 }} />
              <button onClick={()=>{setAddingTh(true);setEditingIdx(null);}} style={{ padding:"7px 16px",background:"#7b1fa2",color:"white",border:"none",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:14,whiteSpace:"nowrap" }}>+ Add Therapy</button>
            </div>

            {/* Add therapy form */}
            {addingTh && (
              <div style={{ background:"#f3e5f5",border:"1.5px solid #ce93d8",borderRadius:8,padding:15,marginBottom:13 }}>
                <div style={{ fontFamily:"'Playfair Display',serif",fontSize:14,fontWeight:600,color:"#4a1060",marginBottom:11 }}>✦ New Therapy — {sel.sub||sel.disease}</div>
                <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:8,marginBottom:8 }}>
                  <input style={iS} value={newTh.name}      onChange={e=>setNewTh(t=>({...t,name:e.target.value}))}      placeholder="Therapy name *" />
                  <select style={iS} value={newTh.type}     onChange={e=>setNewTh(t=>({...t,type:e.target.value}))}>
                    <option>Panchakarma</option><option>External</option><option>Internal</option>
                  </select>
                  <input style={iS} value={newTh.duration}  onChange={e=>setNewTh(t=>({...t,duration:e.target.value}))}  placeholder="Duration" />
                  <input style={iS} value={newTh.frequency} onChange={e=>setNewTh(t=>({...t,frequency:e.target.value}))} placeholder="Frequency" />
                </div>
                <div style={{ marginBottom:8 }}><input style={iS} value={newTh.materials} onChange={e=>setNewTh(t=>({...t,materials:e.target.value}))} placeholder="Materials / Oils" /></div>
                <div style={{ marginBottom:8 }}><textarea style={taS} value={newTh.procedure} onChange={e=>setNewTh(t=>({...t,procedure:e.target.value}))} placeholder="Procedure description" /></div>
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8 }}>
                  <input style={iS} value={newTh.benefits}          onChange={e=>setNewTh(t=>({...t,benefits:e.target.value}))}          placeholder="Benefits" />
                  <input style={iS} value={newTh.contraindications}  onChange={e=>setNewTh(t=>({...t,contraindications:e.target.value}))}  placeholder="Contraindications" />
                </div>
                <div style={{ marginBottom:11 }}><input style={iS} value={newTh.notes} onChange={e=>setNewTh(t=>({...t,notes:e.target.value}))} placeholder="Clinical notes" /></div>
                <div style={{ display:"flex",gap:8 }}>
                  <button onClick={addNewTh} style={{ padding:"7px 18px",background:"#7b1fa2",color:"white",border:"none",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:14 }}>Save Therapy</button>
                  <button onClick={()=>{setAddingTh(false);setNewTh({name:"",type:"External",duration:"",frequency:"",materials:"",procedure:"",benefits:"",contraindications:"",notes:""});}} style={{ padding:"7px 13px",background:"transparent",color:"#5c3317",border:"1.5px solid #5c3317",borderRadius:4,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:14 }}>Cancel</button>
                </div>
              </div>
            )}

            {filtered.length===0&&!addingTh&&(
              <div style={{ textAlign:"center",padding:44,color:"#7a5c3a",fontFamily:"'Crimson Text',serif",fontSize:16 }}>
                {searchTh?"No therapies match your search.":"No therapies here yet — click \"+ Add Therapy\" to begin."}
              </div>
            )}

            {filtered.map(th=>{
              const realIdx=getThs().indexOf(th);
              return <TherapyCard key={realIdx} th={th} realIdx={realIdx} editingIdx={editingIdx} setEditingIdx={setEditingIdx} onSave={saveTh} onDelete={deleteTh} onAssign={onAssignToPatient} setAddingTh={setAddingTh} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}



export default TherapyLibraryModal;

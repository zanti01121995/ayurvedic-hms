import { useState } from "react";
import { initialStockDB, initialSalesDB, initialPurchaseDB } from "../../data/pharmacyData";

function PharmacyModule({ onClose }) {
  const [stock,     setStock]     = useState(initialStockDB);
  const [sales,     setSales]     = useState(initialSalesDB);
  const [purchases, setPurchases] = useState(initialPurchaseDB);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchSt,  setSearchSt]  = useState("");
  const [searchSl,  setSearchSl]  = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showAddStock,   setShowAddStock]   = useState(false);
  const [showAddSale,    setShowAddSale]    = useState(false);
  const [showAddPO,      setShowAddPO]      = useState(false);
  const [showStockEdit,  setShowStockEdit]  = useState(null);
  const [confirmDelStock,setConfirmDelStock]= useState(null);

  const emptyMed = { id:"", name:"", category:"Churna", unit:"g", unitSize:100, costPrice:"", sellingPrice:"", currentStock:"", minStock:"", reorderQty:"", supplier:"", expiryDate:"", batchNo:"" };
  const emptySale = { medicineId:"", qty:"", paymentMode:"Cash", patientName:"Walk-in", date:new Date().toISOString().split("T")[0] };
  const emptyPO   = { medicineId:"", qty:"", unitCost:"", supplier:"", invoiceNo:"", date:new Date().toISOString().split("T")[0] };
  const [newMed,  setNewMed]  = useState(emptyMed);
  const [newSale, setNewSale] = useState(emptySale);
  const [newPO,   setNewPO]   = useState(emptyPO);

  const categories = ["All", ...Array.from(new Set(stock.map(s=>s.category)))];

  const critical   = stock.filter(s => s.currentStock === 0);
  const low        = stock.filter(s => s.currentStock > 0 && s.currentStock <= s.minStock);
  const ok         = stock.filter(s => s.currentStock > s.minStock);
  const totalValue = stock.reduce((a,s) => a + s.currentStock * s.costPrice, 0);
  const salesToday = sales.filter(s => s.date === new Date().toISOString().split("T")[0]);
  const totalSalesValue = sales.reduce((a,s) => a + s.total, 0);
  const pendingPO  = purchases.filter(p => p.status !== "Received");

  const filteredStock = stock.filter(s =>
    (filterCat === "All" || s.category === filterCat) &&
    (s.name.toLowerCase().includes(searchSt.toLowerCase()) || s.id.toLowerCase().includes(searchSt.toLowerCase()))
  );
  const filteredSales = sales.filter(s =>
    (filterStatus === "All" || s.paymentMode === filterStatus) &&
    (s.medicineName.toLowerCase().includes(searchSl.toLowerCase()) || s.patientName.toLowerCase().includes(searchSl.toLowerCase()))
  );

  const statusColor = (s) => {
    if (s.currentStock === 0)             return { bg:"#ffebee", color:"#c62828", label:"OUT OF STOCK" };
    if (s.currentStock <= s.minStock)     return { bg:"#fff8e1", color:"#f57f17", label:"LOW STOCK"    };
    return                                       { bg:"#e8f5e9", color:"#2e7d32", label:"In Stock"     };
  };

  const genStockId = () => `MED-${String(stock.length + 1).padStart(3,"0")}`;
  const genSaleId  = () => `SALE-${String(sales.length + 1).padStart(3,"0")}`;
  const genPOId    = () => `PO-${String(purchases.length + 1).padStart(3,"0")}`;

  const saveStock = () => {
    if (!newMed.name) return;
    const med = { ...newMed, id: genStockId(), costPrice: parseFloat(newMed.costPrice)||0, sellingPrice: parseFloat(newMed.sellingPrice)||0, currentStock: parseInt(newMed.currentStock)||0, minStock: parseInt(newMed.minStock)||0, reorderQty: parseInt(newMed.reorderQty)||0, unitSize: parseInt(newMed.unitSize)||1 };
    setStock(s => [...s, med]);
    setNewMed(emptyMed);
    setShowAddStock(false);
  };

  const saveSale = () => {
    const med = stock.find(s => s.id === newSale.medicineId);
    if (!med || !newSale.qty) return;
    const qty = parseInt(newSale.qty);
    if (qty > med.currentStock) return;
    const sale = { id: genSaleId(), date: newSale.date, medicineId: med.id, medicineName: med.name, qty, unitPrice: med.sellingPrice, total: qty * med.sellingPrice, patientId: "", patientName: newSale.patientName, paymentMode: newSale.paymentMode };
    setSales(s => [sale, ...s]);
    setStock(s => s.map(st => st.id === med.id ? { ...st, currentStock: st.currentStock - qty } : st));
    setNewSale(emptySale);
    setShowAddSale(false);
  };

  const savePO = () => {
    const med = stock.find(s => s.id === newPO.medicineId);
    if (!med || !newPO.qty) return;
    const qty = parseInt(newPO.qty);
    const po = { id: genPOId(), date: newPO.date, medicineId: med.id, medicineName: med.name, qty, unitCost: parseFloat(newPO.unitCost)||0, total: qty*(parseFloat(newPO.unitCost)||0), supplier: newPO.supplier||med.supplier, invoiceNo: newPO.invoiceNo, status: "Ordered" };
    setPurchases(p => [po, ...p]);
    setNewPO(emptyPO);
    setShowAddPO(false);
  };

  const receivePO = (po) => {
    setPurchases(ps => ps.map(p => p.id === po.id ? { ...p, status:"Received" } : p));
    setStock(s => s.map(st => st.id === po.medicineId ? { ...st, currentStock: st.currentStock + po.qty } : st));
  };

  const deleteStock = (id) => { setStock(s => s.filter(st => st.id !== id)); setConfirmDelStock(null); };

  const updateStockItem = (updated) => {
    setStock(s => s.map(st => st.id === updated.id ? { ...st, ...updated, costPrice: parseFloat(updated.costPrice)||0, sellingPrice: parseFloat(updated.sellingPrice)||0, currentStock: parseInt(updated.currentStock)||0, minStock: parseInt(updated.minStock)||0, reorderQty: parseInt(updated.reorderQty)||0 } : st));
    setShowStockEdit(null);
  };

  const iS = { padding:"8px 11px", border:"1.5px solid #c9a97a", borderRadius:4, fontFamily:"'Crimson Text',serif", fontSize:15, color:"#2d1a0e", background:"#fffdf7", width:"100%", outline:"none" };
  const selS = { ...iS };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(10,4,1,0.78)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:12 }}>
      <div className="modal-inner" style={{ background:"#fdf8f0", borderRadius:14, width:"100%", maxWidth:1160, height:"94vh", display:"flex", flexDirection:"column", boxShadow:"0 28px 80px rgba(10,4,1,0.55)", border:"1.5px solid #c9a97a", overflow:"hidden" }}>

        {/* ── HEADER ── */}
        <div style={{ background:"linear-gradient(135deg,#0d3320,#1b5e20,#2e7d32)", padding:"14px 22px", display:"flex", alignItems:"center", gap:14, flexShrink:0 }}>
          <div style={{ fontSize:28 }}>🌿</div>
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:19, fontWeight:700, color:"#fdf3e3" }}>Pharmacy & Inventory Management</div>
            <div style={{ fontFamily:"'Crimson Text',serif", fontSize:13, color:"rgba(255,255,255,.75)", marginTop:1 }}>Stock · Sales · Purchase Orders · Critical Alerts</div>
          </div>
          {/* Critical alerts in header */}
          {(critical.length > 0 || low.length > 0) && (
            <div style={{ display:"flex", gap:8 }}>
              {critical.length > 0 && <div style={{ background:"#c62828", color:"white", borderRadius:6, padding:"5px 12px", fontSize:12, fontFamily:"'Crimson Text',serif", fontWeight:700 }}>🚨 {critical.length} Out of Stock</div>}
              {low.length > 0 && <div style={{ background:"#f57f17", color:"white", borderRadius:6, padding:"5px 12px", fontSize:12, fontFamily:"'Crimson Text',serif", fontWeight:700 }}>⚠ {low.length} Low Stock</div>}
            </div>
          )}
          <button onClick={onClose} style={{ background:"rgba(255,255,255,.1)", border:"1px solid rgba(255,255,255,.3)", color:"#fdf3e3", fontSize:20, width:32, height:32, borderRadius:"50%", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
        </div>

        {/* ── INNER TABS ── */}
        <div className="pharmacy-inner-tabs" style={{ display:"flex", borderBottom:"2px solid #e2c9a0", background:"#fffdf7", flexShrink:0, overflowX:"auto" }}>
          {[["dashboard","📊 Dashboard"],["stock","📦 Stock List"],["sales","💰 Sales"],["purchases","🛒 Purchases"],["alerts","🚨 Alerts & Reorder"]].map(([id,lbl])=>(
            <button key={id} onClick={()=>setActiveTab(id)}
              style={{ padding:"10px 18px", border:"none", background:"transparent", cursor:"pointer", fontFamily:"'Playfair Display',serif", fontSize:14, color: activeTab===id?"#1b5e20":"#7a5c3a", borderBottom: activeTab===id?"3px solid #1b5e20":"3px solid transparent", marginBottom:-2, fontWeight: activeTab===id?700:400, transition:"all .15s" }}>
              {lbl}{id==="alerts"&&(critical.length+low.length)>0?<span style={{ marginLeft:6, background:"#c62828", color:"white", borderRadius:10, padding:"1px 6px", fontSize:11 }}>{critical.length+low.length}</span>:null}
            </button>
          ))}
        </div>

        {/* ── CONTENT ── */}
        <div style={{ flex:1, overflow:"auto", padding:"18px 22px" }}>

          {/* ════ DASHBOARD ════ */}
          {activeTab==="dashboard" && (
            <div>
              {/* Stats */}
              <div className="four-col-stats" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:20 }}>
                {[
                  { icon:"📦", label:"Total SKUs", val:stock.length, sub:"medicines in stock", col:"#1b5e20" },
                  { icon:"💰", label:"Inventory Value", val:`₹${totalValue.toLocaleString("en-IN",{maximumFractionDigits:0})}`, sub:"at cost price", col:"#1565c0" },
                  { icon:"🛒", label:"Total Sales", val:`₹${totalSalesValue.toLocaleString("en-IN",{maximumFractionDigits:0})}`, sub:`${sales.length} transactions`, col:"#6a1b9a" },
                  { icon:"🚨", label:"Critical Items", val:critical.length+low.length, sub:`${critical.length} out · ${low.length} low`, col:"#c62828" },
                ].map((s,i)=>(
                  <div key={i} style={{ background:"#fffdf7", border:`1.5px solid ${s.col}30`, borderRadius:10, padding:"16px 18px", borderLeft:`4px solid ${s.col}` }}>
                    <div style={{ fontSize:22, marginBottom:6 }}>{s.icon}</div>
                    <div style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:700, color:s.col }}>{s.val}</div>
                    <div style={{ fontFamily:"'Crimson Text',serif", fontSize:13, color:"#7a5c3a", marginTop:3 }}>{s.label}</div>
                    <div style={{ fontFamily:"'Crimson Text',serif", fontSize:12, color:"#b0a090" }}>{s.sub}</div>
                  </div>
                ))}
              </div>

              {/* Two-col */}
              <div className="two-col-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
                {/* Stock status donut summary */}
                <div style={{ background:"#fffdf7", border:"1px solid #e2c9a0", borderRadius:8, padding:16 }}>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#1b5e20", marginBottom:14 }}>📊 Stock Status Overview</div>
                  {[
                    { label:"In Stock (Normal)", count:ok.length, color:"#2e7d32", bg:"#e8f5e9" },
                    { label:"Low Stock", count:low.length, color:"#f57f17", bg:"#fff8e1" },
                    { label:"Out of Stock", count:critical.length, color:"#c62828", bg:"#ffebee" },
                  ].map((item,i)=>(
                    <div key={i} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
                      <div style={{ width:36, height:36, borderRadius:"50%", background:item.bg, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Playfair Display',serif", fontSize:16, fontWeight:700, color:item.color, flexShrink:0 }}>{item.count}</div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontFamily:"'Crimson Text',serif", fontSize:14, color:"#2d1a0e" }}>{item.label}</div>
                        <div style={{ height:6, background:"#f0e6d3", borderRadius:3, marginTop:4, overflow:"hidden" }}><div style={{ width:`${(item.count/Math.max(1,stock.length))*100}%`, height:"100%", background:item.color, borderRadius:3 }}/></div>
                      </div>
                      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:14, fontWeight:700, color:item.color, minWidth:24 }}>{Math.round((item.count/Math.max(1,stock.length))*100)}%</div>
                    </div>
                  ))}
                  <div style={{ borderTop:"1px solid #e2c9a0", paddingTop:12, marginTop:12 }}>
                    <div style={{ fontFamily:"'Crimson Text',serif", fontSize:13, color:"#7a5c3a" }}>🛒 Pending Purchase Orders: <strong style={{ color:"#1565c0" }}>{pendingPO.length}</strong></div>
                    <div style={{ fontFamily:"'Crimson Text',serif", fontSize:13, color:"#7a5c3a", marginTop:4 }}>📅 Today's Sales: <strong style={{ color:"#1b5e20" }}>₹{salesToday.reduce((a,s)=>a+s.total,0).toLocaleString("en-IN")}</strong> ({salesToday.length} bills)</div>
                  </div>
                </div>

                {/* Recent sales */}
                <div style={{ background:"#fffdf7", border:"1px solid #e2c9a0", borderRadius:8, padding:16 }}>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#1b5e20", marginBottom:12 }}>💰 Recent Sales</div>
                  {sales.slice(0,5).map((s,i)=>(
                    <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"7px 0", borderBottom:"1px solid #ede0c8" }}>
                      <div>
                        <div style={{ fontFamily:"'Crimson Text',serif", fontSize:13, fontWeight:700 }}>{s.medicineName}</div>
                        <div style={{ fontFamily:"'Crimson Text',serif", fontSize:11, color:"#7a5c3a" }}>{s.patientName} · {s.qty} units · {s.date}</div>
                      </div>
                      <div style={{ textAlign:"right" }}>
                        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#1b5e20" }}>₹{s.total}</div>
                        <div style={{ fontFamily:"'Crimson Text',serif", fontSize:11, color:"#7a5c3a" }}>{s.paymentMode}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sales by category bar */}
              <div style={{ background:"#fffdf7", border:"1px solid #e2c9a0", borderRadius:8, padding:16 }}>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#1b5e20", marginBottom:14 }}>📈 Sales by Category</div>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  {Array.from(new Set(stock.map(s=>s.category))).map(cat=>{
                    const catSales = sales.filter(s => stock.find(st=>st.id===s.medicineId)?.category===cat);
                    const val = catSales.reduce((a,s)=>a+s.total,0);
                    const maxVal = 1000;
                    return val > 0 ? (
                      <div key={cat} style={{ flex:1, minWidth:80, textAlign:"center" }}>
                        <div style={{ height:60, display:"flex", alignItems:"flex-end", justifyContent:"center", marginBottom:6 }}>
                          <div style={{ width:44, background:"linear-gradient(180deg,#2e7d32,#1b5e20)", borderRadius:"4px 4px 0 0", height:`${Math.min(100,(val/maxVal)*100)}%`, minHeight:8 }}/>
                        </div>
                        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:12, fontWeight:700, color:"#1b5e20" }}>₹{val}</div>
                        <div style={{ fontFamily:"'Crimson Text',serif", fontSize:11, color:"#7a5c3a" }}>{cat}</div>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ════ STOCK LIST ════ */}
          {activeTab==="stock" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14, gap:10, flexWrap:"wrap" }}>
                <div style={{ display:"flex", gap:8, flex:1, flexWrap:"wrap" }}>
                  <input value={searchSt} onChange={e=>setSearchSt(e.target.value)} placeholder="Search medicines…" style={{ ...iS, width:220, fontSize:14 }}/>
                  <select value={filterCat} onChange={e=>setFilterCat(e.target.value)} style={{ ...selS, width:140, fontSize:14 }}>
                    {categories.map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <button onClick={()=>setShowAddStock(true)} style={{ padding:"8px 18px", background:"#1b5e20", color:"white", border:"none", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:15 }}>+ Add Medicine</button>
              </div>

              {/* Add stock form */}
              {showAddStock && (
                <div style={{ background:"#e8f5e9", border:"1.5px solid #a5d6a7", borderRadius:8, padding:16, marginBottom:14 }}>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#1b5e20", marginBottom:12 }}>✦ Add New Medicine to Stock</div>
                  <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr", gap:8, marginBottom:8 }}>
                    <input style={iS} value={newMed.name} onChange={e=>setNewMed(m=>({...m,name:e.target.value}))} placeholder="Medicine name *"/>
                    <select style={selS} value={newMed.category} onChange={e=>setNewMed(m=>({...m,category:e.target.value}))}>
                      {["Churna","Tablet","Arishta","Bhasma","Kwath","Avaleha","Capsule","Syrup","Oil","Ghrita","Rasayana"].map(c=><option key={c}>{c}</option>)}
                    </select>
                    <input style={iS} value={newMed.unit} onChange={e=>setNewMed(m=>({...m,unit:e.target.value}))} placeholder="Unit (g/Tab/ml)"/>
                    <input style={iS} value={newMed.batchNo} onChange={e=>setNewMed(m=>({...m,batchNo:e.target.value}))} placeholder="Batch No."/>
                    <input style={iS} type="date" value={newMed.expiryDate} onChange={e=>setNewMed(m=>({...m,expiryDate:e.target.value}))}/>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr 1fr", gap:8, marginBottom:8 }}>
                    <input style={iS} type="number" value={newMed.currentStock} onChange={e=>setNewMed(m=>({...m,currentStock:e.target.value}))} placeholder="Current Stock"/>
                    <input style={iS} type="number" value={newMed.minStock} onChange={e=>setNewMed(m=>({...m,minStock:e.target.value}))} placeholder="Min Stock"/>
                    <input style={iS} type="number" value={newMed.reorderQty} onChange={e=>setNewMed(m=>({...m,reorderQty:e.target.value}))} placeholder="Reorder Qty"/>
                    <input style={iS} type="number" value={newMed.costPrice} onChange={e=>setNewMed(m=>({...m,costPrice:e.target.value}))} placeholder="Cost Price (₹)"/>
                    <input style={iS} type="number" value={newMed.sellingPrice} onChange={e=>setNewMed(m=>({...m,sellingPrice:e.target.value}))} placeholder="Selling Price (₹)"/>
                  </div>
                  <input style={{ ...iS, marginBottom:10 }} value={newMed.supplier} onChange={e=>setNewMed(m=>({...m,supplier:e.target.value}))} placeholder="Supplier name"/>
                  <div style={{ display:"flex", gap:8 }}>
                    <button onClick={saveStock} style={{ padding:"7px 18px", background:"#1b5e20", color:"white", border:"none", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:14 }}>Save Medicine</button>
                    <button onClick={()=>setShowAddStock(false)} style={{ padding:"7px 13px", background:"transparent", color:"#1b5e20", border:"1.5px solid #1b5e20", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:14 }}>Cancel</button>
                  </div>
                </div>
              )}

              {/* Stock table */}
              <div className="stock-table-wrap" style={{ background:"#fffdf7", border:"1px solid #e2c9a0", borderRadius:8, overflow:"hidden" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                  <thead>
                    <tr>{["ID","Medicine","Category","Batch","Stock","Min","Status","Cost","MRP","Supplier","Expiry",""].map(h=><th key={h} style={{ padding:"9px 10px", background:"#e8f5e9", color:"#1b5e20", fontSize:11, fontWeight:700, textAlign:"left", borderBottom:"2px solid #a5d6a7", whiteSpace:"nowrap" }}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {filteredStock.map((s,i)=>{
                      const st = statusColor(s);
                      if (showStockEdit?.id === s.id) {
                        return (
                          <tr key={s.id} style={{ background:"#f1f8e9" }}>
                            <td colSpan={12} style={{ padding:14 }}>
                              <EditStockRow med={s} onSave={updateStockItem} onCancel={()=>setShowStockEdit(null)} iS={iS}/>
                            </td>
                          </tr>
                        );
                      }
                      return (
                        <tr key={s.id} style={{ background: i%2===0?"#fffdf7":"#fdf8f0" }}>
                          <td style={{ padding:"8px 10px", color:"#7a5c3a", whiteSpace:"nowrap" }}><span style={{ background:"#f0e6d3", color:"#5c3317", borderRadius:10, padding:"1px 7px", fontSize:11 }}>{s.id}</span></td>
                          <td style={{ padding:"8px 10px", fontWeight:700 }}>{s.name}</td>
                          <td style={{ padding:"8px 10px", color:"#5c3317" }}>{s.category}</td>
                          <td style={{ padding:"8px 10px", color:"#7a5c3a", fontSize:11 }}>{s.batchNo}</td>
                          <td style={{ padding:"8px 10px", fontWeight:700, color: s.currentStock===0?"#c62828":s.currentStock<=s.minStock?"#f57f17":"#2d1a0e" }}>{s.currentStock} {s.unit}</td>
                          <td style={{ padding:"8px 10px", color:"#7a5c3a" }}>{s.minStock}</td>
                          <td style={{ padding:"8px 10px" }}><span style={{ background:st.bg, color:st.color, borderRadius:10, padding:"2px 8px", fontSize:10, fontWeight:700 }}>{st.label}</span></td>
                          <td style={{ padding:"8px 10px" }}>₹{s.costPrice}</td>
                          <td style={{ padding:"8px 10px", fontWeight:700, color:"#1b5e20" }}>₹{s.sellingPrice}</td>
                          <td style={{ padding:"8px 10px", fontSize:12, color:"#7a5c3a" }}>{s.supplier}</td>
                          <td style={{ padding:"8px 10px", fontSize:12, color: new Date(s.expiryDate) < new Date(Date.now()+30*24*60*60*1000) ? "#c62828":"#7a5c3a" }}>{s.expiryDate}</td>
                          <td style={{ padding:"8px 6px" }}>
                            <div style={{ display:"flex", gap:4 }}>
                              {confirmDelStock===s.id
                                ? <><button onClick={()=>deleteStock(s.id)} style={{ padding:"3px 8px", background:"#c62828", color:"white", border:"none", borderRadius:3, cursor:"pointer", fontSize:11 }}>Del</button><button onClick={()=>setConfirmDelStock(null)} style={{ padding:"3px 7px", background:"transparent", border:"1px solid #c9a97a", borderRadius:3, cursor:"pointer", fontSize:11 }}>×</button></>
                                : <><button onClick={()=>setShowStockEdit(s)} style={{ padding:"3px 8px", background:"transparent", border:"1px solid #1b5e20", color:"#1b5e20", borderRadius:3, cursor:"pointer", fontSize:11 }}>Edit</button><button onClick={()=>setConfirmDelStock(s.id)} style={{ padding:"3px 7px", background:"transparent", border:"1px solid #c62828", color:"#c62828", borderRadius:3, cursor:"pointer", fontSize:11 }}>✕</button></>
                              }
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ════ SALES ════ */}
          {activeTab==="sales" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14, gap:10, flexWrap:"wrap" }}>
                <div style={{ display:"flex", gap:8, flex:1, flexWrap:"wrap" }}>
                  <input value={searchSl} onChange={e=>setSearchSl(e.target.value)} placeholder="Search sales…" style={{ ...iS, width:220, fontSize:14 }}/>
                  <select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)} style={{ ...selS, width:140, fontSize:14 }}>
                    {["All","Cash","UPI","Card"].map(m=><option key={m}>{m}</option>)}
                  </select>
                </div>
                <div style={{ display:"flex", gap:8 }}>
                  <div style={{ background:"#e8f5e9", border:"1px solid #a5d6a7", borderRadius:6, padding:"7px 14px", fontFamily:"'Crimson Text',serif", fontSize:13, color:"#1b5e20" }}>
                    Total: <strong>₹{filteredSales.reduce((a,s)=>a+s.total,0).toLocaleString("en-IN")}</strong>
                  </div>
                  <button onClick={()=>setShowAddSale(true)} style={{ padding:"8px 18px", background:"#1b5e20", color:"white", border:"none", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:15 }}>+ Record Sale</button>
                </div>
              </div>

              {showAddSale && (
                <div style={{ background:"#e8f5e9", border:"1.5px solid #a5d6a7", borderRadius:8, padding:16, marginBottom:14 }}>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#1b5e20", marginBottom:12 }}>✦ Record New Sale</div>
                  <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr", gap:8 }}>
                    <div>
                      <div style={{ fontSize:11, color:"#7a5c3a", fontWeight:700, textTransform:"uppercase", marginBottom:4 }}>Medicine *</div>
                      <select style={selS} value={newSale.medicineId} onChange={e=>setNewSale(s=>({...s,medicineId:e.target.value}))}>
                        <option value="">Select medicine</option>
                        {stock.filter(s=>s.currentStock>0).map(s=><option key={s.id} value={s.id}>{s.name} (Stock: {s.currentStock})</option>)}
                      </select>
                    </div>
                    <div>
                      <div style={{ fontSize:11, color:"#7a5c3a", fontWeight:700, textTransform:"uppercase", marginBottom:4 }}>Quantity *</div>
                      <input style={iS} type="number" value={newSale.qty} onChange={e=>setNewSale(s=>({...s,qty:e.target.value}))} placeholder="Qty"/>
                    </div>
                    <div>
                      <div style={{ fontSize:11, color:"#7a5c3a", fontWeight:700, textTransform:"uppercase", marginBottom:4 }}>Patient</div>
                      <input style={iS} value={newSale.patientName} onChange={e=>setNewSale(s=>({...s,patientName:e.target.value}))} placeholder="Patient name"/>
                    </div>
                    <div>
                      <div style={{ fontSize:11, color:"#7a5c3a", fontWeight:700, textTransform:"uppercase", marginBottom:4 }}>Payment</div>
                      <select style={selS} value={newSale.paymentMode} onChange={e=>setNewSale(s=>({...s,paymentMode:e.target.value}))}>
                        {["Cash","UPI","Card"].map(m=><option key={m}>{m}</option>)}
                      </select>
                    </div>
                    <div>
                      <div style={{ fontSize:11, color:"#7a5c3a", fontWeight:700, textTransform:"uppercase", marginBottom:4 }}>Date</div>
                      <input style={iS} type="date" value={newSale.date} onChange={e=>setNewSale(s=>({...s,date:e.target.value}))}/>
                    </div>
                  </div>
                  {newSale.medicineId && newSale.qty && (
                    <div style={{ marginTop:10, background:"#c8e6c9", borderRadius:4, padding:"8px 12px", fontFamily:"'Crimson Text',serif", fontSize:14, color:"#1b5e20" }}>
                      Bill Total: <strong>₹{(parseInt(newSale.qty)||0) * (stock.find(s=>s.id===newSale.medicineId)?.sellingPrice||0)}</strong>
                    </div>
                  )}
                  <div style={{ display:"flex", gap:8, marginTop:10 }}>
                    <button onClick={saveSale} style={{ padding:"7px 18px", background:"#1b5e20", color:"white", border:"none", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:14 }}>Record Sale</button>
                    <button onClick={()=>setShowAddSale(false)} style={{ padding:"7px 13px", background:"transparent", color:"#1b5e20", border:"1.5px solid #1b5e20", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:14 }}>Cancel</button>
                  </div>
                </div>
              )}

              <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}><div style={{ background: "#fffdf7", border: "1px solid #e2c9a0", borderRadius: 8, overflow: "hidden", minWidth: 560 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead><tr>{["Sale ID","Date","Medicine","Patient","Qty","Unit Price","Total","Payment"].map(h=><th key={h} style={{ padding:"9px 10px", background:"#e8f5e9", color:"#1b5e20", fontSize:11, fontWeight:700, textAlign:"left", borderBottom:"2px solid #a5d6a7" }}>{h}</th>)}</tr></thead>
                  <tbody>
                    {filteredSales.map((s,i)=>(
                      <tr key={s.id} style={{ background:i%2===0?"#fffdf7":"#fdf8f0" }}>
                        <td style={{ padding:"8px 10px" }}><span style={{ background:"#e8f5e9", color:"#1b5e20", borderRadius:10, padding:"1px 7px", fontSize:11 }}>{s.id}</span></td>
                        <td style={{ padding:"8px 10px", color:"#7a5c3a", fontSize:12 }}>{s.date}</td>
                        <td style={{ padding:"8px 10px", fontWeight:700 }}>{s.medicineName}</td>
                        <td style={{ padding:"8px 10px", color:"#5c3317" }}>{s.patientName}</td>
                        <td style={{ padding:"8px 10px" }}>{s.qty}</td>
                        <td style={{ padding:"8px 10px" }}>₹{s.unitPrice}</td>
                        <td style={{ padding:"8px 10px", fontWeight:700, color:"#1b5e20", fontSize:15 }}>₹{s.total}</td>
                        <td style={{ padding:"8px 10px" }}><span style={{ background: s.paymentMode==="Cash"?"#f0e6d3":s.paymentMode==="UPI"?"#e3f2fd":"#f3e5f5", color: s.paymentMode==="Cash"?"#5c3317":s.paymentMode==="UPI"?"#1565c0":"#6a1b9a", borderRadius:10, padding:"2px 8px", fontSize:11, fontWeight:700 }}>{s.paymentMode}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div></div>
            </div>
          )}

          {/* ════ PURCHASES ════ */}
          {activeTab==="purchases" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:16, fontWeight:700, color:"#3b1f0a" }}>Purchase Orders</div>
                <button onClick={()=>setShowAddPO(true)} style={{ padding:"8px 18px", background:"#1565c0", color:"white", border:"none", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:15 }}>+ New Purchase Order</button>
              </div>

              {showAddPO && (
                <div style={{ background:"#e3f2fd", border:"1.5px solid #90caf9", borderRadius:8, padding:16, marginBottom:14 }}>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#1565c0", marginBottom:12 }}>✦ New Purchase Order</div>
                  <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr", gap:8 }}>
                    <div>
                      <div style={{ fontSize:11, color:"#7a5c3a", fontWeight:700, textTransform:"uppercase", marginBottom:4 }}>Medicine *</div>
                      <select style={selS} value={newPO.medicineId} onChange={e=>{const med=stock.find(s=>s.id===e.target.value);setNewPO(p=>({...p,medicineId:e.target.value,supplier:med?.supplier||"",unitCost:med?.costPrice||""}));}}>
                        <option value="">Select medicine</option>
                        {stock.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <div style={{ fontSize:11, color:"#7a5c3a", fontWeight:700, textTransform:"uppercase", marginBottom:4 }}>Quantity *</div>
                      <input style={iS} type="number" value={newPO.qty} onChange={e=>setNewPO(p=>({...p,qty:e.target.value}))} placeholder="Qty"/>
                    </div>
                    <div>
                      <div style={{ fontSize:11, color:"#7a5c3a", fontWeight:700, textTransform:"uppercase", marginBottom:4 }}>Unit Cost (₹)</div>
                      <input style={iS} type="number" value={newPO.unitCost} onChange={e=>setNewPO(p=>({...p,unitCost:e.target.value}))} placeholder="₹"/>
                    </div>
                    <div>
                      <div style={{ fontSize:11, color:"#7a5c3a", fontWeight:700, textTransform:"uppercase", marginBottom:4 }}>Supplier</div>
                      <input style={iS} value={newPO.supplier} onChange={e=>setNewPO(p=>({...p,supplier:e.target.value}))} placeholder="Supplier"/>
                    </div>
                    <div>
                      <div style={{ fontSize:11, color:"#7a5c3a", fontWeight:700, textTransform:"uppercase", marginBottom:4 }}>Date</div>
                      <input style={iS} type="date" value={newPO.date} onChange={e=>setNewPO(p=>({...p,date:e.target.value}))}/>
                    </div>
                  </div>
                  <input style={{ ...iS, marginTop:8, marginBottom:10 }} value={newPO.invoiceNo} onChange={e=>setNewPO(p=>({...p,invoiceNo:e.target.value}))} placeholder="Invoice / PO number"/>
                  {newPO.medicineId && newPO.qty && <div style={{ background:"#bbdefb", borderRadius:4, padding:"8px 12px", fontFamily:"'Crimson Text',serif", fontSize:14, color:"#1565c0", marginBottom:10 }}>Order Total: <strong>₹{((parseInt(newPO.qty)||0)*(parseFloat(newPO.unitCost)||0)).toLocaleString("en-IN")}</strong></div>}
                  <div style={{ display:"flex", gap:8 }}>
                    <button onClick={savePO} style={{ padding:"7px 18px", background:"#1565c0", color:"white", border:"none", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:14 }}>Place Order</button>
                    <button onClick={()=>setShowAddPO(false)} style={{ padding:"7px 13px", background:"transparent", color:"#1565c0", border:"1.5px solid #1565c0", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:14 }}>Cancel</button>
                  </div>
                </div>
              )}

              <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}><div style={{ background: "#fffdf7", border: "1px solid #e2c9a0", borderRadius: 8, overflow: "hidden", minWidth: 680 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead><tr>{["PO ID","Date","Medicine","Qty","Unit Cost","Total","Supplier","Invoice","Status",""].map(h=><th key={h} style={{ padding:"9px 10px", background:"#e3f2fd", color:"#1565c0", fontSize:11, fontWeight:700, textAlign:"left", borderBottom:"2px solid #90caf9" }}>{h}</th>)}</tr></thead>
                  <tbody>
                    {purchases.map((p,i)=>(
                      <tr key={p.id} style={{ background:i%2===0?"#fffdf7":"#fdf8f0" }}>
                        <td style={{ padding:"8px 10px" }}><span style={{ background:"#e3f2fd", color:"#1565c0", borderRadius:10, padding:"1px 7px", fontSize:11 }}>{p.id}</span></td>
                        <td style={{ padding:"8px 10px", color:"#7a5c3a", fontSize:12 }}>{p.date}</td>
                        <td style={{ padding:"8px 10px", fontWeight:700 }}>{p.medicineName}</td>
                        <td style={{ padding:"8px 10px" }}>{p.qty}</td>
                        <td style={{ padding:"8px 10px" }}>₹{p.unitCost}</td>
                        <td style={{ padding:"8px 10px", fontWeight:700, color:"#1565c0" }}>₹{p.total.toLocaleString("en-IN")}</td>
                        <td style={{ padding:"8px 10px", color:"#5c3317", fontSize:12 }}>{p.supplier}</td>
                        <td style={{ padding:"8px 10px", color:"#7a5c3a", fontSize:11 }}>{p.invoiceNo}</td>
                        <td style={{ padding:"8px 10px" }}>
                          <span style={{ background: p.status==="Received"?"#e8f5e9":p.status==="Ordered"?"#fff8e1":"#e3f2fd", color: p.status==="Received"?"#1b5e20":p.status==="Ordered"?"#f57f17":"#1565c0", borderRadius:10, padding:"2px 8px", fontSize:11, fontWeight:700 }}>{p.status}</span>
                        </td>
                        <td style={{ padding:"8px 8px" }}>
                          {p.status!=="Received" && <button onClick={()=>receivePO(p)} style={{ padding:"4px 10px", background:"#1b5e20", color:"white", border:"none", borderRadius:3, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:12 }}>✓ Receive</button>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div></div>
            </div>
          )}

          {/* ════ ALERTS & REORDER ════ */}
          {activeTab==="alerts" && (
            <div>
              {critical.length > 0 && (
                <div style={{ marginBottom:20 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12, padding:"10px 16px", background:"#c62828", borderRadius:8 }}>
                    <span style={{ fontSize:20 }}>🚨</span>
                    <div style={{ fontFamily:"'Playfair Display',serif", fontSize:16, fontWeight:700, color:"white" }}>Out of Stock — Immediate Action Required</div>
                    <span style={{ marginLeft:"auto", background:"white", color:"#c62828", borderRadius:10, padding:"2px 10px", fontSize:13, fontWeight:700 }}>{critical.length} items</span>
                  </div>
                  {critical.map(s=>(
                    <div key={s.id} style={{ background:"#ffebee", border:"1.5px solid #ef9a9a", borderRadius:8, padding:"14px 18px", marginBottom:10, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
                      <div>
                        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:16, fontWeight:700, color:"#c62828" }}>{s.name}</div>
                        <div style={{ fontFamily:"'Crimson Text',serif", fontSize:13, color:"#7a5c3a", marginTop:3 }}>
                          {s.category} · Supplier: <strong>{s.supplier}</strong> · Reorder Qty: <strong>{s.reorderQty} {s.unit}</strong>
                        </div>
                      </div>
                      <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                        <div style={{ textAlign:"right" }}>
                          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:700, color:"#c62828" }}>0</div>
                          <div style={{ fontFamily:"'Crimson Text',serif", fontSize:11, color:"#7a5c3a" }}>Current Stock</div>
                        </div>
                        <button onClick={()=>{setNewPO({medicineId:s.id,qty:s.reorderQty,unitCost:s.costPrice,supplier:s.supplier,invoiceNo:"",date:new Date().toISOString().split("T")[0]});setActiveTab("purchases");setShowAddPO(true);}}
                          style={{ padding:"8px 16px", background:"#1565c0", color:"white", border:"none", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:13, whiteSpace:"nowrap" }}>🛒 Order Now</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {low.length > 0 && (
                <div style={{ marginBottom:20 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12, padding:"10px 16px", background:"#f57f17", borderRadius:8 }}>
                    <span style={{ fontSize:20 }}>⚠</span>
                    <div style={{ fontFamily:"'Playfair Display',serif", fontSize:16, fontWeight:700, color:"white" }}>Low Stock — Purchase Required Soon</div>
                    <span style={{ marginLeft:"auto", background:"white", color:"#f57f17", borderRadius:10, padding:"2px 10px", fontSize:13, fontWeight:700 }}>{low.length} items</span>
                  </div>
                  {low.map(s=>{
                    const pct = Math.round((s.currentStock/s.minStock)*100);
                    return (
                      <div key={s.id} style={{ background:"#fff8e1", border:"1.5px solid #ffcc02", borderRadius:8, padding:"14px 18px", marginBottom:10 }}>
                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:10 }}>
                          <div style={{ flex:1 }}>
                            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:"#e65100" }}>{s.name}</div>
                            <div style={{ fontFamily:"'Crimson Text',serif", fontSize:13, color:"#7a5c3a", marginTop:3 }}>
                              {s.category} · Supplier: <strong>{s.supplier}</strong>
                            </div>
                            <div style={{ marginTop:10 }}>
                              <div style={{ display:"flex", justifyContent:"space-between", fontFamily:"'Crimson Text',serif", fontSize:12, color:"#7a5c3a", marginBottom:4 }}>
                                <span>Stock: {s.currentStock} / Min: {s.minStock} {s.unit}</span>
                                <span style={{ color: pct<50?"#c62828":"#f57f17", fontWeight:700 }}>{pct}% of minimum</span>
                              </div>
                              <div style={{ height:8, background:"#ffe082", borderRadius:4, overflow:"hidden" }}>
                                <div style={{ width:`${pct}%`, height:"100%", background: pct<50?"#c62828":"#f57f17", borderRadius:4 }}/>
                              </div>
                            </div>
                          </div>
                          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                            <div style={{ textAlign:"center" }}>
                              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, color:"#e65100" }}>{s.reorderQty}</div>
                              <div style={{ fontFamily:"'Crimson Text',serif", fontSize:11, color:"#7a5c3a" }}>Suggested Order</div>
                            </div>
                            <button onClick={()=>{setNewPO({medicineId:s.id,qty:s.reorderQty,unitCost:s.costPrice,supplier:s.supplier,invoiceNo:"",date:new Date().toISOString().split("T")[0]});setActiveTab("purchases");setShowAddPO(true);}}
                              style={{ padding:"7px 14px", background:"#1565c0", color:"white", border:"none", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:13, whiteSpace:"nowrap" }}>🛒 Order</button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Reorder summary table */}
              <div style={{ background: "#fffdf7", border: "1px solid #e2c9a0", borderRadius: 8, padding: 16 }}>
                <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 15, fontWeight: 700, color: "#3b1f0a", marginBottom: 12 }}>📋 Complete Reorder Requirement Summary</div>
                <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}><table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 640 }}>
                  <thead><tr>{["Medicine","Category","Current","Min","Shortfall","Reorder Qty","Supplier","Est. Cost","Action"].map(h=><th key={h} style={{ padding:"8px 10px", background:"#fdf3e3", color:"#5c3317", fontSize:11, fontWeight:700, textAlign:"left", borderBottom:"1px solid #e2c9a0" }}>{h}</th>)}</tr></thead>
                  <tbody>
                    {[...critical,...low].map((s,i)=>{
                      const shortfall = Math.max(0, s.minStock - s.currentStock);
                      const estCost = s.reorderQty * s.costPrice;
                      return (
                        <tr key={s.id} style={{ background: s.currentStock===0?"#fff5f5":i%2===0?"#fffdf7":"#fdf8f0" }}>
                          <td style={{ padding:"8px 10px", fontWeight:700 }}>{s.name}</td>
                          <td style={{ padding:"8px 10px", color:"#5c3317" }}>{s.category}</td>
                          <td style={{ padding:"8px 10px", fontWeight:700, color: s.currentStock===0?"#c62828":"#f57f17" }}>{s.currentStock}</td>
                          <td style={{ padding:"8px 10px", color:"#7a5c3a" }}>{s.minStock}</td>
                          <td style={{ padding:"8px 10px", color:"#c62828", fontWeight:700 }}>{shortfall}</td>
                          <td style={{ padding:"8px 10px", fontWeight:700, color:"#1565c0" }}>{s.reorderQty}</td>
                          <td style={{ padding:"8px 10px", color:"#7a5c3a", fontSize:12 }}>{s.supplier}</td>
                          <td style={{ padding:"8px 10px", fontWeight:700 }}>₹{estCost.toLocaleString("en-IN")}</td>
                          <td style={{ padding:"8px 8px" }}>
                            <button onClick={()=>{setNewPO({medicineId:s.id,qty:s.reorderQty,unitCost:s.costPrice,supplier:s.supplier,invoiceNo:"",date:new Date().toISOString().split("T")[0]});setActiveTab("purchases");setShowAddPO(true);}}
                              style={{ padding:"4px 10px", background:"#1565c0", color:"white", border:"none", borderRadius:3, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:12 }}>Order</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table></div>
                <div style={{ marginTop:12, display:"flex", justifyContent:"flex-end", borderTop:"1px solid #e2c9a0", paddingTop:10 }}>
                  <div style={{ background:"#e3f2fd", borderRadius:6, padding:"8px 16px", fontFamily:"'Crimson Text',serif", fontSize:14, color:"#1565c0" }}>
                    Total Estimated Reorder Cost: <strong style={{ fontSize:16 }}>₹{[...critical,...low].reduce((a,s)=>a+s.reorderQty*s.costPrice,0).toLocaleString("en-IN")}</strong>
                  </div>
                </div>
              </div>

              {critical.length === 0 && low.length === 0 && (
                <div style={{ textAlign:"center", padding:60, color:"#7a5c3a", fontFamily:"'Crimson Text',serif", fontSize:18 }}>
                  ✅ All medicines are adequately stocked. No reorder needed at this time.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function EditStockRow({ med, onSave, onCancel, iS }) {
  const [val, setVal] = useState({ ...med, costPrice:String(med.costPrice), sellingPrice:String(med.sellingPrice), currentStock:String(med.currentStock), minStock:String(med.minStock), reorderQty:String(med.reorderQty) });
  return (
    <div>
      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:13, fontWeight:700, color:"#1b5e20", marginBottom:10 }}>✏ Edit Medicine: {med.name}</div>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr", gap:8, marginBottom:8 }}>
        <input style={iS} value={val.name} onChange={e=>setVal(v=>({...v,name:e.target.value}))} placeholder="Medicine name"/>
        <input style={iS} value={val.currentStock} onChange={e=>setVal(v=>({...v,currentStock:e.target.value}))} placeholder="Stock" type="number"/>
        <input style={iS} value={val.minStock} onChange={e=>setVal(v=>({...v,minStock:e.target.value}))} placeholder="Min Stock" type="number"/>
        <input style={iS} value={val.costPrice} onChange={e=>setVal(v=>({...v,costPrice:e.target.value}))} placeholder="Cost ₹" type="number"/>
        <input style={iS} value={val.sellingPrice} onChange={e=>setVal(v=>({...v,sellingPrice:e.target.value}))} placeholder="MRP ₹" type="number"/>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:8, marginBottom:10 }}>
        <input style={iS} value={val.supplier} onChange={e=>setVal(v=>({...v,supplier:e.target.value}))} placeholder="Supplier"/>
        <input style={iS} value={val.reorderQty} onChange={e=>setVal(v=>({...v,reorderQty:e.target.value}))} placeholder="Reorder Qty" type="number"/>
        <input style={iS} type="date" value={val.expiryDate} onChange={e=>setVal(v=>({...v,expiryDate:e.target.value}))}/>
      </div>
      <div style={{ display:"flex", gap:8 }}>
        <button onClick={()=>onSave(val)} style={{ padding:"6px 16px", background:"#1b5e20", color:"white", border:"none", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:13 }}>Save</button>
        <button onClick={onCancel} style={{ padding:"6px 12px", background:"transparent", color:"#1b5e20", border:"1.5px solid #1b5e20", borderRadius:4, cursor:"pointer", fontFamily:"'Crimson Text',serif", fontSize:13 }}>Cancel</button>
      </div>
    </div>
  );
}


// ─── PDF EXPORT ───────────────────────────────────────────────────────────────

export default PharmacyModule;

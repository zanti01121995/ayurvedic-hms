import { useState } from "react";

function AIAssistant({ onClose, currentPatient }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Namaste 🙏 I am **Dhanvantari AI** — your Ayurvedic clinical assistant.\n\nI can help you with:\n- **Diagnosis** — differential diagnosis based on symptoms & dosha\n- **Treatment plans** — herb selection, therapy sequencing, Panchakarma protocols\n- **Drug interactions** — classical Ayurvedic herb combinations\n- **Pathya-Apathya** — dietary & lifestyle advice per condition\n- **Dosha analysis** — Prakriti/Vikriti assessment guidance\n- **Case discussions** — second opinion on complex cases${currentPatient ? `\n\nI can see you have **${currentPatient.name}** open (${currentPatient.prakriti || "Prakriti unknown"} Prakriti${currentPatient.diagnosis ? `, ${currentPatient.diagnosis}` : ""}). Ask me anything about this case.` : "\n\nHow can I assist you today?"}`
    }
  ]);
  const [input,     setInput]     = useState("");
  const [loading,   setLoading]   = useState(false);
  const [copyIdx,   setCopyIdx]   = useState(null);
  const [activeCtx, setActiveCtx] = useState(!!currentPatient);

  const systemPrompt = `You are Dhanvantari AI, an expert Ayurvedic physician assistant embedded in a hospital management system. You assist qualified Ayurvedic doctors (Vaidyas) with clinical decision support.

Your expertise covers:
- Classical Ayurvedic texts: Charaka Samhita, Sushruta Samhita, Ashtanga Hridayam
- All 8 branches of Ayurveda (Ashtanga Ayurveda)
- Panchakarma protocols and classical Shodhana procedures
- Herbal pharmacology (Dravyaguna) — herbs, minerals, classical formulations
- Pathya-Apathya (dietetics and lifestyle per condition)
- Dosha theory, Prakriti/Vikriti assessment
- Modern integrative approaches

Guidelines:
- Respond as a knowledgeable clinical colleague
- Use Ayurvedic terminology with modern equivalents in parentheses
- Structure treatment plans: Nidana Parivarjana → Shodhana → Shamana → Rasayana → Pathya
- Always mention contraindications and precautions
- Use **bold** for medicine names, therapy names, and key clinical terms
- Format with clear sections, bullet points and numbered steps when needed

${activeCtx && currentPatient ? `CURRENT PATIENT CONTEXT:
- Name: ${currentPatient.name}
- Age/Gender: ${currentPatient.age || "Unknown"} / ${currentPatient.gender || "Unknown"}
- Prakriti: ${currentPatient.prakriti || "Not assessed"}
- Vikriti: ${currentPatient.vikriti || "Not assessed"}
- Diagnosis: ${currentPatient.diagnosis || "Pending"}
- Symptoms: ${(currentPatient.symptoms||[]).join(", ") || "None recorded"}
- Current Therapies: ${(currentPatient.therapies||[]).join(", ") || "None"}
- Current Medications: ${(currentPatient.prescriptions||[]).map(p=>p.herb).join(", ") || "None"}
Use this patient context to provide personalized clinical suggestions.` : "No patient context loaded. Provide general Ayurvedic clinical guidance."}`;

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const userMsg = { role:"user", content:text };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput("");
    setLoading(true);
    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:1500,
          system: systemPrompt,
          messages: newMsgs.map(m=>({ role:m.role, content:m.content })),
        }),
      });
      const data = await resp.json();
      const reply = data.content?.map(b=>b.text||"").join("") || "Unable to generate response. Please try again.";
      setMessages(prev=>[...prev,{ role:"assistant", content:reply }]);
    } catch(e) {
      setMessages(prev=>[...prev,{ role:"assistant", content:"⚠ Connection error. Please check your network and try again." }]);
    }
    setLoading(false);
  };

  const copyMsg = (text,idx) => {
    navigator.clipboard.writeText(text).then(()=>{ setCopyIdx(idx); setTimeout(()=>setCopyIdx(null),2000); });
  };

  const quickPrompts = currentPatient ? [
    `Suggest full treatment plan for ${currentPatient.name}`,
    `Best Panchakarma for ${currentPatient.diagnosis || "this condition"}`,
    `Pathya-Apathya for ${currentPatient.diagnosis || "this patient"}`,
    `Any herb contraindications to check?`,
    `Rasayana protocol for this case`,
    `Dosha-specific diet advice`,
  ] : [
    "Treatment plan for Vataja Jwara",
    "Panchakarma protocol for Sandhivata",
    "Pathya-Apathya for Madhumeha",
    "Drug interaction: Ashwagandha + Brahmi",
    "Shirodhara vs Nasya — when to choose?",
    "Rasayana protocol for immunity",
  ];

  const renderMarkdown = (text) => {
    return text.split("\n").map((line, i) => {
      const html = line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>");
      if (line.trim().startsWith("- ") || line.trim().startsWith("• "))
        return <div key={i} style={{ display:"flex",gap:8,marginBottom:3 }}><span style={{ color:"#c9a97a",flexShrink:0 }}>•</span><span dangerouslySetInnerHTML={{ __html:html.replace(/^[-•]\s/,"") }}/></div>;
      if (line.startsWith("## ")) return <div key={i} style={{ fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:"#3b1f0a",marginTop:10,marginBottom:4 }} dangerouslySetInnerHTML={{ __html:html.replace("## ","") }}/>;
      if (line.startsWith("# "))  return <div key={i} style={{ fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:"#3b1f0a",marginTop:10,marginBottom:5 }} dangerouslySetInnerHTML={{ __html:html.replace("# ","") }}/>;
      if (/^\d+\.\s/.test(line.trim())) {
        const num = line.match(/^(\d+)\./)[1];
        return <div key={i} style={{ display:"flex",gap:8,marginBottom:3 }}><span style={{ color:"#5c3317",fontWeight:700,flexShrink:0,minWidth:18 }}>{num}.</span><span dangerouslySetInnerHTML={{ __html:html.replace(/^\d+\.\s/,"") }}/></div>;
      }
      if (line.trim()==="---") return <hr key={i} style={{ border:"none",borderTop:"1px solid #e2c9a0",margin:"8px 0" }}/>;
      if (!line.trim()) return <div key={i} style={{ height:6 }}/>;
      return <div key={i} style={{ marginBottom:2 }} dangerouslySetInnerHTML={{ __html:html }}/>;
    });
  };

  return (
    <div style={{ position:"fixed",inset:0,background:"rgba(10,4,1,0.78)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:16 }}>
      <div className="ai-modal-inner" style={{ background:"#fdf8f0",borderRadius:14,width:"100%",maxWidth:880,height:"90vh",display:"flex",flexDirection:"column",boxShadow:"0 28px 80px rgba(10,4,1,0.55)",border:"1.5px solid #c9a97a",overflow:"hidden" }}>

        {/* Header */}
        <div style={{ background:"linear-gradient(135deg,#1a0a00,#3b1f0a,#5c2d0e)",padding:"14px 20px",display:"flex",alignItems:"center",gap:12,flexShrink:0 }}>
          <div style={{ width:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,#c9a97a,#f5d99a)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0,boxShadow:"0 0 0 3px rgba(201,169,122,0.25)" }}>🏺</div>
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:"'Playfair Display',serif",fontSize:17,fontWeight:700,color:"#fdf3e3" }}>Dhanvantari AI</div>
            <div style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#c9a97a",marginTop:1 }}>Ayurvedic Clinical Assistant · Powered by Claude</div>
          </div>
          {currentPatient && (
            <button onClick={()=>setActiveCtx(c=>!c)}
              style={{ padding:"5px 13px",background:activeCtx?"rgba(201,169,122,0.22)":"transparent",border:"1px solid rgba(201,169,122,0.4)",borderRadius:20,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:13,color:activeCtx?"#f5d99a":"#c9a97a",display:"flex",alignItems:"center",gap:6 }}>
              <span style={{ fontSize:10 }}>{activeCtx?"●":"○"}</span>
              <span>{currentPatient.name}</span>
            </button>
          )}
          <div style={{ display:"flex",alignItems:"center",gap:5 }}>
            <div style={{ width:7,height:7,borderRadius:"50%",background:"#4caf50",animation:"aipulse 2s infinite" }}/>
            <span style={{ fontFamily:"'Crimson Text',serif",fontSize:12,color:"#c9a97a" }}>Online</span>
          </div>
          <button onClick={onClose} style={{ background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.2)",color:"#fdf3e3",fontSize:19,width:30,height:30,borderRadius:"50%",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>×</button>
        </div>

        {/* Patient context banner */}
        {currentPatient && activeCtx && (
          <div style={{ background:"linear-gradient(90deg,#f5ead8,#fdf3e3)",borderBottom:"1px solid #e2c9a0",padding:"7px 20px",display:"flex",gap:18,flexWrap:"wrap",flexShrink:0,alignItems:"center" }}>
            <span style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#5c3317" }}>📋 <strong>{currentPatient.name}</strong></span>
            {currentPatient.age && <span style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#5c3317" }}>🧑 {currentPatient.age}/{currentPatient.gender}</span>}
            {currentPatient.prakriti && <span style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#5c3317" }}>⚖ <strong>{currentPatient.prakriti}</strong> Prakriti</span>}
            {currentPatient.vikriti && <span style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#c0392b" }}>⚡ <strong>{currentPatient.vikriti}</strong> Vikriti</span>}
            {currentPatient.diagnosis && <span style={{ fontFamily:"'Crimson Text',serif",fontSize:13,color:"#5c3317",fontStyle:"italic" }}>🔍 {currentPatient.diagnosis}</span>}
          </div>
        )}

        {/* Messages */}
        <div style={{ flex:1,overflow:"auto",padding:"16px 20px",display:"flex",flexDirection:"column",gap:12 }}>
          {messages.map((msg,idx)=>(
            <div key={idx} style={{ display:"flex",gap:9,alignItems:"flex-start",flexDirection:msg.role==="user"?"row-reverse":"row" }}>
              <div style={{ width:32,height:32,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,
                background:msg.role==="assistant"?"linear-gradient(135deg,#c9a97a,#f5d99a)":"linear-gradient(135deg,#5c3317,#7a4520)",
                color:msg.role==="assistant"?"#3b1f0a":"#fdf3e3" }}>
                {msg.role==="assistant"?"🏺":"👤"}
              </div>
              <div style={{ maxWidth:"80%",position:"relative" }}>
                <div style={{ background:msg.role==="assistant"?"#fffdf7":"#5c3317",color:msg.role==="assistant"?"#2d1a0e":"#fdf3e3",
                  borderRadius:msg.role==="assistant"?"3px 12px 12px 12px":"12px 3px 12px 12px",
                  padding:"11px 14px",border:msg.role==="assistant"?"1px solid #e2c9a0":"none",
                  fontFamily:"'Crimson Text',serif",fontSize:15,lineHeight:1.6,
                  boxShadow:msg.role==="assistant"?"0 1px 6px rgba(0,0,0,0.06)":"0 1px 6px rgba(0,0,0,0.15)" }}>
                  {msg.role==="assistant"?renderMarkdown(msg.content):msg.content}
                </div>
                {msg.role==="assistant"&&(
                  <button onClick={()=>copyMsg(msg.content,idx)}
                    style={{ position:"absolute",top:4,right:-26,background:"transparent",border:"none",cursor:"pointer",fontSize:13,color:copyIdx===idx?"#2e7d32":"#b0a090",opacity:.7 }}
                    title="Copy">
                    {copyIdx===idx?"✓":"⎘"}
                  </button>
                )}
              </div>
            </div>
          ))}

          {loading&&(
            <div style={{ display:"flex",gap:9,alignItems:"flex-start" }}>
              <div style={{ width:32,height:32,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,background:"linear-gradient(135deg,#c9a97a,#f5d99a)",color:"#3b1f0a" }}>🏺</div>
              <div style={{ background:"#fffdf7",border:"1px solid #e2c9a0",borderRadius:"3px 12px 12px 12px",padding:"13px 16px",display:"flex",gap:4,alignItems:"center" }}>
                {[0,1,2].map(i=><div key={i} style={{ width:7,height:7,borderRadius:"50%",background:"#c9a97a",animation:`aidot 1.2s ${i*0.2}s infinite` }}/>)}
              </div>
            </div>
          )}
          <div ref={el=>{ if(el)el.scrollIntoView({behavior:"smooth"}); }}/>
        </div>

        {/* Quick Prompts */}
        <div style={{ padding:"9px 20px 0",borderTop:"1px solid #e2c9a0",flexShrink:0 }}>
          <div style={{ fontFamily:"'Crimson Text',serif",fontSize:11,textTransform:"uppercase",letterSpacing:".08em",color:"#7a5c3a",marginBottom:6,fontWeight:700 }}>Quick Questions</div>
          <div style={{ display:"flex",gap:6,flexWrap:"wrap",paddingBottom:9 }}>
            {quickPrompts.map((p,i)=>(
              <button key={i} onClick={()=>setInput(p)} disabled={loading}
                style={{ padding:"4px 11px",background:"#f5ead8",color:"#5c3317",border:"1px solid #c9a97a",borderRadius:20,cursor:"pointer",fontFamily:"'Crimson Text',serif",fontSize:12,transition:"background .15s",opacity:loading?.6:1 }}
                onMouseEnter={e=>e.currentTarget.style.background="#ede0c8"}
                onMouseLeave={e=>e.currentTarget.style.background="#f5ead8"}>
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div style={{ padding:"10px 20px 14px",borderTop:"1px solid #e2c9a0",display:"flex",gap:9,alignItems:"flex-end",flexShrink:0,background:"#fdf8f0" }}>
          <div style={{ flex:1 }}>
            <textarea value={input} onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>{ if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage();} }}
              placeholder="Ask about diagnosis, treatment protocols, herbs, therapies, drug interactions… (Enter to send)"
              disabled={loading} rows={2}
              style={{ width:"100%",padding:"9px 13px",border:"1.5px solid #c9a97a",borderRadius:8,fontFamily:"'Crimson Text',serif",fontSize:15,color:"#2d1a0e",background:"#fffdf7",resize:"none",outline:"none",lineHeight:1.5 }}
              onFocus={e=>e.target.style.borderColor="#5c3317"}
              onBlur={e=>e.target.style.borderColor="#c9a97a"}
            />
          </div>
          <button onClick={sendMessage} disabled={loading||!input.trim()}
            style={{ padding:"10px 18px",background:loading||!input.trim()?"#c9a97a":"#5c3317",color:"#fdf3e3",border:"none",borderRadius:8,cursor:loading||!input.trim()?"not-allowed":"pointer",fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:600,flexShrink:0,height:50 }}>
            {loading?"…":"Send ↑"}
          </button>
        </div>

        {/* Disclaimer */}
        <div style={{ padding:"5px 20px 9px",background:"#fdf8f0",flexShrink:0 }}>
          <div style={{ fontFamily:"'Crimson Text',serif",fontSize:11,color:"#7a5c3a",textAlign:"center",fontStyle:"italic" }}>
            🔒 AI suggestions are for clinical decision support only. All treatment decisions must be made by a qualified Vaidya.
          </div>
        </div>
      </div>
      <style>{`
        @keyframes aipulse{0%,100%{opacity:1}50%{opacity:.3}}
        @keyframes aidot{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-6px)}}
      `}</style>
    </div>
  );
}




export default AIAssistant;

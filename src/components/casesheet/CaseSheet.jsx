import { useApp } from "../../context/AppContext";

const NADI_OPTS    = ["Vata (Thin, fast, irregular)","Pitta (Sharp, bounding)","Kapha (Slow, steady, full)","Vata-Pitta","Pitta-Kapha","Vata-Kapha","Tridosha"];
const MUTRA_OPTS   = ["Normal (Prakruta)","Excessive (Prabhuta)","Scanty (Alpa)","Burning (Daha)","Dark/Discoloured","Frothy","Normal with sediment"];
const MALA_OPTS    = ["Normal","Constipated (Vibandha)","Loose (Atisara)","Mucoid","Frothy","Hard & dry","Undigested food"];
const JIHVA_OPTS   = ["Clean & pink (Normal)","Dry & cracked (Vata)","Red & inflamed (Pitta)","White coated (Kapha)","Black patches","Pale (Anaemia)","Coated (Ama)"];
const SHABDA_OPTS  = ["Clear & resonant (Normal)","Hoarse (Vata)","Sharp, high-pitched (Pitta)","Low, heavy (Kapha)","Nasal","Weak"];
const SPARSHA_OPTS = ["Normal","Dry & rough (Vata)","Warm & oily (Pitta)","Cool & damp (Kapha)","Oedematous","Rough & scaly","Clammy"];
const DRIK_OPTS    = ["Normal","Dry & lusterless (Vata)","Red & inflamed (Pitta)","Moist & watery (Kapha)","Yellowish (Jaundice)","Pale conjunctiva","Sunken"];
const AKRITI_OPTS  = ["Lean & thin (Vata)","Medium & muscular (Pitta)","Heavy & well-built (Kapha)","Emaciated","Obese","Normal"];
const SARA_OPTS    = ["Pravara (Excellent)","Madhyama (Medium)","Avara (Poor)","Rasa Sara","Rakta Sara","Mamsa Sara","Meda Sara","Asthi Sara","Majja Sara","Shukra Sara"];
const SATMYA_OPTS  = ["Ekadesha (Single substance)","Sarvarasa (All tastes)","Madhyama (Medium range)"];
const SATVA_OPTS   = ["Pravara Satva (Strong mind)","Madhyama Satva (Average)","Avara Satva (Weak mind)"];
const AHARA_OPTS   = ["Pravara (Strong digestion)","Madhyama (Average)","Avara (Weak digestion)"];
const VYAYAMA_OPTS = ["Pravara (High tolerance)","Madhyama (Average)","Avara (Low tolerance)","Sedentary","Light (Manda)","Moderate (Madhyama)","Active (Pravara)","Athlete"];
const VAYA_OPTS    = ["Bala (0-16 yrs)","Madhya (17-60 yrs)","Vriddha (61+ yrs)"];
const SAMHANA_OPTS = ["Pravara (Well-built)","Madhyama (Average)","Avara (Poorly built)"];
const DHATU_OPTS   = ["Normal (Prakruta)","Deficient (Kshaya)","Excess (Vriddhi)","Not assessed"];
const SROTAS_OPTS  = ["Normal","Sanga (Obstruction)","Atipravritti (Excess flow)","Vimarga (Abnormal path)","Sira granthi (Dilatation)","Not assessed"];

const VATA_FEATURES  = ["Thin body","Dry skin","Variable appetite","Light sleep","Quick mind","Irregular bowel","Cold sensitivity","Talks fast"];
const PITTA_FEATURES = ["Medium body","Oily skin","Strong appetite","Short sleep","Sharp intellect","Regular loose stool","Heat intolerance","Inflammatory tendency"];
const KAPHA_FEATURES = ["Heavy body","Moist skin","Low appetite","Deep long sleep","Calm nature","Sluggish bowel","Cold & damp climate intolerance","Slow metabolism"];

function SI({ label, field, ph, type = "text", opts, cs, upd }) {
  return (
    <div className="field" style={{ marginBottom: 14 }}>
      <label className="label">{label}</label>
      {opts ? (
        <select className="select" value={(cs[field] === null || cs[field] === undefined) ? "" : String(cs[field])} onChange={e => upd(field, e.target.value)}>
          <option value="">Select</option>
          {opts.map(o => <option key={o}>{o}</option>)}
        </select>
      ) : type === "textarea" ? (
        <textarea className="textarea" rows={2} value={(cs[field] === null || cs[field] === undefined) ? "" : String(cs[field])} onChange={e => upd(field, e.target.value)} placeholder={ph || ""} />
      ) : (
        <input className="input" type={type} value={(cs[field] === null || cs[field] === undefined) ? "" : String(cs[field])} onChange={e => upd(field, e.target.value)} placeholder={ph || ""} />
      )}
    </div>
  );
}

function ScoreBar({ label, field, color, cs, upd }) {
  const v = parseInt(cs[field]) || 0;  // null-safe via parseInt
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <label className="label" style={{ marginBottom: 0 }}>{label}</label>
        <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 700, color }}>{v}/10</span>
      </div>
      <input type="range" min="0" max="10" value={v} onChange={e => upd(field, e.target.value)}
        style={{ width: "100%", accentColor: color, height: 6, cursor: "pointer" }} />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#7a5c3a", fontFamily: "'Crimson Text',serif", marginTop: 2 }}>
        <span>Minimal</span><span>Moderate</span><span>Dominant</span>
      </div>
    </div>
  );
}

const SecTitle = ({ icon, title, sub }) => (
  <div style={{ background: "linear-gradient(90deg,#5c3317,#7a4520)", color: "#fdf3e3", padding: "8px 14px", borderRadius: 4, marginBottom: 14, fontFamily: "'Playfair Display',serif", fontSize: 14, fontWeight: 700 }}>
    {icon} {title}{sub && <span style={{ fontSize: 13, fontWeight: 400, marginLeft: 6, opacity: 0.85 }}>({sub})</span>}
  </div>
);

export default function CaseSheet() {
  const { form, setForm } = useApp();
  const cs = form.caseSheet || {};

  const upd = (field, val) =>
    setForm(f => ({ ...f, caseSheet: { ...(f.caseSheet || {}), [field]: val } }));

  const toggleFeature = (stateField, val) => {
    const raw = (cs[stateField] === null || cs[stateField] === undefined) ? "" : String(cs[stateField]);
    const cur = raw.split(",").filter(Boolean);
    const next = cur.includes(val) ? cur.filter(x => x !== val) : [...cur, val];
    upd(stateField, next.join(","));
  };

  const hasDoshaData = parseInt(cs.vataScore) || parseInt(cs.pittaScore) || parseInt(cs.kaphaScore);

  return (
    <div>
      {/* ── Ashtavidha Pariksha ── */}
      <div className="card" style={{ marginBottom: 18 }}>
        <SecTitle icon="⊕" title="Ashtavidha Pariksha" sub="Eight-fold Examination" />
        <div className="cs-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
          <div>
            <div style={{ fontFamily: "'Crimson Text',serif", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".07em", color: "#7a5c3a", marginBottom: 10, borderBottom: "1px solid #e2c9a0", paddingBottom: 4 }}>Primary Findings</div>
            <SI label="1. Nadi (Pulse)" field="nadi" opts={NADI_OPTS} cs={cs} upd={upd} />
            <SI label="Nadi Details / Notes" field="nadiDetails" ph="Rate, rhythm, character…" type="textarea" cs={cs} upd={upd} />
            <SI label="2. Mutra (Urine)" field="mutra" opts={MUTRA_OPTS} cs={cs} upd={upd} />
            <SI label="Mutra Details" field="mutraDetails" ph="Colour, frequency…" cs={cs} upd={upd} />
            <SI label="3. Mala (Stool)" field="mala" opts={MALA_OPTS} cs={cs} upd={upd} />
            <SI label="Mala Details" field="malaDetails" ph="Frequency, consistency…" cs={cs} upd={upd} />
            <SI label="4. Jihva (Tongue)" field="jihva" opts={JIHVA_OPTS} cs={cs} upd={upd} />
            <SI label="Jihva Details" field="jihvaDetails" ph="Coating, colour, shape…" cs={cs} upd={upd} />
          </div>
          <div>
            <div style={{ fontFamily: "'Crimson Text',serif", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".07em", color: "#7a5c3a", marginBottom: 10, borderBottom: "1px solid #e2c9a0", paddingBottom: 4 }}>Secondary Findings</div>
            <SI label="5. Shabda (Voice)" field="shabda" opts={SHABDA_OPTS} cs={cs} upd={upd} />
            <SI label="6. Sparsha (Skin)" field="sparsha" opts={SPARSHA_OPTS} cs={cs} upd={upd} />
            <SI label="7. Drik (Eyes)" field="drik" opts={DRIK_OPTS} cs={cs} upd={upd} />
            <SI label="8. Akriti (Build)" field="akriti" opts={AKRITI_OPTS} cs={cs} upd={upd} />
          </div>
        </div>
      </div>

      {/* ── Dashavidha Pariksha ── */}
      <div className="card" style={{ marginBottom: 18 }}>
        <SecTitle icon="◈" title="Dashavidha Pariksha" sub="Ten-fold Examination" />
        <div className="cs-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
          <div>
            <SI label="1. Prakriti" field="prakritiDasha" opts={["Vata Prakriti","Pitta Prakriti","Kapha Prakriti","Vata-Pitta","Pitta-Kapha","Vata-Kapha","Sama (Balanced)"]} cs={cs} upd={upd} />
            <SI label="2. Vikriti" field="vikritiDasha" opts={["Vata Vikriti","Pitta Vikriti","Kapha Vikriti","Vata-Pitta","Pitta-Kapha","Vata-Kapha","Tridosha"]} cs={cs} upd={upd} />
            <SI label="3. Sara (Tissue Quality)" field="sara" opts={SARA_OPTS} cs={cs} upd={upd} />
            <SI label="4. Samhanana (Compactness)" field="samhanana" opts={SAMHANA_OPTS} cs={cs} upd={upd} />
            <SI label="5. Pramana (Measurements)" field="pramana" ph="Height, weight, span…" cs={cs} upd={upd} />
          </div>
          <div>
            <SI label="6. Satmya (Adaptability)" field="satmya" opts={SATMYA_OPTS} cs={cs} upd={upd} />
            <SI label="7. Satva (Mental Strength)" field="satva" opts={SATVA_OPTS} cs={cs} upd={upd} />
            <SI label="8. Ahara Shakti (Digestive Power)" field="aharaShakti" opts={AHARA_OPTS} cs={cs} upd={upd} />
            <SI label="9. Vyayama Shakti (Exercise)" field="vyayamaShakti" opts={VYAYAMA_OPTS} cs={cs} upd={upd} />
            <SI label="10. Vaya (Age Stage)" field="vaya" opts={VAYA_OPTS} cs={cs} upd={upd} />
          </div>
        </div>
      </div>

      {/* ── Prakriti Analysis ── */}
      <div className="card" style={{ marginBottom: 18 }}>
        <SecTitle icon="⚖" title="Prakriti Analysis Sheet" />
        <div style={{ fontFamily: "'Crimson Text',serif", fontSize: 14, color: "#7a5c3a", marginBottom: 16, fontStyle: "italic" }}>
          Rate the dominance of each Dosha (0 = minimal, 10 = dominant)
        </div>
        <div className="dosha-3col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, marginBottom: 16 }}>
          {[
            { label: "🌬 Vata Score", field: "vataScore", color: "#7b1fa2", featuresField: "vataPrakritiDetails", bg: "#f5f0ff", border: "#d4b8f0", features: VATA_FEATURES },
            { label: "🔥 Pitta Score", field: "pittaScore", color: "#e65100", featuresField: "pittaPrakritiDetails", bg: "#fff8e1", border: "#f5cc6a", features: PITTA_FEATURES },
            { label: "🌊 Kapha Score", field: "kaphaScore", color: "#1b5e20", featuresField: "kaphaPrakritiDetails", bg: "#e8f5e9", border: "#a5d6a7", features: KAPHA_FEATURES },
          ].map(d => (
            <div key={d.field} style={{ background: d.bg, borderRadius: 8, padding: "14px 16px", border: `1.5px solid ${d.border}` }}>
              <ScoreBar label={d.label} field={d.field} color={d.color} cs={cs} upd={upd} />
              <div style={{ marginTop: 8, fontFamily: "'Crimson Text',serif", fontSize: 13, color: "#5c3317" }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>Indicators</div>
                {d.features.map(feat => (
                  <div key={feat} style={{ display: "flex", gap: 6, marginBottom: 3 }}>
                    <input type="checkbox" checked={((cs[d.featuresField] === null || cs[d.featuresField] === undefined) ? "" : String(cs[d.featuresField])).split(",").includes(feat)}
                      onChange={() => toggleFeature(d.featuresField, feat)}
                      style={{ marginTop: 2, accentColor: d.color }} />
                    <span style={{ fontSize: 12 }}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {hasDoshaData ? (
          <div style={{ background: "#fdf3e3", borderRadius: 8, padding: "12px 16px", border: "1px solid #e2c9a0" }}>
            <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 14, fontWeight: 600, color: "#5c3317", marginBottom: 10 }}>Dosha Dominance Summary</div>
            {[{ label: "Vata", field: "vataScore", color: "#7b1fa2" }, { label: "Pitta", field: "pittaScore", color: "#e65100" }, { label: "Kapha", field: "kaphaScore", color: "#1b5e20" }].map(d => {
              const v = parseInt(cs[d.field]) || 0;
              return (
                <div key={d.label} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                  <span style={{ width: 52, fontFamily: "'Crimson Text',serif", fontSize: 14, fontWeight: 700, color: d.color }}>{d.label}</span>
                  <div style={{ flex: 1, height: 14, background: "#ede0c8", borderRadius: 7, overflow: "hidden" }}>
                    <div style={{ width: `${v * 10}%`, height: "100%", background: d.color, borderRadius: 7, transition: "width .4s" }} />
                  </div>
                  <span style={{ width: 24, textAlign: "right", fontFamily: "'Playfair Display',serif", fontSize: 14, fontWeight: 700, color: d.color }}>{v}</span>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* ── History & Chief Complaint ── */}
      <div className="card" style={{ marginBottom: 18 }}>
        <SecTitle icon="✦" title="History & Chief Complaint" />
        <div className="cs-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
          <div>
            <SI label="Chief Complaint (Pradhana Vikara)" field="chiefComplaint" ph="Main presenting complaint" type="textarea" cs={cs} upd={upd} />
            <SI label="Duration of Illness" field="durationOfIllness" ph="e.g., 3 months, 2 years" cs={cs} upd={upd} />
            <SI label="Onset Type" field="onsetType" opts={["Sudden (Aashukari)","Gradual (Chirakari)","Recurrent","Chronic progressive"]} cs={cs} upd={upd} />
            <SI label="Aggravating Factors" field="aggravatingFactors" ph="Food, activity, weather…" type="textarea" cs={cs} upd={upd} />
            <SI label="Relieving Factors" field="relievingFactors" ph="What relieves the condition…" type="textarea" cs={cs} upd={upd} />
          </div>
          <div>
            <SI label="Previous Treatments" field="previousTreatment" ph="Allopathic, Ayurvedic…" type="textarea" cs={cs} upd={upd} />
            <SI label="Family History" field="familyHistory" ph="Hereditary conditions, Kulavyadhi…" type="textarea" cs={cs} upd={upd} />
            <SI label="Personal History" field="personalHistory" ph="Relevant past illnesses…" type="textarea" cs={cs} upd={upd} />
            <SI label="Addiction / Habits" field="addictions" opts={["None","Smoking","Alcohol","Tobacco chewing","Multiple"]} cs={cs} upd={upd} />
            <SI label="Mental Status" field="mentalStatus" opts={["Calm & balanced (Satva)","Anxious (Vata-dominant)","Irritable (Pitta-dominant)","Depressed/Lethargic (Kapha-dominant)","Mixed"]} cs={cs} upd={upd} />
          </div>
        </div>
      </div>

      {/* ── Dietary & Lifestyle ── */}
      <div className="card" style={{ marginBottom: 18 }}>
        <SecTitle icon="🍃" title="Dietary & Lifestyle Assessment" />
        <div className="cs-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
          <div>
            <SI label="Diet Habits (Ahara)" field="dietHabits" opts={["Vegetarian","Non-vegetarian","Vegan","Mixed","Irregular meals","Processed/junk food dominant"]} cs={cs} upd={upd} />
            <SI label="Sleep Pattern (Nidra)" field="sleepPattern" opts={["Normal (7-8 hrs)","Insomnia (Anidra)","Excessive sleep (Atinidra)","Daytime sleep habit","Disturbed sleep"]} cs={cs} upd={upd} />
            <SI label="Bowel Habits (Mala Pravritti)" field="bowelHabits" opts={["Regular once daily","Irregular","Constipation","Loose stools","2+ times daily","Once in 2 days"]} cs={cs} upd={upd} />
          </div>
          <div>
            <SI label="Menstrual History (if applicable)" field="menstrualHistory" ph="Regular/irregular, LMP…" cs={cs} upd={upd} />
          </div>
        </div>
      </div>

      {/* ── Physical Examination ── */}
      <div className="card" style={{ marginBottom: 18 }}>
        <SecTitle icon="🩺" title="Physical Examination" />
        <div className="phys-4col" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
          <SI label="Height (cm)" field="height" ph="cm" type="number" cs={cs} upd={upd} />
          <SI label="Weight (kg)" field="weight" ph="kg" type="number" cs={cs} upd={upd} />
          <SI label="BMI" field="bmi" ph="e.g. 22.5" cs={cs} upd={upd} />
          <SI label="Blood Pressure" field="bp" ph="120/80" cs={cs} upd={upd} />
          <SI label="Pulse (bpm)" field="pulse" ph="beats/min" cs={cs} upd={upd} />
          <SI label="Temperature (°F)" field="temperature" ph="98.6°F" cs={cs} upd={upd} />
          <SI label="Respiratory Rate" field="respiratoryRate" ph="/min" cs={cs} upd={upd} />
        </div>
      </div>

      {/* ── Sapta Dhatu ── */}
      <div className="card" style={{ marginBottom: 18 }}>
        <SecTitle icon="◇" title="Sapta Dhatu Assessment" sub="Seven Tissues" />
        <div className="phys-4col" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
          {[["Rasa (Plasma/Lymph)","rasa"],["Rakta (Blood)","rakta"],["Mamsa (Muscle)","mamsa"],["Meda (Fat)","meda"],["Asthi (Bone)","asthi"],["Majja (Marrow/Nerve)","majja"],["Shukra/Artava (Reproductive)","shukra"]].map(([lbl, f]) => (
            <SI key={f} label={lbl} field={f} opts={DHATU_OPTS} cs={cs} upd={upd} />
          ))}
        </div>
      </div>

      {/* ── Srotas ── */}
      <div className="card" style={{ marginBottom: 18 }}>
        <SecTitle icon="⊕" title="Srotas Pareeksha" sub="Channel Examination" />
        <div className="srotas-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {[["Pranavaha (Respiratory)","pranavaha"],["Udakavaha (Water)","udakavaha"],["Annavaha (Digestive)","annavaha"],["Rasavaha (Lymphatic)","rasavaha"],["Raktavaha (Blood)","raktavaha"],["Mamsavaha (Muscular)","mamsavaha"],["Medavaha (Adipose)","medavaha"],["Asthivaha (Skeletal)","asthivaha"],["Majjavaha (Nervous)","majjavaha"],["Shukravaha (Reproductive)","shukravaha"],["Manovaha (Mental)","manovaha"]].map(([lbl, f]) => (
            <SI key={f} label={lbl} field={f} opts={SROTAS_OPTS} cs={cs} upd={upd} />
          ))}
        </div>
      </div>

      {/* ── Samprapti ── */}
      <div className="card" style={{ marginBottom: 18 }}>
        <SecTitle icon="🔍" title="Samprapti" sub="Pathogenesis" />
        <div className="cs-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
          <SI label="Nidana (Causative Factors)" field="nidana" ph="Dietary, lifestyle, psychological causes…" type="textarea" cs={cs} upd={upd} />
          <SI label="Purva Rupa (Premonitory Signs)" field="purvaRupa" ph="Early warning signs…" type="textarea" cs={cs} upd={upd} />
          <SI label="Rupa (Manifestation / Signs)" field="rupa" ph="Cardinal signs and symptoms…" type="textarea" cs={cs} upd={upd} />
          <SI label="Samprapti (Disease Process)" field="samprapti" ph="Shat Kriya Kala stages…" type="textarea" cs={cs} upd={upd} />
          <SI label="Upadrava (Complications)" field="upadrava" ph="Secondary complications…" type="textarea" cs={cs} upd={upd} />
        </div>
      </div>

      {/* ── Vaidya Observations ── */}
      <div className="card" style={{ marginBottom: 18 }}>
        <SecTitle icon="📝" title="Vaidya Observations & Plan" />
        <div className="cs-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
          <SI label="Clinical Observations" field="vaidyaObservations" ph="Overall assessment, prognosis…" type="textarea" cs={cs} upd={upd} />
          <SI label="Follow-up Date" field="followUpDate" type="date" cs={cs} upd={upd} />
        </div>
      </div>
    </div>
  );
}

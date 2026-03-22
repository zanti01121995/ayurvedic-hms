// ─── PDF EXPORT UTILITY ──────────────────────────────────────────────────────
function exportPatientPDF(patient) {
  const cs = patient.caseSheet || {};
  const date = new Date().toLocaleDateString("en-IN", { day:"2-digit", month:"long", year:"numeric" });
  const doshaBar = (label, score, color) => {
    const v = parseInt(score) || 0;
    const bars = Array(10).fill(0).map((_,i) => `<span style="display:inline-block;width:18px;height:10px;background:${i<v?color:"#e0d5c5"};margin:1px;border-radius:2px;"></span>`).join("");
    return `<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;"><span style="width:48px;font-weight:700;color:${color};font-size:12px;">${label}</span><span>${bars}</span><span style="font-weight:700;color:${color};margin-left:4px;">${v}/10</span></div>`;
  };
  const row2 = (l1,v1,l2,v2) => `<tr><td style="padding:5px 8px;background:#fdf8f0;font-weight:600;color:#7a5c3a;font-size:11px;width:18%;text-transform:uppercase;letter-spacing:.04em;">${l1}</td><td style="padding:5px 8px;font-size:12px;width:32%;">${v1||"—"}</td><td style="padding:5px 8px;background:#fdf8f0;font-weight:600;color:#7a5c3a;font-size:11px;width:18%;text-transform:uppercase;letter-spacing:.04em;">${l2}</td><td style="padding:5px 8px;font-size:12px;width:32%;">${v2||"—"}</td></tr>`;
  const sec = (title,icon) => `<div style="background:linear-gradient(90deg,#5c3317,#7a4520);color:#fdf3e3;padding:8px 14px;border-radius:4px;margin:16px 0 10px;font-family:Georgia,serif;font-size:14px;font-weight:700;letter-spacing:.04em;">${icon} ${title}</div>`;
  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Ayurvedic Case Sheet — ${patient.name}</title>
  <style>
    body{font-family:"Georgia","Times New Roman",serif;color:#2d1a0e;background:#fff;margin:0;padding:0;}
    .page{max-width:900px;margin:0 auto;padding:28px 36px;}
    table{width:100%;border-collapse:collapse;margin-bottom:12px;}
    td,th{border:1px solid #e2c9a0;}
    th{background:#f5ead8;padding:6px 10px;font-size:12px;text-align:left;color:#5c3317;}
    .watermark{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-30deg);font-size:80px;opacity:.04;color:#5c3317;font-family:Georgia,serif;pointer-events:none;z-index:0;}
    @media print{@page{size:A4;margin:14mm 12mm;}.no-print{display:none!important;}.page{padding:0;max-width:100%;}}
  </style></head><body>
  <div class="watermark">DHANVANTARI</div>
  <div class="page">
    <!-- HEADER -->
    <div style="text-align:center;border-bottom:3px solid #5c3317;padding-bottom:14px;margin-bottom:18px;">
      <div style="font-size:22px;font-weight:700;color:#5c3317;letter-spacing:.06em;">🏺 DHANVANTARI AYURVEDIC HOSPITAL</div>
      <div style="font-size:12px;color:#7a5c3a;margin-top:3px;letter-spacing:.08em;">AYURVEDIC CASE SHEET</div>
      <div style="font-size:11px;color:#7a5c3a;margin-top:2px;">Generated: ${date}</div>
    </div>

    <!-- PATIENT INFO -->
    ${sec("Patient Details","♦")}
    <table><tbody>
      ${row2("Patient ID",patient.id,"Registration Date",patient.registrationDate)}
      ${row2("Full Name",patient.name,"Date of Birth",patient.dob)}
      ${row2("Age",patient.age ? patient.age+" years" : "","Gender",patient.gender)}
      ${row2("Blood Group",patient.bloodGroup,"Phone",patient.phone)}
      ${row2("Marital Status",patient.maritalStatus,"Occupation",patient.occupation)}
      ${row2("Email",patient.email,"Emergency Contact",patient.emergencyContact)}
    </tbody></table>
    ${patient.address ? `<div style="padding:6px 8px;border:1px solid #e2c9a0;border-radius:4px;font-size:12px;margin-bottom:12px;"><span style="font-weight:700;color:#7a5c3a;font-size:11px;text-transform:uppercase;">Address: </span>${patient.address}</div>` : ""}

    <!-- PRAKRITI ANALYSIS -->
    ${sec("Prakriti Analysis","⚖")}
    <table><tbody>
      ${row2("Prakriti",patient.prakriti,"Vikriti",patient.vikriti)}
    </tbody></table>
    <div style="padding:10px 12px;border:1px solid #e2c9a0;border-radius:6px;background:#fdf8f0;margin-bottom:12px;">
      ${doshaBar("Vata", cs.vataScore, "#7b1fa2")}
      ${doshaBar("Pitta", cs.pittaScore, "#e65100")}
      ${doshaBar("Kapha", cs.kaphaScore, "#1b5e20")}
    </div>
    <table><tbody>
      ${row2("Vata Features",(cs.vataPrakritiDetails||"").split(",").filter(Boolean).join(", "),"Pitta Features",(cs.pittaPrakritiDetails||"").split(",").filter(Boolean).join(", "))}
      ${row2("Kapha Features",(cs.kaphaPrakritiDetails||"").split(",").filter(Boolean).join(", "),"Sara (Tissue Quality)",cs.sara)}
    </tbody></table>

    <!-- ASHTAVIDHA PARIKSHA -->
    ${sec("Ashtavidha Pariksha (Eight-fold Examination)","⊕")}
    <table><tbody>
      ${row2("1. Nadi (Pulse)",cs.nadi,"2. Mutra (Urine)",cs.mutra)}
      ${row2("Nadi Details",cs.nadiDetails,"Mutra Details",cs.mutraDetails)}
      ${row2("3. Mala (Stool)",cs.mala,"4. Jihva (Tongue)",cs.jihva)}
      ${row2("Mala Details",cs.malaDetails,"Jihva Details",cs.jihvaDetails)}
      ${row2("5. Shabda (Voice)",cs.shabda,"6. Sparsha (Skin)",cs.sparsha)}
      ${row2("7. Drik (Eyes)",cs.drik,"8. Akriti (Build)",cs.akriti)}
    </tbody></table>

    <!-- DASHAVIDHA PARIKSHA -->
    ${sec("Dashavidha Pariksha (Ten-fold Examination)","◈")}
    <table><tbody>
      ${row2("1. Prakriti",cs.prakritiDasha,"2. Vikriti",cs.vikritiDasha)}
      ${row2("3. Sara",cs.sara,"4. Samhanana",cs.samhanana)}
      ${row2("5. Pramana",cs.pramana,"6. Satmya",cs.satmya)}
      ${row2("7. Satva",cs.satva,"8. Ahara Shakti",cs.aharaShakti)}
      ${row2("9. Vyayama Shakti",cs.vyayamaShakti,"10. Vaya",cs.vaya)}
    </tbody></table>

    <!-- HISTORY & CHIEF COMPLAINT -->
    ${sec("History & Chief Complaint","✦")}
    <table><tbody>
      ${row2("Chief Complaint",cs.chiefComplaint,"Duration",cs.durationOfIllness)}
      ${row2("Onset Type",cs.onsetType,"Mental Status",cs.mentalStatus)}
      ${row2("Aggravating Factors",cs.aggravatingFactors,"Relieving Factors",cs.relievingFactors)}
      ${row2("Previous Treatment",cs.previousTreatment,"Family History",cs.familyHistory)}
      ${row2("Personal History",cs.personalHistory,"Addictions",cs.addictions)}
    </tbody></table>

    <!-- PHYSICAL EXAM -->
    ${sec("Physical Examination","🩺")}
    <table><tbody>
      ${row2("Height",cs.height ? cs.height+" cm" : "","Weight",cs.weight ? cs.weight+" kg" : "")}
      ${row2("BMI",cs.bmi,"Blood Pressure",cs.bp)}
      ${row2("Pulse",cs.pulse ? cs.pulse+" bpm" : "","Temperature",cs.temperature ? cs.temperature+"°F" : "")}
      ${row2("Respiratory Rate",cs.respiratoryRate,"","" )}
    </tbody></table>

    <!-- LIFESTYLE -->
    ${sec("Dietary & Lifestyle","🍃")}
    <table><tbody>
      ${row2("Diet Habits",cs.dietHabits,"Sleep Pattern",cs.sleepPattern)}
      ${row2("Bowel Habits",cs.bowelHabits,"Menstrual History",cs.menstrualHistory)}
    </tbody></table>

    <!-- SAPTA DHATU -->
    ${sec("Sapta Dhatu Assessment","◇")}
    <table><tbody>
      ${row2("Rasa (Plasma)",cs.rasa,"Rakta (Blood)",cs.rakta)}
      ${row2("Mamsa (Muscle)",cs.mamsa,"Meda (Fat)",cs.meda)}
      ${row2("Asthi (Bone)",cs.asthi,"Majja (Marrow/Nerve)",cs.majja)}
      ${row2("Shukra/Artava",cs.shukra,"","")}
    </tbody></table>

    <!-- SROTAS -->
    ${sec("Srotas Pareeksha (Channels)","⊕")}
    <table><tbody>
      ${row2("Pranavaha",cs.pranavaha,"Udakavaha",cs.udakavaha)}
      ${row2("Annavaha",cs.annavaha,"Rasavaha",cs.rasavaha)}
      ${row2("Raktavaha",cs.raktavaha,"Mamsavaha",cs.mamsavaha)}
      ${row2("Medavaha",cs.medavaha,"Asthivaha",cs.asthivaha)}
      ${row2("Majjavaha",cs.majjavaha,"Shukravaha",cs.shukravaha)}
      ${row2("Manovaha",cs.manovaha,"","")}
    </tbody></table>

    <!-- DIAGNOSIS & SAMPRAPTI -->
    ${sec("Diagnosis & Samprapti","🔍")}
    <table><tbody>
      ${row2("Diagnosis",patient.diagnosis,"","")}
      ${row2("Nidana (Causative Factors)",cs.nidana,"Purva Rupa (Premonitory)",cs.purvaRupa)}
      ${row2("Rupa (Manifestation)",cs.rupa,"Upadrava (Complications)",cs.upadrava)}
    </tbody></table>
    ${cs.samprapti ? `<div style="padding:8px 10px;border:1px solid #e2c9a0;border-radius:4px;font-size:12px;margin-bottom:12px;"><b style="color:#5c3317;">Samprapti: </b>${cs.samprapti}</div>` : ""}

    <!-- SYMPTOMS & INVESTIGATIONS -->
    ${patient.symptoms && patient.symptoms.length ? `${sec("Symptoms","⚡")}<div style="padding:8px 10px;border:1px solid #e2c9a0;border-radius:4px;font-size:12px;margin-bottom:12px;">${patient.symptoms.map(s=>`<span style="background:#f0e6d3;color:#5c3317;border-radius:12px;padding:2px 10px;margin:2px;display:inline-block;">${s}</span>`).join(" ")}</div>` : ""}
    ${patient.investigations && patient.investigations.length ? `${sec("Investigations","🔬")}<ul style="margin:0 0 12px 20px;font-size:12px;">${patient.investigations.map(i=>`<li style="margin-bottom:3px;">${i}</li>`).join("")}</ul>` : ""}

    <!-- TREATMENT -->
    ${sec("Treatment Plan","⚕")}
    ${patient.treatmentPlan ? `<div style="padding:8px 10px;border:1px solid #e2c9a0;border-radius:4px;font-size:12px;margin-bottom:12px;">${patient.treatmentPlan}</div>` : ""}
    ${patient.therapies && patient.therapies.length ? `<div style="margin-bottom:12px;"><b style="font-size:12px;color:#5c3317;">Therapies: </b>${patient.therapies.map(t=>`<span style="background:#e8f5e9;color:#2e7d32;border-radius:10px;padding:2px 9px;margin:2px;display:inline-block;font-size:12px;">${t}</span>`).join(" ")}</div>` : ""}

    <!-- PRESCRIPTIONS -->
    ${patient.prescriptions && patient.prescriptions.length ? `
    ${sec("Prescriptions","☘")}
    <table>
      <thead><tr><th>Herb / Formulation</th><th>Dose</th><th>Frequency</th><th>Duration</th><th>Anupana / Instructions</th></tr></thead>
      <tbody>${patient.prescriptions.map((rx,i)=>`<tr style="background:${i%2===0?"#fffdf7":"#fff"};"><td style="padding:5px 8px;font-size:12px;font-weight:600;">${rx.herb||"—"}</td><td style="padding:5px 8px;font-size:12px;">${rx.dose||"—"}</td><td style="padding:5px 8px;font-size:12px;">${rx.frequency||"—"}</td><td style="padding:5px 8px;font-size:12px;">${rx.duration||"—"}</td><td style="padding:5px 8px;font-size:12px;">${rx.instructions||"—"}</td></tr>`).join("")}
      </tbody>
    </table>` : ""}

    <!-- VAIDYA NOTES -->
    ${(cs.vaidyaObservations || patient.notes) ? `${sec("Vaidya Observations","📝")}
    ${cs.vaidyaObservations ? `<div style="padding:8px 10px;border:1px solid #e2c9a0;border-radius:4px;font-size:12px;margin-bottom:8px;">${cs.vaidyaObservations}</div>` : ""}
    ${patient.notes ? `<div style="padding:8px 10px;border:1px solid #e2c9a0;border-radius:4px;font-size:12px;">${patient.notes}</div>` : ""}` : ""}
    ${cs.followUpDate ? `<div style="margin-top:10px;padding:8px 12px;background:#f5ead8;border-radius:4px;font-size:12px;"><b style="color:#5c3317;">Next Follow-up: </b>${cs.followUpDate}</div>` : ""}

    <!-- FOOTER -->
    <div style="margin-top:28px;border-top:2px solid #5c3317;padding-top:12px;display:flex;justify-content:space-between;align-items:flex-end;">
      <div style="font-size:11px;color:#7a5c3a;font-style:italic;">"Swasthasya swasthya rakshanam, aturasya vikara prashamanam"<br/>Preserve the health of the healthy, cure the disease of the sick</div>
      <div style="text-align:right;font-size:11px;color:#7a5c3a;">
        <div style="border-top:1px solid #5c3317;width:160px;padding-top:4px;margin-left:auto;">Vaidya Signature & Seal</div>
      </div>
    </div>
  </div>
  <script>window.onload=()=>{window.print();}</script>
  </body></html>`;
  const w = window.open("","_blank","width=980,height=760");
  w.document.write(html);
  w.document.close();
}


export { exportPatientPDF };

// ─── PATIENT INITIAL STATES & SAMPLE DATA ───────────────────────────────────
const initialCaseSheet = {
  // Ashtavidha Pariksha (8-fold examination)
  nadi:"", mutra:"", mala:"", jihva:"", shabda:"", sparsha:"", drik:"", akriti:"",
  nadiDetails:"", mutraDetails:"", malaDetails:"", jihvaDetails:"",
  // Dashavidha Pariksha (10-fold examination)
  prakritiDasha:"", vikritiDasha:"", sara:"", samhanana:"", pramana:"",
  satmya:"", satva:"", aharaShakti:"", vyayamaShakti:"", vaya:"",
  // Prakriti Analysis (dosha scores 0-10)
  vataScore:"", pittaScore:"", kaphaScore:"",
  vataPrakritiDetails:"", pittaPrakritiDetails:"", kaphaPrakritiDetails:"",
  // Sapta Dhatu assessment
  rasa:"", rakta:"", mamsa:"", meda:"", asthi:"", majja:"", shukra:"",
  // Srotas (channels)
  pranavaha:"", udakavaha:"", annavaha:"", rasavaha:"", raktavaha:"",
  mamsavaha:"", medavaha:"", asthivaha:"", majjavaha:"", shukravaha:"",
  manovaha:"",
  // Chief complaint & history
  chiefComplaint:"", durationOfIllness:"", onsetType:"", aggravatingFactors:"",
  relievingFactors:"", previousTreatment:"", familyHistory:"", personalHistory:"",
  // Dietary & lifestyle
  dietHabits:"", sleepPattern:"", bowelHabits:"", menstrualHistory:"",
  addictions:"", mentalStatus:"",
  // Physical examination
  height:"", weight:"", bmi:"", bp:"", pulse:"", temperature:"", respiratoryRate:"",
  // Samprapti (pathogenesis)
  nidana:"", purvaRupa:"", rupa:"", samprapti:"", upadrava:"",
  // Doctor's notes
  vaidyaObservations:"", followUpDate:"",
};

const initialPatient = {
  id:"",name:"",age:"",gender:"",phone:"",email:"",address:"",dob:"",bloodGroup:"",
  maritalStatus:"",occupation:"",emergencyContact:"",prakriti:"",vikriti:"",
  symptoms:[],diagnosis:"",investigations:[],treatmentPlan:"",
  therapies:[],prescriptions:[],notes:"",registrationDate:new Date().toISOString().split("T")[0],
  caseSheet:{ ...initialCaseSheet },
};

const samplePatients = [
  { id:"AYU-001",name:"Priya Sharma",age:"34",gender:"Female",phone:"9876543210",prakriti:"Pitta",diagnosis:"Chronic Migraine (Ardhavabhedaka)",registrationDate:"2026-03-10",symptoms:["Headache","Burning sensation"],therapies:["Shirodhara","Nasya"],prescriptions:[{herb:"Brahmi Vati",dose:"250mg",frequency:"Twice daily",duration:"30 days",instructions:"With warm milk"}],investigations:[],treatmentPlan:"",email:"",address:"",dob:"",bloodGroup:"B+",maritalStatus:"Married",occupation:"Teacher",emergencyContact:"",vikriti:"Pitta-Vata",notes:"",caseSheet:{...initialCaseSheet,nadi:"Vata-Pitta",jihva:"Slightly coated red",chiefComplaint:"Recurring one-sided headache with nausea",durationOfIllness:"3 years",vataScore:"7",pittaScore:"9",kaphaScore:"4"} },
  { id:"AYU-002",name:"Rajan Kumar",age:"52",gender:"Male",phone:"9845123456",prakriti:"Kapha",diagnosis:"Medoroga (Obesity)",registrationDate:"2026-03-15",symptoms:["Weight gain","Fatigue","Joint pain"],therapies:["Udwarthanam","Panchakarma"],prescriptions:[{herb:"Triphala Guggulu",dose:"500mg",frequency:"Thrice daily",duration:"60 days",instructions:"With warm water"}],investigations:[],treatmentPlan:"",email:"",address:"",dob:"",bloodGroup:"O+",maritalStatus:"Married",occupation:"Business",emergencyContact:"",vikriti:"Kapha",notes:"",caseSheet:{...initialCaseSheet,nadi:"Kapha-Vata",sara:"Madhyama",chiefComplaint:"Progressive weight gain and fatigue",durationOfIllness:"5 years",vataScore:"4",pittaScore:"5",kaphaScore:"9"} },
];


export { initialCaseSheet, initialPatient, samplePatients };

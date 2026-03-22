import { createContext, useContext, useState } from "react";
import { initialPatient, initialCaseSheet }   from "../data/patientData";
import { initialMedicineDB }                  from "../data/medicineData";
import { initialTherapyDB }                   from "../data/therapyData";
import { useIsMobile }                        from "../hooks/useIsMobile";
import { useToast }                           from "../hooks/useToast";
import { usePatients }                        from "../hooks/usePatients";

const AppContext = createContext(null);

// Converts null/undefined → "" for every string field, [] for every array field
// This prevents React "uncontrolled input" errors and .map() crashes
function normalizePatient(p) {
  if (!p) return { ...initialPatient };
  const str  = (v) => (v === null || v === undefined) ? "" : String(v);
  const arr  = (v) => Array.isArray(v) ? v : [];
  const obj  = (v) => (v && typeof v === "object" && !Array.isArray(v)) ? v : {};
  return {
    ...initialPatient,
    ...p,
    // string fields
    id:               str(p.id),
    name:             str(p.name),
    age:              str(p.age),
    gender:           str(p.gender),
    phone:            str(p.phone),
    email:            str(p.email),
    address:          str(p.address),
    dob:              str(p.dob),
    bloodGroup:       str(p.bloodGroup),
    maritalStatus:    str(p.maritalStatus),
    occupation:       str(p.occupation),
    emergencyContact: str(p.emergencyContact),
    prakriti:         str(p.prakriti),
    vikriti:          str(p.vikriti),
    diagnosis:        str(p.diagnosis),
    treatmentPlan:    str(p.treatmentPlan),
    notes:            str(p.notes),
    registrationDate: str(p.registrationDate),
    // array fields
    symptoms:         arr(p.symptoms),
    investigations:   arr(p.investigations),
    therapies:        arr(p.therapies),
    prescriptions:    arr(p.prescriptions),
    // nested object
    caseSheet: { ...initialCaseSheet, ...obj(p.caseSheet) },
  };
}

export function AppProvider({ children }) {
  const [view, setView] = useState("dashboard");
  const [tab,  setTab]  = useState("personal");

  const { patients: rawPatients, loading: patientsLoading, savePatient, deletePatient } = usePatients();
  const patients = rawPatients.map(normalizePatient);

  const [selected, setSelected] = useState(null);
  const [form,     setForm]     = useState(normalizePatient(null));

  const [medDB]     = useState(initialMedicineDB);
  const [therapyDB] = useState(initialTherapyDB);

  const [showMedRef,     setShowMedRef]     = useState(false);
  const [showTherapyRef, setShowTherapyRef] = useState(false);
  const [showAI,         setShowAI]         = useState(false);
  const [showPharmacy,   setShowPharmacy]   = useState(false);
  const [sidebarOpen,    setSidebarOpen]    = useState(false);

  const isMobile             = useIsMobile();
  const { toast, showToast } = useToast();

  const genId = () => `AYU-${String(patients.length + 1).padStart(3, "0")}`;

  const handleNew = () => {
    setForm({
      ...normalizePatient(null),
      id: genId(),
      registrationDate: new Date().toISOString().split("T")[0],
    });
    setTab("personal");
    setView("form");
    setSelected(null);
  };

  const handleEdit = (p) => {
    setForm(normalizePatient(p));
    setTab("personal");
    setView("form");
    setSelected(p.firestoreId || p.id || null);
  };

  const handleViewPatient = (p) => {
    setSelected(normalizePatient(p));
    setView("detail");
  };

  const handleSave = async () => {
    if (!form.name || !form.phone) {
      showToast("Name and phone are required", "error");
      return;
    }
    try {
      await savePatient(normalizePatient(form));
      showToast(form.firestoreId ? "Patient record updated" : "Patient registered successfully");
      setView("list");
    } catch (e) {
      console.error("Save failed:", e);
      showToast("Failed to save: " + e.message, "error");
    }
  };

  const handleDeletePatient = async (firestoreId) => {
    try {
      await deletePatient(firestoreId);
      showToast("Patient record deleted");
      if (view === "detail") setView("list");
    } catch (e) {
      showToast("Failed to delete: " + e.message, "error");
    }
  };

  const addRxFromRef = (rx) => {
    setForm(f => ({
      ...f,
      prescriptions: [...(Array.isArray(f.prescriptions) ? f.prescriptions : []), { ...rx, duration: "" }],
    }));
    setShowMedRef(false);
    if (view === "form") { setTab("prescription"); showToast(`${rx.herb} added to prescription`); }
    else showToast(`${rx.herb} added — save patient record to keep it`);
  };

  const addTherapyFromRef = (therapyName) => {
    setForm(f => {
      const cur = Array.isArray(f.therapies) ? f.therapies : [];
      return { ...f, therapies: cur.includes(therapyName) ? cur : [...cur, therapyName] };
    });
    setShowTherapyRef(false);
    if (view === "form") { setTab("therapies"); showToast(`${therapyName} assigned to patient`); }
    else showToast(`${therapyName} assigned — save patient to keep it`);
  };

  const totalLibMeds = Object.keys(medDB).reduce((a, d) => {
    const n = medDB[d];
    return a + (n.medicines||[]).length +
      Object.values(n.subConditions||{}).reduce((s,sc) => s+(sc.medicines||[]).length, 0);
  }, 0);

  const totalLibTherapies = Object.keys(therapyDB).reduce((a, d) => {
    const n = therapyDB[d];
    return a + (n.therapies||[]).length +
      Object.values(n.subConditions||{}).reduce((s,sc) => s+(sc.therapies||[]).length, 0);
  }, 0);

  const stats = {
    total:  patients.length,
    today:  patients.filter(p => p.registrationDate === new Date().toISOString().split("T")[0]).length,
    active: patients.filter(p => p.therapies.length > 0).length,
    rx:     patients.reduce((a, p) => a + p.prescriptions.length, 0),
  };

  return (
    <AppContext.Provider value={{
      view, setView, tab, setTab,
      patients, patientsLoading,
      selected, setSelected,
      form, setForm,
      handleNew, handleEdit, handleViewPatient, handleSave, handleDeletePatient,
      medDB, therapyDB, totalLibMeds, totalLibTherapies,
      addRxFromRef, addTherapyFromRef,
      toast, showToast,
      showMedRef, setShowMedRef,
      showTherapyRef, setShowTherapyRef,
      showAI, setShowAI,
      showPharmacy, setShowPharmacy,
      sidebarOpen, setSidebarOpen,
      isMobile,
      stats,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
};

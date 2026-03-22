import { useApp }         from "./context/AppContext";
import { useAuthContext } from "./context/AuthContext";

// Auth
import LoginPage from "./components/auth/LoginPage";

// Views
import Dashboard     from "./components/dashboard/Dashboard";
import PatientList   from "./components/patients/PatientList";
import PatientDetail from "./components/patients/PatientDetail";
import PatientForm   from "./components/patients/PatientForm";

// Shared
import Sidebar from "./components/shared/Sidebar";
import Toast   from "./components/shared/Toast";

// Modals / Libraries
import MedicineLibrary from "./components/library/MedicineLibrary";
import TherapyLibrary  from "./components/library/TherapyLibrary";
import AIAssistant     from "./components/modals/AIAssistant";
import PharmacyModule  from "./components/pharmacy/PharmacyModule";

// ─── Loading Spinner ──────────────────────────────────────────────────────────
function LoadingScreen() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a0a00, #3b1f0a)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 20,
      fontFamily: "Georgia, serif",
    }}>
      <div style={{ fontSize: 52 }}>🏺</div>
      <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, fontWeight: 700, color: "#f5d99a" }}>
        Dhanvantari HMS
      </div>
      <div style={{ width: 44, height: 44, border: "3px solid rgba(201,169,122,.25)", borderTopColor: "#c9a97a", borderRadius: "50%", animation: "spin 0.9s linear infinite" }} />
      <div style={{ fontSize: 14, color: "#c9a97a" }}>Connecting to Firebase…</div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ─── Main Content (view router) ───────────────────────────────────────────────
function MainContent() {
  const { view, selected, patientsLoading } = useApp();

  if (patientsLoading) {
    return (
      <main className="main-content" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", color: "#7a5c3a", fontFamily: "Georgia, serif" }}>
          <div style={{ width: 36, height: 36, border: "3px solid #e2c9a0", borderTopColor: "#5c3317", borderRadius: "50%", animation: "spin 0.9s linear infinite", margin: "0 auto 12px" }} />
          <div>Loading patient records…</div>
        </div>
      </main>
    );
  }

  return (
    <main className="main-content" style={{ flex: 1, overflow: "auto", padding: "28px 30px" }}>
      {view === "dashboard" && <Dashboard />}
      {view === "list"      && <PatientList />}
      {view === "detail" && selected && <PatientDetail />}
      {view === "form"      && <PatientForm />}
    </main>
  );
}

// ─── Authenticated App Shell ──────────────────────────────────────────────────
function AuthenticatedApp() {
  const {
    showMedRef,     setShowMedRef,
    showTherapyRef, setShowTherapyRef,
    showAI,         setShowAI,
    showPharmacy,   setShowPharmacy,
    medDB, therapyDB,
    addRxFromRef, addTherapyFromRef,
    view, form, selected,
  } = useApp();

  const currentPatient =
    view === "form" ? form : view === "detail" ? selected : null;

  return (
    <div style={{ fontFamily: "Georgia,serif", minHeight: "100vh", background: "#fdf8f0", color: "#2d1a0e" }}>
      <Toast />

      {showMedRef && (
        <MedicineLibrary
          db={medDB}
          onClose={() => setShowMedRef(false)}
          onAddToPatient={addRxFromRef}
        />
      )}
      {showTherapyRef && (
        <TherapyLibrary
          db={therapyDB}
          onClose={() => setShowTherapyRef(false)}
          onAssignToPatient={addTherapyFromRef}
        />
      )}
      {showAI && (
        <AIAssistant
          onClose={() => setShowAI(false)}
          currentPatient={currentPatient}
        />
      )}
      {showPharmacy && (
        <PharmacyModule onClose={() => setShowPharmacy(false)} />
      )}

      <div style={{ display: "flex", minHeight: "100vh", flexDirection: "row" }}>
        <Sidebar />
        <div style={{ display: "flex", flex: 1, overflow: "hidden", flexDirection: "column" }}>
          <MainContent />
        </div>
        <button
          className="ai-fab"
          onClick={() => setShowAI(true)}
          title="Open AI Doctor"
        >
          🏺
        </button>
      </div>
    </div>
  );
}

// ─── Root App — handles auth gate ─────────────────────────────────────────────
export default function App() {
  const { user, loading } = useAuthContext();

  if (loading) return <LoadingScreen />;
  if (!user)   return <LoginPage />;

  return <AuthenticatedApp />;
}

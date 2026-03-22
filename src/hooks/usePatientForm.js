import { useState } from "react";

/**
 * usePatientForm
 * Manages the local form-input state for symptoms, investigations, and prescriptions
 * within PatientForm. Keeps transient input state separate from the saved form object.
 */
export function usePatientForm() {
  const [symptomInput,       setSymptomInput]       = useState("");
  const [investigationInput, setInvestigationInput] = useState("");
  const [rxForm,             setRxForm]             = useState({
    herb: "", dose: "", frequency: "", duration: "", instructions: "",
  });

  const resetRxForm = () =>
    setRxForm({ herb: "", dose: "", frequency: "", duration: "", instructions: "" });

  return {
    symptomInput,       setSymptomInput,
    investigationInput, setInvestigationInput,
    rxForm,             setRxForm,       resetRxForm,
  };
}

// ─── usePatients ─────────────────────────────────────────────────────────────
// Real-time Firestore patients collection with full CRUD.
import { useState, useEffect, useCallback } from "react";
import { patientsService } from "../firebase/firestore";

export function usePatients() {
  const [patients, setPatients] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  // Real-time subscription
  useEffect(() => {
    const unsub = patientsService.subscribe(
      (list) => { setPatients(list); setLoading(false); },
      (err)  => { setError(err.message); setLoading(false); }
    );
    return () => unsub();
  }, []);

  const savePatient = useCallback(async (form) => {
    if (form.firestoreId) {
      await patientsService.update(form.firestoreId, form);
    } else {
      await patientsService.create(form);
    }
  }, []);

  const deletePatient = useCallback(async (firestoreId) => {
    await patientsService.delete(firestoreId);
  }, []);

  return { patients, loading, error, savePatient, deletePatient };
}

// ─── usePharmacy ──────────────────────────────────────────────────────────────
// Real-time Firestore pharmacy: stock, sales, purchases with full CRUD.
import { useState, useEffect, useCallback } from "react";
import {
  stockService, salesService, purchasesService,
} from "../firebase/firestore";

export function usePharmacy() {
  const [stock,     setStock]     = useState([]);
  const [sales,     setSales]     = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState(null);

  useEffect(() => {
    let resolved = 0;
    const done = () => { if (++resolved === 3) setLoading(false); };

    const u1 = stockService.subscribe(
      (d) => { setStock(d); done(); },
      (e) => { setError(e.message); done(); }
    );
    const u2 = salesService.subscribe(
      (d) => { setSales(d); done(); },
      (e) => { setError(e.message); done(); }
    );
    const u3 = purchasesService.subscribe(
      (d) => { setPurchases(d); done(); },
      (e) => { setError(e.message); done(); }
    );
    return () => { u1(); u2(); u3(); };
  }, []);

  // ── Stock ──────────────────────────────────────────────────────────────────
  const addMedicine = useCallback(async (data) => {
    await stockService.create(data);
  }, []);

  const updateMedicine = useCallback(async (firestoreId, data) => {
    await stockService.update(firestoreId, data);
  }, []);

  const deleteMedicine = useCallback(async (firestoreId) => {
    await stockService.delete(firestoreId);
  }, []);

  // ── Sales ──────────────────────────────────────────────────────────────────
  const recordSale = useCallback(async (sale, stockFirestoreId) => {
    // Decrement stock atomically before recording sale
    await stockService.decrementStock(stockFirestoreId, parseInt(sale.qty));
    await salesService.create(sale);
  }, []);

  // ── Purchases ──────────────────────────────────────────────────────────────
  const createPO = useCallback(async (po) => {
    await purchasesService.create(po);
  }, []);

  const receivePO = useCallback(async (po) => {
    await purchasesService.markReceived(po.firestoreId);
    await stockService.incrementStock(po.stockFirestoreId, po.qty);
  }, []);

  return {
    stock, sales, purchases, loading, error,
    addMedicine, updateMedicine, deleteMedicine,
    recordSale, createPO, receivePO,
  };
}

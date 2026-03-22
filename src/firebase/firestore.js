// ─── FIRESTORE COLLECTION REFERENCES & HELPERS ───────────────────────────────
import {
  collection, doc,
  addDoc, updateDoc, deleteDoc, setDoc,
  getDocs, getDoc, query, where, orderBy, limit,
  onSnapshot, serverTimestamp, Timestamp,
} from "firebase/firestore";
import { db } from "./config";

// ── Collection names (single source of truth) ─────────────────────────────────
export const COLLECTIONS = {
  PATIENTS:         "patients",
  STOCK:            "stock",
  SALES:            "sales",
  PURCHASES:        "purchases",
  MEDICINE_LIBRARY: "medicineLibrary",
  THERAPY_LIBRARY:  "therapyLibrary",
  USERS:            "users",
};

// ── Collection references ──────────────────────────────────────────────────────
export const patientsCol    = collection(db, COLLECTIONS.PATIENTS);
export const stockCol       = collection(db, COLLECTIONS.STOCK);
export const salesCol       = collection(db, COLLECTIONS.SALES);
export const purchasesCol   = collection(db, COLLECTIONS.PURCHASES);
export const medLibraryCol  = collection(db, COLLECTIONS.MEDICINE_LIBRARY);
export const thyLibraryCol  = collection(db, COLLECTIONS.THERAPY_LIBRARY);
export const usersCol       = collection(db, COLLECTIONS.USERS);

// ── Patient CRUD ───────────────────────────────────────────────────────────────
export const patientsService = {
  /** Real-time listener — calls onData(patients[]) on every change */
  subscribe(onData, onError) {
    const q = query(patientsCol, orderBy("createdAt", "desc"));
    return onSnapshot(q, snap => {
      const list = snap.docs.map(d => ({ firestoreId: d.id, ...d.data() }));
      onData(list);
    }, onError);
  },

  async getAll() {
    const snap = await getDocs(query(patientsCol, orderBy("createdAt", "desc")));
    return snap.docs.map(d => ({ firestoreId: d.id, ...d.data() }));
  },

  async getById(firestoreId) {
    const snap = await getDoc(doc(db, COLLECTIONS.PATIENTS, firestoreId));
    return snap.exists() ? { firestoreId: snap.id, ...snap.data() } : null;
  },

  async create(patient) {
    const payload = { ...patient, createdAt: serverTimestamp(), updatedAt: serverTimestamp() };
    const ref = await addDoc(patientsCol, payload);
    return ref.id;
  },

  async update(firestoreId, patient) {
    const payload = { ...patient, updatedAt: serverTimestamp() };
    await updateDoc(doc(db, COLLECTIONS.PATIENTS, firestoreId), payload);
  },

  async delete(firestoreId) {
    await deleteDoc(doc(db, COLLECTIONS.PATIENTS, firestoreId));
  },

  async search(term) {
    // Firestore doesn't support full-text search natively.
    // For small datasets, fetch all and filter client-side.
    // For large datasets, use Algolia/Typesense integration.
    const all = await this.getAll();
    const t = term.toLowerCase();
    return all.filter(p =>
      p.name?.toLowerCase().includes(t) ||
      p.id?.includes(t) ||
      p.phone?.includes(t)
    );
  },
};

// ── Stock (Pharmacy Inventory) CRUD ───────────────────────────────────────────
export const stockService = {
  subscribe(onData, onError) {
    const q = query(stockCol, orderBy("name"));
    return onSnapshot(q, snap => {
      onData(snap.docs.map(d => ({ firestoreId: d.id, ...d.data() })));
    }, onError);
  },

  async getAll() {
    const snap = await getDocs(query(stockCol, orderBy("name")));
    return snap.docs.map(d => ({ firestoreId: d.id, ...d.data() }));
  },

  async create(medicine) {
    const ref = await addDoc(stockCol, { ...medicine, createdAt: serverTimestamp() });
    return ref.id;
  },

  async update(firestoreId, updates) {
    await updateDoc(doc(db, COLLECTIONS.STOCK, firestoreId), {
      ...updates, updatedAt: serverTimestamp(),
    });
  },

  async delete(firestoreId) {
    await deleteDoc(doc(db, COLLECTIONS.STOCK, firestoreId));
  },

  /** Decrement stock when a sale is recorded */
  async decrementStock(firestoreId, qty) {
    const ref  = doc(db, COLLECTIONS.STOCK, firestoreId);
    const snap = await getDoc(ref);
    if (!snap.exists()) throw new Error("Medicine not found in stock");
    const current = snap.data().currentStock || 0;
    if (current < qty) throw new Error("Insufficient stock");
    await updateDoc(ref, {
      currentStock: current - qty,
      updatedAt: serverTimestamp(),
    });
  },

  /** Increment stock when a purchase order is received */
  async incrementStock(firestoreId, qty) {
    const ref  = doc(db, COLLECTIONS.STOCK, firestoreId);
    const snap = await getDoc(ref);
    if (!snap.exists()) throw new Error("Medicine not found in stock");
    const current = snap.data().currentStock || 0;
    await updateDoc(ref, {
      currentStock: current + qty,
      updatedAt: serverTimestamp(),
    });
  },
};

// ── Sales CRUD ────────────────────────────────────────────────────────────────
export const salesService = {
  subscribe(onData, onError) {
    const q = query(salesCol, orderBy("date", "desc"), limit(200));
    return onSnapshot(q, snap => {
      onData(snap.docs.map(d => ({ firestoreId: d.id, ...d.data() })));
    }, onError);
  },

  async create(sale) {
    const ref = await addDoc(salesCol, { ...sale, createdAt: serverTimestamp() });
    return ref.id;
  },

  async delete(firestoreId) {
    await deleteDoc(doc(db, COLLECTIONS.SALES, firestoreId));
  },
};

// ── Purchase Orders CRUD ──────────────────────────────────────────────────────
export const purchasesService = {
  subscribe(onData, onError) {
    const q = query(purchasesCol, orderBy("date", "desc"));
    return onSnapshot(q, snap => {
      onData(snap.docs.map(d => ({ firestoreId: d.id, ...d.data() })));
    }, onError);
  },

  async create(po) {
    const ref = await addDoc(purchasesCol, { ...po, createdAt: serverTimestamp() });
    return ref.id;
  },

  async markReceived(firestoreId) {
    await updateDoc(doc(db, COLLECTIONS.PURCHASES, firestoreId), {
      status: "Received",
      receivedAt: serverTimestamp(),
    });
  },
};

// ── Users (role management) ────────────────────────────────────────────────────
export const usersService = {
  async getProfile(uid) {
    const snap = await getDoc(doc(db, COLLECTIONS.USERS, uid));
    return snap.exists() ? { uid, ...snap.data() } : null;
  },

  async createProfile(uid, data) {
    await setDoc(doc(db, COLLECTIONS.USERS, uid), {
      ...data,
      createdAt: serverTimestamp(),
    });
  },

  async updateRole(uid, role) {
    await updateDoc(doc(db, COLLECTIONS.USERS, uid), { role });
  },
};

// ── Seed initial data (run once) ───────────────────────────────────────────────
export async function seedInitialData(medicineDB, therapyDB, stockData, salesData, purchaseData) {
  const batch = [];

  // Seed Medicine Library
  for (const [conditionName, conditionData] of Object.entries(medicineDB)) {
    batch.push(setDoc(
      doc(medLibraryCol, conditionName.replace(/[/\\]/g, "-")),
      { name: conditionName, ...conditionData }
    ));
  }

  // Seed Therapy Library
  for (const [conditionName, conditionData] of Object.entries(therapyDB)) {
    batch.push(setDoc(
      doc(thyLibraryCol, conditionName.replace(/[/\\]/g, "-")),
      { name: conditionName, ...conditionData }
    ));
  }

  // Seed Stock
  for (const item of stockData) {
    batch.push(addDoc(stockCol, { ...item, createdAt: serverTimestamp() }));
  }

  await Promise.all(batch);
  console.log("✅ Firebase initial data seeded successfully");
}

export { serverTimestamp, Timestamp };

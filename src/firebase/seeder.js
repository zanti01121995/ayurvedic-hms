// ─── FIREBASE DATA SEEDER ─────────────────────────────────────────────────────
// Run this ONCE after setting up Firebase to populate the initial
// Medicine Library, Therapy Library, and sample stock data.
//
// Usage inside the app:  import { runSeeder } from "../firebase/seeder";
//                        await runSeeder();   // call from an admin panel button
//
// Or run via Node.js:    node src/firebase/seeder.js
//   (requires GOOGLE_APPLICATION_CREDENTIALS env var set to service account JSON)

import { db }               from "./config";
import { initialMedicineDB } from "../data/medicineData";
import { initialTherapyDB }  from "../data/therapyData";
import { initialStockDB }    from "../data/pharmacyData";
import {
  collection, doc, setDoc, addDoc,
  getDocs, serverTimestamp, writeBatch,
} from "firebase/firestore";

const medLibCol = collection(db, "medicineLibrary");
const thyLibCol = collection(db, "therapyLibrary");
const stockCol  = collection(db, "stock");

// ── Check if already seeded ────────────────────────────────────────────────────
async function isAlreadySeeded() {
  const snap = await getDocs(medLibCol);
  return !snap.empty;
}

// ── Seed Medicine Library ──────────────────────────────────────────────────────
async function seedMedicineLibrary() {
  const batch = writeBatch(db);
  let count = 0;
  for (const [conditionName, conditionData] of Object.entries(initialMedicineDB)) {
    const safeId = conditionName.replace(/[/\\#%?]/g, "-").slice(0, 100);
    const ref    = doc(medLibCol, safeId);
    batch.set(ref, {
      name:          conditionName,
      medicines:     conditionData.medicines     || [],
      subConditions: conditionData.subConditions || {},
      seededAt:      serverTimestamp(),
    });
    count++;
  }
  await batch.commit();
  console.log(`✅ Seeded ${count} medicine library conditions`);
}

// ── Seed Therapy Library ───────────────────────────────────────────────────────
async function seedTherapyLibrary() {
  const batch = writeBatch(db);
  let count = 0;
  for (const [conditionName, conditionData] of Object.entries(initialTherapyDB)) {
    const safeId = conditionName.replace(/[/\\#%?]/g, "-").slice(0, 100);
    const ref    = doc(thyLibCol, safeId);
    batch.set(ref, {
      name:          conditionName,
      therapies:     conditionData.therapies     || [],
      subConditions: conditionData.subConditions || {},
      seededAt:      serverTimestamp(),
    });
    count++;
  }
  await batch.commit();
  console.log(`✅ Seeded ${count} therapy library conditions`);
}

// ── Seed Pharmacy Stock ────────────────────────────────────────────────────────
async function seedStock() {
  const batch = writeBatch(db);
  let count = 0;
  for (const item of initialStockDB) {
    const ref = doc(stockCol);           // auto-ID
    batch.set(ref, { ...item, seededAt: serverTimestamp() });
    count++;
  }
  await batch.commit();
  console.log(`✅ Seeded ${count} stock items`);
}

// ── Master seeder ──────────────────────────────────────────────────────────────
export async function runSeeder({ force = false } = {}) {
  console.log("🌿 Dhanvantari HMS — Firebase Seeder starting…");

  if (!force) {
    const seeded = await isAlreadySeeded();
    if (seeded) {
      console.log("ℹ️  Data already seeded. Pass { force: true } to re-seed.");
      return { skipped: true };
    }
  }

  try {
    await seedMedicineLibrary();
    await seedTherapyLibrary();
    await seedStock();
    console.log("🎉 All initial data seeded successfully!");
    return { success: true };
  } catch (error) {
    console.error("❌ Seeder failed:", error);
    throw error;
  }
}

export default runSeeder;

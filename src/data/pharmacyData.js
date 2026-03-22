// ─── PHARMACY / STOCK DATABASE ──────────────────────────────────────────────
const initialStockDB = [
  { id:"MED-001", name:"Sudarshana Churna",       category:"Churna",  unit:"g",   unitSize:100,  costPrice:85,   sellingPrice:120,  currentStock:450,  minStock:100, reorderQty:500,  supplier:"Kottakkal AVS",   expiryDate:"2026-12-31", batchNo:"SC-2024-A" },
  { id:"MED-002", name:"Tribhuvankirti Rasa",      category:"Tablet",  unit:"Tab", unitSize:1,    costPrice:2.5,  sellingPrice:4,    currentStock:280,  minStock:50,  reorderQty:200,  supplier:"Baidyanath",      expiryDate:"2027-03-31", batchNo:"TR-2024-B" },
  { id:"MED-003", name:"Brahmi Vati",              category:"Tablet",  unit:"Tab", unitSize:1,    costPrice:3,    sellingPrice:5,    currentStock:60,   minStock:100, reorderQty:300,  supplier:"Dabur Ayurveda",  expiryDate:"2026-09-30", batchNo:"BV-2024-C" },
  { id:"MED-004", name:"Ashwagandha Churna",       category:"Churna",  unit:"g",   unitSize:100,  costPrice:95,   sellingPrice:140,  currentStock:800,  minStock:200, reorderQty:500,  supplier:"Himalaya Drug",   expiryDate:"2027-06-30", batchNo:"AC-2025-A" },
  { id:"MED-005", name:"Triphala Churna",          category:"Churna",  unit:"g",   unitSize:100,  costPrice:55,   sellingPrice:80,   currentStock:30,   minStock:150, reorderQty:600,  supplier:"Kottakkal AVS",   expiryDate:"2026-08-31", batchNo:"TC-2024-D" },
  { id:"MED-006", name:"Mahayogaraj Guggulu",      category:"Tablet",  unit:"Tab", unitSize:1,    costPrice:4,    sellingPrice:6.5,  currentStock:12,   minStock:50,  reorderQty:200,  supplier:"Baidyanath",      expiryDate:"2026-11-30", batchNo:"MG-2024-E" },
  { id:"MED-007", name:"Chandraprabha Vati",       category:"Tablet",  unit:"Tab", unitSize:1,    costPrice:2,    sellingPrice:3.5,  currentStock:500,  minStock:100, reorderQty:300,  supplier:"Dabur Ayurveda",  expiryDate:"2027-02-28", batchNo:"CV-2024-F" },
  { id:"MED-008", name:"Sitopaladi Churna",        category:"Churna",  unit:"g",   unitSize:100,  costPrice:65,   sellingPrice:95,   currentStock:0,    minStock:100, reorderQty:400,  supplier:"Himalaya Drug",   expiryDate:"2026-07-31", batchNo:"SC-2024-G" },
  { id:"MED-009", name:"Khadirarishta",            category:"Arishta", unit:"ml",  unitSize:450,  costPrice:110,  sellingPrice:160,  currentStock:22,   minStock:30,  reorderQty:100,  supplier:"Kottakkal AVS",   expiryDate:"2028-01-31", batchNo:"KA-2024-H" },
  { id:"MED-010", name:"Vasarishta",               category:"Arishta", unit:"ml",  unitSize:450,  costPrice:105,  sellingPrice:155,  currentStock:180,  minStock:30,  reorderQty:100,  supplier:"Baidyanath",      expiryDate:"2028-06-30", batchNo:"VA-2025-A" },
  { id:"MED-011", name:"Godanti Bhasma",           category:"Bhasma",  unit:"g",   unitSize:10,   costPrice:220,  sellingPrice:320,  currentStock:35,   minStock:20,  reorderQty:50,   supplier:"Dabur Ayurveda",  expiryDate:"2030-12-31", batchNo:"GB-2024-I" },
  { id:"MED-012", name:"Triphala Guggulu",         category:"Tablet",  unit:"Tab", unitSize:1,    costPrice:3.5,  sellingPrice:5.5,  currentStock:420,  minStock:100, reorderQty:300,  supplier:"Himalaya Drug",   expiryDate:"2027-04-30", batchNo:"TG-2025-B" },
  { id:"MED-013", name:"Arshogni Vati",            category:"Tablet",  unit:"Tab", unitSize:1,    costPrice:3,    sellingPrice:5,    currentStock:8,    minStock:50,  reorderQty:200,  supplier:"Kottakkal AVS",   expiryDate:"2026-10-31", batchNo:"AV-2024-J" },
  { id:"MED-014", name:"Avipattikar Churna",       category:"Churna",  unit:"g",   unitSize:100,  costPrice:70,   sellingPrice:105,  currentStock:550,  minStock:150, reorderQty:400,  supplier:"Baidyanath",      expiryDate:"2026-12-31", batchNo:"APC-2024-K"},
  { id:"MED-015", name:"Nishamalaki Churna",       category:"Churna",  unit:"g",   unitSize:100,  costPrice:90,   sellingPrice:135,  currentStock:90,   minStock:100, reorderQty:300,  supplier:"Dabur Ayurveda",  expiryDate:"2026-09-30", batchNo:"NC-2024-L" },
];

const initialSalesDB = [
  { id:"SALE-001", date:"2026-03-18", medicineId:"MED-001", medicineName:"Sudarshana Churna",  qty:2,   unitPrice:120,  total:240,   patientId:"AYU-001", patientName:"Priya Sharma",  paymentMode:"Cash"    },
  { id:"SALE-002", date:"2026-03-18", medicineId:"MED-003", medicineName:"Brahmi Vati",        qty:60,  unitPrice:5,   total:300,   patientId:"AYU-001", patientName:"Priya Sharma",  paymentMode:"UPI"     },
  { id:"SALE-003", date:"2026-03-19", medicineId:"MED-012", medicineName:"Triphala Guggulu",   qty:90,  unitPrice:5.5, total:495,   patientId:"AYU-002", patientName:"Rajan Kumar",   paymentMode:"Cash"    },
  { id:"SALE-004", date:"2026-03-19", medicineId:"MED-004", medicineName:"Ashwagandha Churna", qty:1,   unitPrice:140, total:140,   patientId:"AYU-002", patientName:"Rajan Kumar",   paymentMode:"Card"    },
  { id:"SALE-005", date:"2026-03-20", medicineId:"MED-007", medicineName:"Chandraprabha Vati", qty:120, unitPrice:3.5, total:420,   patientId:"",        patientName:"Walk-in",        paymentMode:"Cash"    },
  { id:"SALE-006", date:"2026-03-20", medicineId:"MED-002", medicineName:"Tribhuvankirti Rasa",qty:30,  unitPrice:4,   total:120,   patientId:"",        patientName:"Walk-in",        paymentMode:"UPI"     },
  { id:"SALE-007", date:"2026-03-21", medicineId:"MED-014", medicineName:"Avipattikar Churna", qty:2,   unitPrice:105, total:210,   patientId:"AYU-001", patientName:"Priya Sharma",  paymentMode:"UPI"     },
  { id:"SALE-008", date:"2026-03-21", medicineId:"MED-011", medicineName:"Godanti Bhasma",     qty:2,   unitPrice:320, total:640,   patientId:"AYU-001", patientName:"Priya Sharma",  paymentMode:"Cash"    },
];

const initialPurchaseDB = [
  { id:"PO-001", date:"2026-03-10", medicineId:"MED-004", medicineName:"Ashwagandha Churna",  qty:5,   unitCost:95,  total:475,  supplier:"Himalaya Drug",  status:"Received",  invoiceNo:"HIM-2024-001" },
  { id:"PO-002", date:"2026-03-12", medicineId:"MED-007", medicineName:"Chandraprabha Vati",  qty:500, unitCost:2,   total:1000, supplier:"Dabur Ayurveda", status:"Received",  invoiceNo:"DAB-2024-012" },
  { id:"PO-003", date:"2026-03-14", medicineId:"MED-010", medicineName:"Vasarishta",          qty:10,  unitCost:105, total:1050, supplier:"Baidyanath",     status:"Received",  invoiceNo:"BAI-2024-005" },
  { id:"PO-004", date:"2026-03-20", medicineId:"MED-003", medicineName:"Brahmi Vati",         qty:300, unitCost:3,   total:900,  supplier:"Dabur Ayurveda", status:"Pending",   invoiceNo:"DAB-2024-018" },
  { id:"PO-005", date:"2026-03-21", medicineId:"MED-008", medicineName:"Sitopaladi Churna",   qty:400, unitCost:65,  total:2600, supplier:"Himalaya Drug",  status:"Ordered",   invoiceNo:"HIM-2024-009" },
];


export { initialStockDB, initialSalesDB, initialPurchaseDB };

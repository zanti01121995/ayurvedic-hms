# 🏺 Dhanvantari Ayurvedic HMS — Firebase Edition

A full-featured Ayurvedic Hospital Management System built with **React 18 + Vite + Firebase**.

---

## 🚀 Quick Start

### 1. Clone / Extract the project
```bash
unzip ayurvedic-hms-firebase.zip
cd ayurvedic-hms
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Firebase
1. Go to **[console.firebase.google.com](https://console.firebase.google.com)**
2. Click **Add project** → name it `dhanvantari-hms`
3. Enable **Firestore Database** → Build → Firestore → Create database (start in **test mode** initially)
4. Enable **Authentication** → Build → Authentication → Get started → **Email/Password** → Enable
5. Click the **</>** (Web) icon → Register app → Copy `firebaseConfig`

### 4. Configure environment variables
```bash
cp .env.example .env.local
```
Edit `.env.local` and paste your Firebase values:
```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=dhanvantari-hms.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=dhanvantari-hms
VITE_FIREBASE_STORAGE_BUCKET=dhanvantari-hms.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123:web:abc
```

### 5. Run the development server
```bash
npm run dev
# Opens at http://localhost:3000
```

### 6. Create first admin account
- Open the app → click **Register** → fill in your details → select **Role: Administrator**
- Sign in with those credentials

### 7. Seed initial data
- Sign in as admin → Sidebar → **⚙ Admin Panel** → click **🌿 Seed Initial Data**
- This populates Medicine Library, Therapy Library, and sample Pharmacy Stock

---

## 📁 Project Structure

```
ayurvedic-hms/
├── .env.example                        # Environment variable template
├── .env.local                          # Your Firebase credentials (git-ignored)
├── firebase.json                       # Firebase CLI config (hosting, rules)
├── firestore.rules                     # Firestore security rules
├── firestore.indexes.json              # Composite query indexes
├── storage.rules                       # Cloud Storage rules
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                        # Entry: AuthProvider → AppProvider → App
    ├── App.jsx                         # Auth gate → LoginPage or full HMS shell
    │
    ├── firebase/
    │   ├── config.js                   # Firebase app init (reads from .env.local)
    │   ├── firestore.js                # Collection refs + CRUD services
    │   ├── auth.js                     # Auth service (login, register, logout)
    │   ├── seeder.js                   # One-time data seeder
    │   └── index.js                    # Barrel exports
    │
    ├── context/
    │   ├── AppContext.jsx              # Navigation, form state, modal visibility
    │   └── AuthContext.jsx             # Firebase auth state (user, profile, role)
    │
    ├── hooks/
    │   ├── useAuth.js                  # Firebase auth state + role checks
    │   ├── usePatients.js              # Real-time Firestore patients collection
    │   ├── usePharmacy.js              # Real-time stock, sales, purchases
    │   ├── useIsMobile.js              # Viewport width detector
    │   ├── useToast.js                 # Toast notification state
    │   ├── usePatientForm.js           # Patient form input state
    │   └── index.js                    # Barrel exports
    │
    ├── data/                           # Local seed data (also used for offline fallback)
    │   ├── constants.js                # DOSHAS, PRAKRITI, THERAPIES, FREQUENCIES
    │   ├── medicineData.js             # 10 diseases, 70+ medicines
    │   ├── patientData.js              # initialPatient, initialCaseSheet, samplePatients
    │   ├── therapyData.js              # 8 diseases, 38+ therapies
    │   ├── pharmacyData.js             # Stock, sales, purchase seed data
    │   └── index.js                    # Barrel exports
    │
    ├── utils/
    │   └── pdfExport.js                # exportPatientPDF() — browser print dialog
    │
    ├── styles/
    │   └── global.css                  # All CSS — typography, buttons, responsive
    │
    └── components/
        ├── auth/
        │   ├── LoginPage.jsx           # Sign in / Register / Forgot password
        │   ├── UserHeader.jsx          # Logged-in user badge + sign out in sidebar
        │   └── AdminPanel.jsx          # Admin: seed data, create users
        │
        ├── shared/
        │   ├── Sidebar.jsx             # Desktop nav + mobile drawer + Admin Panel link
        │   ├── Toast.jsx               # Notification toasts
        │   └── index.js
        │
        ├── dashboard/
        │   └── Dashboard.jsx           # Stats cards, banners, recent patients
        │
        ├── patients/
        │   ├── PatientList.jsx         # Searchable table — data from Firestore
        │   ├── PatientDetail.jsx       # Full patient detail with PDF export
        │   ├── PatientForm.jsx         # 5-tab registration / edit form
        │   └── index.js
        │
        ├── casesheet/
        │   └── CaseSheet.jsx           # Full Ayurvedic case sheet (10 sections)
        │
        ├── library/
        │   ├── MedicineLibrary.jsx     # Medicine reference modal (local state)
        │   ├── TherapyLibrary.jsx      # Therapy reference modal (local state)
        │   └── index.js
        │
        ├── pharmacy/
        │   └── PharmacyModule.jsx      # Stock, Sales, Purchases, Alerts
        │
        └── modals/
            └── AIAssistant.jsx         # Dhanvantari AI (Claude-powered)
```

---

## 🔑 User Roles & Permissions

| Role | Patients | Stock | Sales | Purchases | Admin Panel |
|---|---|---|---|---|---|
| **Admin** | ✅ Full | ✅ Full | ✅ Full | ✅ Full | ✅ Yes |
| **Doctor (Vaidya)** | ✅ Full | 👁 Read | 👁 Read | 👁 Read | ❌ No |
| **Pharmacist** | 👁 Read | ✅ Full | ✅ Full | ✅ Full | ❌ No |

---

## 🔥 Firebase Services Used

| Service | Purpose |
|---|---|
| **Firestore** | All data — patients, stock, sales, purchases, libraries |
| **Authentication** | Doctor / pharmacist / admin login |
| **Cloud Storage** | (Reserved) PDF uploads, patient documents |
| **Hosting** | Deploy the React build |

---

## 📊 Firestore Collections

| Collection | Contents |
|---|---|
| `patients` | Patient records with caseSheet, prescriptions, therapies |
| `stock` | Pharmacy inventory items |
| `sales` | Sales transactions |
| `purchases` | Purchase orders |
| `medicineLibrary` | Medicine reference data per condition |
| `therapyLibrary` | Therapy reference data per condition |
| `users` | User profiles with roles |

---

## 🛡 Security Rules

Deploy rules from **Firestore Console → Rules** or via CLI:

```bash
npm install -g firebase-tools
firebase login
firebase init
firebase deploy --only firestore:rules,firestore:indexes
```

---

## 🌐 Deploy to Firebase Hosting

```bash
# Build the React app
npm run build

# Deploy to Firebase Hosting
firebase deploy --only hosting
```
Your app will be live at `https://your-project-id.web.app`

---

## 💡 Development Tips

### Working offline
If Firebase is not configured, the app falls back to local state with sample data. The `samplePatients` in `src/data/patientData.js` are used as defaults.

### Adding new patient fields
1. Add the field to `initialPatient` in `src/data/patientData.js`
2. Add the input to `PatientForm.jsx`
3. Add the display to `PatientDetail.jsx`
4. Firestore will store it automatically (schema-less)

### Environment-specific configs
Use `.env.development` for a dev Firebase project and `.env.production` for production — Vite handles both automatically.

---

## 🌿 AI Doctor Setup

The AI Doctor calls the Anthropic Claude API. For production, route through a **Cloud Function** or **backend proxy** — never expose the API key client-side.

Quick setup for development only:
```env
# .env.local — DEV ONLY, never commit
VITE_ANTHROPIC_KEY=sk-ant-...
```

---

*"Swasthasya swasthya rakshanam, aturasya vikara prashamanam"*  
*Preserve the health of the healthy, cure the disease of the sick*

// ─── MEDICINE REFERENCE DATABASE ────────────────────────────────────────────
// Each condition: { medicines: [...], subConditions: { "SubName": { medicines: [...] } } }
const initialMedicineDB = {
  "Jwara (Fever)": {
    medicines: [
      { name:"Sudarshana Churna",    form:"Churna",  dose:"3g",    frequency:"Twice daily",  anupana:"Warm water",         notes:"Classic anti-pyretic" },
      { name:"Tribhuvankirti Rasa",  form:"Tablet",  dose:"125mg", frequency:"Thrice daily", anupana:"Ginger juice",       notes:"Acute fever, chills" },
      { name:"Maha Sudarshana Kwath",form:"Kwath",   dose:"30ml",  frequency:"Twice daily",  anupana:"Warm",               notes:"Chronic & malarial fever" },
      { name:"Amrutarishta",         form:"Arishta", dose:"20ml",  frequency:"Twice daily",  anupana:"Equal water",        notes:"Immunity & fever management" },
      { name:"Guduchi Satva",        form:"Powder",  dose:"500mg", frequency:"Twice daily",  anupana:"Honey & warm water", notes:"Immunomodulator" },
      { name:"Sanjivani Vati",       form:"Tablet",  dose:"250mg", frequency:"Thrice daily", anupana:"Warm water",         notes:"Ama-jwara, digestive fever" },
    ],
    subConditions: {
      "Vataja Jwara": {
        medicines: [
          { name:"Nagaradi Kwath",      form:"Kwath",  dose:"30ml",  frequency:"Twice daily", anupana:"Warm",              notes:"Vata-dominant fever" },
          { name:"Dashamoola Kwath",    form:"Kwath",  dose:"30ml",  frequency:"Twice daily", anupana:"Warm water",        notes:"Vataja ama-jwara" },
          { name:"Mahashunthyadi Kwath",form:"Kwath",  dose:"20ml",  frequency:"Twice daily", anupana:"Warm",              notes:"Fever with body ache" },
        ]
      },
      "Pittaja Jwara": {
        medicines: [
          { name:"Chandrakala Rasa",    form:"Tablet", dose:"125mg", frequency:"Twice daily", anupana:"Rose water",        notes:"Burning sensation, Pitta fever" },
          { name:"Praval Pishti",       form:"Bhasma", dose:"250mg", frequency:"Twice daily", anupana:"Honey",             notes:"High Pitta, bleeding tendency" },
          { name:"Shatavari Churna",    form:"Churna", dose:"5g",    frequency:"Twice daily", anupana:"Cold milk",         notes:"Pittaja rakta-jwara" },
        ]
      },
      "Kaphaja Jwara": {
        medicines: [
          { name:"Trikatu Churna",      form:"Churna", dose:"3g",    frequency:"Thrice daily",anupana:"Honey",             notes:"Kapha-type fever with cold" },
          { name:"Sitopaladi Churna",   form:"Churna", dose:"3g",    frequency:"Thrice daily",anupana:"Honey & ghee",      notes:"Fever with cough" },
        ]
      },
    }
  },
  "Shiro Roga (Headache / Migraine)": {
    medicines: [
      { name:"Pathyadi Kwath",           form:"Kwath",  dose:"30ml",  frequency:"Twice daily", anupana:"Warm water",   notes:"Migraine, sinusitis" },
      { name:"Brahmi Vati",              form:"Tablet", dose:"250mg", frequency:"Twice daily", anupana:"Warm milk",    notes:"Stress headache, Pitta type" },
      { name:"Godanti Bhasma",           form:"Bhasma", dose:"250mg", frequency:"Twice daily", anupana:"Honey",        notes:"Effective in migraine" },
      { name:"Saptamrita Lauha",         form:"Tablet", dose:"250mg", frequency:"Twice daily", anupana:"Triphala Kwath",notes:"Eye-related headaches" },
    ],
    subConditions: {
      "Vataja Shiro Roga": {
        medicines: [
          { name:"Shirashooladi Vajra Rasa", form:"Tablet", dose:"125mg", frequency:"Twice daily",  anupana:"Ginger juice",      notes:"Classic Vataja headache" },
          { name:"Mahavatvidhwansa Rasa",    form:"Tablet", dose:"125mg", frequency:"Thrice daily", anupana:"Ginger decoction",  notes:"Severe Vataja shiro roga" },
          { name:"Brihat Vata Chintamani",   form:"Tablet", dose:"125mg", frequency:"Once daily",   anupana:"Warm milk + honey", notes:"Chronic neurological headache" },
        ]
      },
      "Pittaja Shiro Roga": {
        medicines: [
          { name:"Bhunimbadi Kwath",    form:"Kwath",  dose:"20ml",  frequency:"Twice daily", anupana:"Warm water", notes:"Pittaja burning headache" },
          { name:"Kamdudha Rasa",       form:"Tablet", dose:"125mg", frequency:"Twice daily", anupana:"Milk",       notes:"Acidity-related head pain" },
        ]
      },
      "Ardhavabhedaka (Migraine)": {
        medicines: [
          { name:"Balachaturbhadrika Churna",form:"Churna",dose:"3g",frequency:"Twice daily",anupana:"Warm water",notes:"Specific for one-sided headache" },
          { name:"Pathyadi Kwath",     form:"Kwath", dose:"30ml",frequency:"Twice daily",anupana:"Warm water",notes:"Classic migraine formula" },
          { name:"Shirashoolari Vajra",form:"Tablet",dose:"125mg",frequency:"Twice daily",anupana:"Ginger juice",notes:"Acute migraine attacks" },
        ]
      },
    }
  },
  "Amlapitta (Gastritis / Acidity)": {
    medicines: [
      { name:"Avipattikar Churna",  form:"Churna",  dose:"3g",   frequency:"Before meals", anupana:"Cold water",    notes:"First-line acidity remedy" },
      { name:"Sutshekhar Rasa",     form:"Tablet",  dose:"125mg",frequency:"Twice daily",  anupana:"Honey & cream", notes:"Hyperacidity, vomiting" },
      { name:"Shankha Bhasma",      form:"Bhasma",  dose:"250mg",frequency:"Twice daily",  anupana:"Butter milk",   notes:"Antacid, pain relief" },
      { name:"Triphala Churna",     form:"Churna",  dose:"5g",   frequency:"At bedtime",   anupana:"Warm water",    notes:"Bowel regulation" },
      { name:"Amalaki Rasayana",    form:"Rasayana",dose:"10g",  frequency:"Once daily",   anupana:"Warm milk",     notes:"Long-term gastric healing" },
    ],
    subConditions: {
      "GERD / Acid Reflux": {
        medicines: [
          { name:"Kamdudha Rasa",    form:"Tablet",dose:"125mg",frequency:"Thrice daily",anupana:"Milk",         notes:"Burning sensation, GERD" },
          { name:"Yashtimadhu Churna",form:"Churna",dose:"3g",  frequency:"Twice daily", anupana:"Honey + ghee", notes:"Mucosal protection" },
          { name:"Drakshadi Kwath",  form:"Kwath", dose:"30ml", frequency:"Twice daily", anupana:"Warm water",   notes:"Gastritis with constipation" },
        ]
      },
      "Ulcerative Conditions": {
        medicines: [
          { name:"Yashad Bhasma",    form:"Bhasma",dose:"125mg",frequency:"Twice daily",anupana:"Honey",        notes:"Mucosal healing, peptic ulcer" },
          { name:"Shatavari Kalpa",  form:"Granules",dose:"10g",frequency:"Twice daily",anupana:"Warm milk",    notes:"Soothing, ulcer protective" },
        ]
      },
    }
  },
  "Sandhivata (Arthritis)": {
    medicines: [
      { name:"Mahayogaraj Guggulu", form:"Tablet",dose:"500mg",frequency:"Thrice daily",anupana:"Dashamoola Kwath",notes:"OA, RA, joint degeneration" },
      { name:"Rasna Saptaka Kwath", form:"Kwath", dose:"30ml", frequency:"Twice daily", anupana:"Warm water",       notes:"Anti-inflammatory" },
      { name:"Yogaraj Guggulu",     form:"Tablet",dose:"500mg",frequency:"Twice daily", anupana:"Warm water",       notes:"Chronic arthritis" },
      { name:"Ashwagandha Churna",  form:"Churna",dose:"5g",   frequency:"Twice daily", anupana:"Warm milk",        notes:"Muscle & joint strength" },
    ],
    subConditions: {
      "Ama Vata (Rheumatoid)": {
        medicines: [
          { name:"Simhanada Guggulu",   form:"Tablet",dose:"500mg",frequency:"Twice daily",  anupana:"Warm water",    notes:"Ama-vata, inflammation" },
          { name:"Amritadi Guggulu",    form:"Tablet",dose:"500mg",frequency:"Twice daily",  anupana:"Warm water",    notes:"Acute RA flares" },
          { name:"Shunthyadi Kwath",    form:"Kwath", dose:"30ml", frequency:"Twice daily",  anupana:"Warm",          notes:"Ama digestion in joints" },
        ]
      },
      "Vataja Sandhivata (OA)": {
        medicines: [
          { name:"Trayodashanga Guggulu",form:"Tablet",dose:"500mg",frequency:"Thrice daily",anupana:"Warm milk",    notes:"Vataja sandhi roga" },
          { name:"Brihat Vata Chintamani",form:"Tablet",dose:"125mg",frequency:"Once daily", anupana:"Warm milk+honey",notes:"Degenerative joint disease" },
        ]
      },
      "Vatarakta (Gout)": {
        medicines: [
          { name:"Vatari Guggulu",      form:"Tablet",dose:"500mg",frequency:"Twice daily",  anupana:"Warm water",   notes:"Gout, uric acid" },
          { name:"Punarnavadi Mandura", form:"Tablet",dose:"250mg",frequency:"Thrice daily", anupana:"Buttermilk",   notes:"Swelling, Kapha type" },
          { name:"Gokshuradi Guggulu",  form:"Tablet",dose:"500mg",frequency:"Twice daily",  anupana:"Warm water",   notes:"Uric acid clearance" },
        ]
      },
    }
  },
  "Medoroga (Obesity)": {
    medicines: [
      { name:"Triphala Guggulu",       form:"Tablet", dose:"500mg",frequency:"Thrice daily",anupana:"Warm water",  notes:"Fat metabolism, lipid control" },
      { name:"Navaka Guggulu",         form:"Tablet", dose:"500mg",frequency:"Twice daily", anupana:"Warm water",  notes:"Powerful fat reducer" },
      { name:"Medohar Vidangadi Lauha",form:"Tablet", dose:"250mg",frequency:"Twice daily", anupana:"Honey",       notes:"Obesity with anaemia" },
      { name:"Garcinia (Vrikshamla)",  form:"Capsule",dose:"500mg",frequency:"Before meals",anupana:"Warm water",  notes:"Appetite regulation" },
      { name:"Shilajit",               form:"Capsule",dose:"250mg",frequency:"Once daily",  anupana:"Warm milk",   notes:"Metabolism booster" },
    ],
    subConditions: {
      "Hypothyroid-related Obesity": {
        medicines: [
          { name:"Kanchanar Guggulu",  form:"Tablet",dose:"500mg",frequency:"Twice daily",anupana:"Warm water",   notes:"Thyroid, lymph, Kapha" },
          { name:"Punarnava Mandura",  form:"Tablet",dose:"250mg",frequency:"Twice daily",anupana:"Buttermilk",   notes:"Water retention, swelling" },
        ]
      },
      "Dyslipidaemia": {
        medicines: [
          { name:"Arogyavardhini Vati",form:"Tablet",dose:"250mg",frequency:"Twice daily",anupana:"Warm water",   notes:"Liver-lipid metabolism" },
          { name:"Varanadi Kwath",     form:"Kwath", dose:"30ml", frequency:"Twice daily",anupana:"Warm water",   notes:"Kapha medoroga, lipid" },
        ]
      },
    }
  },
  "Prameha / Madhumeha (Diabetes)": {
    medicines: [
      { name:"Chandraprabha Vati",   form:"Tablet",dose:"500mg",frequency:"Twice daily",  anupana:"Warm water",    notes:"Classic Prameha remedy" },
      { name:"Nishamalaki Churna",   form:"Churna",dose:"5g",   frequency:"Twice daily",  anupana:"Cold water",    notes:"Blood sugar regulation" },
      { name:"Meshashringi Churna",  form:"Churna",dose:"3g",   frequency:"Before meals", anupana:"Water",         notes:"Gymnema, sugar blocker" },
      { name:"Karela Extract",       form:"Capsule",dose:"500mg",frequency:"Before meals",anupana:"Water",         notes:"Insulin sensitizer" },
      { name:"Vijayasara (Kino)",    form:"Churna",dose:"3g",   frequency:"Twice daily",  anupana:"Cold water",    notes:"Anti-diabetic wood extract" },
    ],
    subConditions: {
      "Diabetic Neuropathy": {
        medicines: [
          { name:"Trivanga Bhasma",        form:"Bhasma",dose:"125mg",frequency:"Twice daily",anupana:"Honey",          notes:"Neuropathy & glucose control" },
          { name:"Vasanta Kusumakar Rasa", form:"Tablet",dose:"125mg",frequency:"Once daily", anupana:"Honey & ghee",   notes:"Rejuvenative, neuropathy" },
          { name:"Ashwagandha Churna",     form:"Churna",dose:"5g",   frequency:"Twice daily",anupana:"Warm milk",      notes:"Nerve tonic" },
        ]
      },
      "Diabetic Nephropathy": {
        medicines: [
          { name:"Gokshuradi Guggulu", form:"Tablet",dose:"500mg",frequency:"Twice daily",anupana:"Warm water",  notes:"Kidney protective" },
          { name:"Punarnava Mandura",  form:"Tablet",dose:"250mg",frequency:"Twice daily",anupana:"Buttermilk",  notes:"Renal edema, proteinuria" },
        ]
      },
    }
  },
  "Kasa (Cough / Respiratory)": {
    medicines: [
      { name:"Sitopaladi Churna",  form:"Churna",  dose:"3g",  frequency:"Thrice daily",anupana:"Honey & ghee",         notes:"All types of cough, cold" },
      { name:"Talisadi Churna",    form:"Churna",  dose:"3g",  frequency:"Thrice daily",anupana:"Honey & ginger",        notes:"Chronic cough, bronchitis" },
      { name:"Vasarishta",         form:"Arishta", dose:"20ml",frequency:"After meals",  anupana:"Equal water",           notes:"Asthma, kasa" },
      { name:"Agastya Rasayana",   form:"Rasayana",dose:"10g", frequency:"Once daily",   anupana:"Warm water or milk",    notes:"Chronic respiratory issues" },
    ],
    subConditions: {
      "Vataja Kasa (Dry Cough)": {
        medicines: [
          { name:"Vasa Avaleha",       form:"Avaleha",dose:"10g",frequency:"Twice daily",anupana:"Warm water", notes:"Haemoptysis, dry cough" },
          { name:"Kanakasava",         form:"Asava",  dose:"20ml",frequency:"After meals",anupana:"Equal water",notes:"Shwasa, dry kasa" },
        ]
      },
      "Kaphaja Kasa (Productive Cough)": {
        medicines: [
          { name:"Pushkarmool Churna", form:"Churna",dose:"3g",  frequency:"Twice daily",anupana:"Honey",      notes:"Bronchitis, pleurisy" },
          { name:"Trikatu Churna",     form:"Churna",dose:"2g",  frequency:"Thrice daily",anupana:"Honey",     notes:"Expectorant, Kapha liquefaction" },
        ]
      },
      "Shwasa (Asthma)": {
        medicines: [
          { name:"Swasakuthar Rasa",   form:"Tablet",dose:"125mg",frequency:"Twice daily",anupana:"Honey & ghee",notes:"Asthma (Shwasa)" },
          { name:"Chyavanprash",       form:"Avaleha",dose:"10g", frequency:"Twice daily",anupana:"Warm milk",   notes:"Lung tonic, preventive" },
          { name:"Vasaka Swarasa",     form:"Juice",  dose:"10ml",frequency:"Twice daily",anupana:"Honey",       notes:"Acute bronchospasm" },
        ]
      },
    }
  },
  "Kustha (Skin Disorders)": {
    medicines: [
      { name:"Khadirarishta",          form:"Arishta",dose:"20ml",frequency:"After meals",anupana:"Equal water", notes:"Kushtha, eczema, psoriasis" },
      { name:"Arogyavardhini Vati",    form:"Tablet", dose:"250mg",frequency:"Twice daily",anupana:"Warm water", notes:"Liver-skin connection" },
      { name:"Mahamanjishthadi Kwath", form:"Kwath",  dose:"30ml",frequency:"Twice daily", anupana:"Warm water", notes:"Blood purifier, Pitta skin" },
    ],
    subConditions: {
      "Vicharchika (Eczema)": {
        medicines: [
          { name:"Gandhak Rasayana",   form:"Tablet", dose:"500mg",frequency:"Twice daily",anupana:"Warm milk",  notes:"Scabies, infected eczema" },
          { name:"Haridra Khanda",     form:"Granules",dose:"10g", frequency:"Twice daily",anupana:"Warm milk",  notes:"Urticaria, allergic skin" },
          { name:"Panchtikta Ghrita",  form:"Ghrita", dose:"10ml", frequency:"Before meals",anupana:"Warm water",notes:"Deep chronic eczema" },
        ]
      },
      "Psoriasis (Ekakushtha)": {
        medicines: [
          { name:"Kaishor Guggulu",    form:"Tablet",dose:"500mg",frequency:"Twice daily",anupana:"Warm water",  notes:"Psoriasis, chronic kushtha" },
          { name:"Neem Capsule",       form:"Capsule",dose:"500mg",frequency:"Twice daily",anupana:"Warm water",  notes:"Blood purifier, anti-microbial" },
        ]
      },
      "Shwitra (Vitiligo / Leucoderma)": {
        medicines: [
          { name:"Bakuchi Churna",     form:"Churna",dose:"3g",  frequency:"Twice daily",anupana:"Warm water",   notes:"Leucoderma, vitiligo" },
          { name:"Bakuchi Oil",        form:"Oil",    dose:"External",frequency:"Daily",  anupana:"Apply locally",notes:"Topical for white patches" },
        ]
      },
    }
  },
  "Manasika Roga (Mental Health)": {
    medicines: [
      { name:"Brahmi Vati",      form:"Tablet", dose:"250mg",frequency:"Twice daily", anupana:"Warm milk",     notes:"Memory, stress, anxiety" },
      { name:"Ashwagandha Churna",form:"Churna",dose:"5g",   frequency:"Once daily",  anupana:"Warm milk+honey",notes:"Adaptogen, nervine tonic" },
      { name:"Saraswatarishta",  form:"Arishta",dose:"20ml", frequency:"After meals", anupana:"Equal water",   notes:"Memory, concentration" },
      { name:"Shankhpushpi Syrup",form:"Syrup", dose:"10ml", frequency:"Twice daily", anupana:"Warm water",    notes:"Brain tonic, anxiety" },
    ],
    subConditions: {
      "Nidranasha (Insomnia)": {
        medicines: [
          { name:"Jatamansi Churna",   form:"Churna",dose:"3g",   frequency:"At bedtime", anupana:"Warm milk",   notes:"Insomnia, hysteria" },
          { name:"Sarpagandha Churna", form:"Churna",dose:"1g",   frequency:"At bedtime", anupana:"Warm water",  notes:"Hypertension, insomnia" },
          { name:"Tagara Churna",      form:"Churna",dose:"3g",   frequency:"At bedtime", anupana:"Warm milk",   notes:"Sedative, calming" },
        ]
      },
      "Vishada (Depression)": {
        medicines: [
          { name:"Manasamitra Vatakam",form:"Tablet",dose:"500mg",frequency:"Twice daily",anupana:"Warm milk",   notes:"Depression, schizophrenia" },
          { name:"Unmadagajankusha Rasa",form:"Tablet",dose:"125mg",frequency:"Once daily",anupana:"Brahmi Kwath",notes:"Severe mental disorders" },
        ]
      },
      "Apasmara (Epilepsy)": {
        medicines: [
          { name:"Sarpagandha Vati",   form:"Tablet",dose:"500mg",frequency:"Twice daily",anupana:"Warm water",  notes:"Epilepsy, convulsions" },
          { name:"Brahmi Ghrita",      form:"Ghrita",dose:"10ml", frequency:"Twice daily",anupana:"Warm water",  notes:"Cognitive support, seizures" },
        ]
      },
    }
  },
  "Arsha (Piles / Haemorrhoids)": {
    medicines: [
      { name:"Arshogni Vati",   form:"Tablet", dose:"500mg",frequency:"Twice daily",  anupana:"Buttermilk",  notes:"Bleeding & non-bleeding piles" },
      { name:"Kankayan Vati",   form:"Tablet", dose:"500mg",frequency:"Thrice daily", anupana:"Warm water",  notes:"All types of Arsha" },
      { name:"Abhayarishta",    form:"Arishta",dose:"20ml", frequency:"After meals",  anupana:"Equal water", notes:"Constipation-related piles" },
      { name:"Triphala Churna", form:"Churna", dose:"5g",   frequency:"At bedtime",   anupana:"Warm water",  notes:"Bowel regulation" },
    ],
    subConditions: {
      "Raktarsha (Bleeding Piles)": {
        medicines: [
          { name:"Nagakesara Churna",  form:"Churna",dose:"3g",  frequency:"Twice daily",anupana:"Butter",     notes:"Bleeding haemorrhoids" },
          { name:"Bolbaddha Rasa",     form:"Tablet",dose:"250mg",frequency:"Twice daily",anupana:"Honey",      notes:"Haemostatic, acute bleeding" },
        ]
      },
      "Shushkarsha (Dry Piles)": {
        medicines: [
          { name:"Chitraka Haritaki",  form:"Avaleha",dose:"10g",frequency:"Twice daily",anupana:"Warm water", notes:"Dry piles, fissures" },
          { name:"Panchsakar Churna",  form:"Churna", dose:"5g", frequency:"At bedtime", anupana:"Warm water", notes:"Constipation with dry piles" },
        ]
      },
    }
  },
};

// ─── PATIENT INITIAL STATE ────────────────────────────────────────────────────

export { initialMedicineDB };

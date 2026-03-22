// ─── THERAPY REFERENCE DATABASE ─────────────────────────────────────────────
const initialTherapyDB = {
  "Jwara (Fever)": {
    therapies: [
      { name:"Sarvanga Abhyanga", type:"External", duration:"20-30 min", frequency:"Daily", materials:"Sesame oil / Dashamoola Taila", procedure:"Gentle full-body warm oil massage to reduce body ache and improve circulation during fever recovery.", benefits:"Reduces body pain, improves circulation, aids toxin removal", contraindications:"Avoid during acute high fever (>102°F), chills", notes:"Use only during sub-acute or recovery phase of fever" },
      { name:"Sweda (Sudation)", type:"External", duration:"10-15 min", frequency:"Daily", materials:"Dashamoola Kwath steam", procedure:"Steam therapy post-abhyanga to induce sweating and expel toxins. Use Dashamoola herbal steam.", benefits:"Expels Ama (toxins), reduces chills, breaks fever", contraindications:"Avoid in debilitated patients, Pitta disorders, bleeding", notes:"Nadi Sweda (local steam) preferred in mild fever" },
    ],
    subConditions: {
      "Vataja Jwara": {
        therapies: [
          { name:"Abhyanga with Bala Taila", type:"External", duration:"30 min", frequency:"Daily", materials:"Bala Taila, warm", procedure:"Warm oil massage concentrating on joints and spine to pacify aggravated Vata during fever.", benefits:"Reduces body ache, pacifies Vata, improves sleep", contraindications:"Active high fever", notes:"Ideal in fever with severe body pain and stiffness" },
          { name:"Bashpa Sweda", type:"External", duration:"15 min", frequency:"Daily", materials:"Dashamoola herbal steam", procedure:"Herbal steam bath to induce sweating and expel Vata from channels.", benefits:"Breaks Vata-type chills, reduces rigidity", contraindications:"Pitta conditions, exhaustion", notes:"" },
        ]
      },
      "Pittaja Jwara": {
        therapies: [
          { name:"Shiro Lepa (Cool Paste)", type:"External", duration:"30 min", frequency:"Daily", materials:"Sandalwood, Chandana, rose water", procedure:"Application of cooling herbal paste on head and forehead to reduce Pitta-dominant fever and burning sensation.", benefits:"Reduces head heat, soothes burning, calms Pitta", contraindications:"Scalp infections, cold-type fever", notes:"Effective for fever with burning sensation and irritability" },
          { name:"Parisheka (Cool Shower)", type:"External", duration:"10-15 min", frequency:"Twice daily", materials:"Chandana Kwath, cool water", procedure:"Pouring of medicated cool liquid over the body to reduce Pitta and body temperature.", benefits:"Immediate cooling, calms Pitta, reduces temperature", contraindications:"Vataja fever, chills", notes:"Use chandana or ushira-infused water" },
        ]
      },
    }
  },
  "Shiro Roga (Headache / Migraine)": {
    therapies: [
      { name:"Shirodhara", type:"Panchakarma", duration:"45-60 min", frequency:"Daily for 7-14 days", materials:"Sesame oil / Ksheerabala Taila / buttermilk", procedure:"Continuous stream of warm medicated oil poured in a gentle oscillating manner over the forehead (ajna chakra) from a suspended vessel.", benefits:"Relieves stress headache, migraine, insomnia, anxiety, CNS disorders", contraindications:"Scalp wounds, acute fever, pregnancy (first trimester)", notes:"Most effective Ayurvedic therapy for headache. Use Ksheerabala for Vata, butter milk for Pitta" },
      { name:"Nasya", type:"Panchakarma", duration:"20-30 min", frequency:"Daily for 7 days", materials:"Anu Taila, Shadbindu Taila", procedure:"Instillation of medicated oil through nostrils after face massage and steam. 3-5 drops per nostril with patient lying supine.", benefits:"Clears sinus, reduces headache, improves sense organs", contraindications:"Acute cold, bleeding disorders, pregnancy", notes:"Perform on empty stomach in morning. Best for Vataja & sinusitis headache" },
      { name:"Shiro Abhyanga", type:"External", duration:"20-30 min", frequency:"2-3 times/week", materials:"Brahmi Taila, Mahabhringraj Taila", procedure:"Systematic scalp and head massage with medicated oil, covering crown, temples and nape of neck.", benefits:"Reduces tension headache, improves circulation, calms mind", contraindications:"Scalp infections, open wounds", notes:"Excellent for stress-induced and chronic headache" },
      { name:"Shiro Lepa", type:"External", duration:"30-45 min", frequency:"Daily during acute phase", materials:"Chandana, Amalaki, rose water paste", procedure:"Application of herbal paste on scalp and head, wrapped with plantain leaf to retain moisture.", benefits:"Cools Pitta, reduces burning headache, soothes scalp", contraindications:"Scalp infections, cold-dominant headache", notes:"Best for Pittaja headache with burning and heat" },
    ],
    subConditions: {
      "Ardhavabhedaka (Migraine)": {
        therapies: [
          { name:"Shirodhara (Takra)", type:"Panchakarma", duration:"45 min", frequency:"Daily for 14 days", materials:"Medicated buttermilk (Takra)", procedure:"Shirodhara with medicated buttermilk (amalaki + brahmi infused) specifically for one-sided migraine headache.", benefits:"Highly effective for migraine, reduces frequency and intensity", contraindications:"Acute attack phase", notes:"Takra Shirodhara is classic for Pittaja migraine" },
          { name:"Nasya (Pratimarsha)", type:"Panchakarma", duration:"5-10 min", frequency:"Daily", materials:"Anu Taila", procedure:"Daily nasal administration of 2 drops of Anu Taila in each nostril as preventive therapy for migraine.", benefits:"Prevents migraine attacks, clears channels", contraindications:"Bleeding disorders", notes:"Pratimarsha Nasya is safe for daily use" },
          { name:"Siravyadha (Bloodletting)", type:"Panchakarma", duration:"30-45 min", frequency:"Once monthly", materials:"Sterile needle, leech", procedure:"Controlled bloodletting from temporal veins or leech application near the painful area for acute Pittaja migraine.", benefits:"Immediate relief in severe migraines with throbbing", contraindications:"Anaemia, bleeding disorders, pregnancy", notes:"Only by trained practitioner. Highly effective for chronic cases" },
        ]
      },
      "Sinusitis-related Headache": {
        therapies: [
          { name:"Nasya (Shodhana)", type:"Panchakarma", duration:"30 min", frequency:"Daily for 7 days", materials:"Shadbindu Taila", procedure:"Cleansing nasal drops with prior face massage and steam inhalation to clear sinus blockage causing headache.", benefits:"Clears sinuses, reduces pressure headache, improves breathing", contraindications:"Acute fever, nasal bleeding", notes:"Follow with steam inhalation for better results" },
          { name:"Karna Purana", type:"External", duration:"15-20 min", frequency:"Daily", materials:"Warm Bilva Taila", procedure:"Filling the ear canal with warm medicated oil and retaining for 10-15 minutes to address referred ear-sinus headache.", benefits:"Relieves ear-sinus pressure headaches, tinnitus", contraindications:"Ear infections, perforated eardrum", notes:"" },
        ]
      },
    }
  },
  "Sandhivata (Arthritis)": {
    therapies: [
      { name:"Abhyanga", type:"External", duration:"30-45 min", frequency:"Daily", materials:"Mahanarayana Taila, Ksheerabala Taila", procedure:"Full body warm oil massage with specific focus on affected joints, using long strokes in the direction of hair follicles.", benefits:"Reduces joint pain, stiffness, improves mobility, pacifies Vata", contraindications:"Acute inflammation, skin infections, fever", notes:"Best done early morning followed by steam therapy" },
      { name:"Janu Basti", type:"External", duration:"30-45 min", frequency:"Daily for 7-14 days", materials:"Dough ring, warm Mahanarayana Taila", procedure:"A dough ring placed around the knee joint filled with warm medicated oil and retained for 30-40 minutes.", benefits:"Reduces knee pain, cartilage nourishment, joint stiffness", contraindications:"Skin diseases around knee, edema, infection", notes:"Specific for knee osteoarthritis. Can be done as Kati Basti for spine" },
      { name:"Kizhi (Patra Pinda Sweda)", type:"External", duration:"45-60 min", frequency:"Daily for 7-14 days", materials:"Herbal leaves (Eranda, Nirgundi), rice, sesame oil", procedure:"Hot poultices of herbal leaves, cooked rice or sand applied rhythmically to joints while continuously dipped in warm medicated oil.", benefits:"Reduces inflammation, swelling, pain; improves joint flexibility", contraindications:"Acute fever, Pitta conditions, skin ulcers", notes:"Patra Pinda Sweda (leaf bundle) best for arthritis" },
      { name:"Basti (Vata-specific)", type:"Panchakarma", duration:"20-30 min", frequency:"Alternate days (Kala Basti protocol)", materials:"Dashamoola Kwath, Sesame oil", procedure:"Medicated enema using combination of Anuvasana (oil) and Kashaya (decoction) Basti to pacify systemic Vata causing arthritis.", benefits:"Root cause treatment for Vataja Sandhivata, reduces systemic inflammation", contraindications:"Diarrhea, rectal bleeding, colitis", notes:"Kala Basti (15 Bastis) is the ideal protocol for arthritis" },
    ],
    subConditions: {
      "Ama Vata (Rheumatoid Arthritis)": {
        therapies: [
          { name:"Ruksha Sweda (Dry Fomentation)", type:"External", duration:"20-30 min", frequency:"Daily", materials:"Sand bolus (Baluka Sweda), brick fomentation", procedure:"Dry heat application (without oil) to digest Ama in joints. Avoid oil in acute Ama Vata.", benefits:"Digests Ama, reduces morning stiffness, joint swelling", contraindications:"Pitta constitution, burning sensations", notes:"Critical: avoid oil/Snehana in acute Ama Vata phase" },
          { name:"Virechana", type:"Panchakarma", duration:"1-3 days", frequency:"Once per course", materials:"Trivrit Lehya, Castor oil", procedure:"Therapeutic purgation to cleanse Pitta channels and remove Ama from the gut and joints.", benefits:"Removes root Ama, reduces inflammation, long-term relief", contraindications:"Debility, diarrhea, rectal disorders", notes:"Should be preceded by proper Snehana & Swedana" },
          { name:"Agni Karma", type:"External", duration:"20-30 min", frequency:"Weekly", materials:"Shalaka (metal rod)", procedure:"Controlled heat cauterization at painful joint points to stimulate local circulation and reduce Ama.", benefits:"Quick pain relief, breaks Ama deposits in joints", contraindications:"Pitta constitution, bleeding disorders", notes:"Requires trained practitioner" },
        ]
      },
      "Vataja Sandhivata (Osteoarthritis)": {
        therapies: [
          { name:"Pizhichil", type:"Panchakarma", duration:"60-90 min", frequency:"Daily for 14 days", materials:"Ksheerabala Taila, 2-4 litres", procedure:"Continuous stream of warm medicated oil poured over entire body by multiple therapists simultaneously — the 'oil bath' therapy.", benefits:"Deep joint nourishment, severe Vata disorders, rejuvenation", contraindications:"Obesity, Kapha disorders, acute fever", notes:"Most nourishing Panchakarma; ideal for degenerative arthritis" },
          { name:"Navarakizhi", type:"External", duration:"60-90 min", frequency:"Daily for 14 days", materials:"Navara rice, milk, herbal decoction", procedure:"Massage with boluses of Navara rice cooked in milk and herbal decoction. Applied warm to joints and body.", benefits:"Nourishes muscles and joints, reduces degeneration, builds tissue", contraindications:"Diabetes, obesity, Kapha disorders", notes:"Highly nourishing; specific for degenerative and neurological conditions" },
        ]
      },
      "Vatarakta (Gout)": {
        therapies: [
          { name:"Lepa (Herbal Paste)", type:"External", duration:"1-2 hours", frequency:"Daily", materials:"Guduchi, Triphala paste, sandal powder", procedure:"Application of cooling herbal paste over inflamed gouty joints to reduce heat, redness and swelling.", benefits:"Reduces uric acid deposits, cools inflammation, relieves burning", contraindications:"Open wounds, skin infections", notes:"Change paste every 2-3 hours during acute phase" },
          { name:"Raktamokshana", type:"Panchakarma", duration:"30-45 min", frequency:"Once per course", materials:"Leech, sterile needles", procedure:"Therapeutic bloodletting (leech therapy preferred) over inflamed gouty joint to remove vitiated blood causing Vatarakta.", benefits:"Immediate relief in acute gout, removes vitiated Rakta", contraindications:"Anaemia, bleeding disorders, thin patients", notes:"Leech therapy most effective for Vatarakta with Pitta involvement" },
        ]
      },
    }
  },
  "Medoroga (Obesity)": {
    therapies: [
      { name:"Udwarthanam", type:"External", duration:"45-60 min", frequency:"Daily for 14-21 days", materials:"Triphala churna, Kola Kulathadi Churna, herbal powder", procedure:"Vigorous deep-tissue dry powder massage done in the opposite direction of hair follicles (upward strokes) to breakdown subcutaneous fat.", benefits:"Reduces fat, tones skin, improves circulation, reduces cellulite, removes Kapha", contraindications:"Thin patients (Vata constitution), dry skin, skin wounds", notes:"Unlike Abhyanga, done without oil. Signature Kapha-reducing therapy" },
      { name:"Swedana (Herbal Steam)", type:"External", duration:"15-20 min", frequency:"Daily", materials:"Triphala, Guduchi steam", procedure:"Herbal steam bath using fat-reducing herbs to induce sweating and mobilize fat deposits.", benefits:"Mobilizes fat, reduces Kapha, improves metabolism", contraindications:"Pregnancy, hypertension, heart disease", notes:"Combine with Udwarthanam for best results" },
      { name:"Virechana", type:"Panchakarma", duration:"1-3 days", frequency:"Once per course", materials:"Trivrit Lehya, Castor oil", procedure:"Therapeutic purgation to cleanse gut, remove excess Kapha and Pitta, and reset digestive fire (Agni).", benefits:"Resets metabolism, removes Ama, reduces fat absorption", contraindications:"Debility, IBS, diarrhea", notes:"Most effective Panchakarma for Medoroga" },
      { name:"Basti (Lekhana)", type:"Panchakarma", duration:"20-30 min", frequency:"Alternate days", materials:"Triphala Kwath, Dashamoola", procedure:"Lekhana (scraping) Basti using astringent and fat-reducing herbs to cleanse colon and reduce fat absorption.", benefits:"Reduces abdominal fat, improves gut microbiome, systemic fat reduction", contraindications:"Rectal bleeding, colitis", notes:"Lekhana Basti specific for obesity differs from Vata-pacifying Basti" },
    ],
    subConditions: {}
  },
  "Prameha / Madhumeha (Diabetes)": {
    therapies: [
      { name:"Udwarthanam", type:"External", duration:"45-60 min", frequency:"Daily for 14 days", materials:"Triphala, Kola Kulathadi Churna", procedure:"Dry powder massage to improve insulin sensitivity, peripheral circulation and reduce obesity associated with diabetes.", benefits:"Improves peripheral circulation, reduces weight, tones muscles", contraindications:"Diabetic ulcers, neuropathy wounds, thin patients", notes:"Essential for obese diabetic patients (Sthula Pramehi)" },
      { name:"Abhyanga with specific Taila", type:"External", duration:"30 min", frequency:"Daily", materials:"Neem Taila, Karpasasthyadi Taila", procedure:"Oil massage with specific anti-diabetic oils to nourish skin, improve circulation and prevent diabetic complications.", benefits:"Prevents neuropathy, improves skin health, reduces dryness", contraindications:"Diabetic foot ulcers, infections", notes:"Use gentle pressure around feet and extremities" },
      { name:"Basti (Vata-Kapha)", type:"Panchakarma", duration:"20-30 min", frequency:"Alternate days", materials:"Dashamoola, Triphala Kwath blend", procedure:"Combination basti to address both Vata (neurological) and Kapha (metabolic) components of Madhumeha.", benefits:"Reduces blood sugar, addresses neuropathy, improves digestion", contraindications:"Diarrhea, rectal bleeding", notes:"Kala Basti protocol (15 Bastis) recommended" },
      { name:"Yoga Basti", type:"Panchakarma", duration:"8 days", frequency:"Once per course", materials:"8 Bastis alternating oil and decoction", procedure:"Classical 8-Basti protocol (1 Anuvasana + 6 Kashaya + 1 Anuvasana) for comprehensive Prameha management.", benefits:"Comprehensive dosha correction, blood sugar regulation", contraindications:"Acute illness, rectal disorders", notes:"Classic Ayurvedic protocol for Madhumeha" },
    ],
    subConditions: {
      "Diabetic Neuropathy": {
        therapies: [
          { name:"Pizhichil", type:"Panchakarma", duration:"60 min", frequency:"Daily for 14 days", materials:"Ksheerabala Taila, Dhanwantaram Taila", procedure:"Continuous warm oil bath with neuro-protective oils specifically for peripheral neuropathy and sensory loss.", benefits:"Nourishes nerves, restores sensation, reduces burning and tingling", contraindications:"Obesity, Kapha conditions", notes:"Navarakizhi can be combined for maximum nerve nourishment" },
          { name:"Navarakizhi", type:"External", duration:"60 min", frequency:"Daily for 14 days", materials:"Navara rice, milk, Bala Kwath", procedure:"Nourishing rice bolus massage to restore nerve function and muscle wasting in diabetic neuropathy.", benefits:"Rebuilds myelin, restores motor function, reduces wasting", contraindications:"High blood sugar (>300), infections", notes:"Best for advanced neuropathy with muscle wasting" },
        ]
      },
    }
  },
  "Kasa (Cough / Respiratory)": {
    therapies: [
      { name:"Nasya", type:"Panchakarma", duration:"20-30 min", frequency:"Daily for 7 days", materials:"Anu Taila, Shadbindu Taila", procedure:"Nasal oil administration after face massage and steam inhalation to clear respiratory channels and reduce Kapha.", benefits:"Clears airways, reduces mucus, improves breathing", contraindications:"Acute fever, nasal bleeding, pregnancy", notes:"Best done in morning on empty stomach" },
      { name:"Vamana (Therapeutic Emesis)", type:"Panchakarma", duration:"1 day procedure", frequency:"Once per course", materials:"Madanaphala, Yashtimadhu Kwath", procedure:"Controlled therapeutic vomiting to expel excess Kapha from respiratory tract and stomach. Major Panchakarma procedure.", benefits:"Root treatment for Kaphaja Kasa, clears chest Kapha, treats chronic asthma", contraindications:"Children, elderly, heart disease, pregnancy, Vata conditions", notes:"Requires 3-5 days preparation (Snehapana). Only by qualified Vaidya" },
      { name:"Dhoomapana (Medicated Smoking)", type:"External", duration:"5-10 min", frequency:"Daily (3 sessions)", materials:"Haridra, Vacha, medicinal herbs", procedure:"Inhalation of medicated smoke through special Dhooma Netra pipe to dry up Kapha in respiratory channels.", benefits:"Dries excess Kapha, improves voice, clears bronchi", contraindications:"Pitta conditions, bleeding, pregnancy, children", notes:"Not actual smoking — medicated herbal fume therapy" },
      { name:"Karna Purana", type:"External", duration:"15-20 min", frequency:"Daily", materials:"Bilva Taila, Nirgundi Taila", procedure:"Warm medicated oil instilled into ear canal and retained, addressing ear-throat-sinus connections in respiratory disorders.", benefits:"Reduces referred throat pain, clears eustachian tube", contraindications:"Ear infections, perforated eardrum", notes:"" },
    ],
    subConditions: {
      "Shwasa (Asthma)": {
        therapies: [
          { name:"Vamana", type:"Panchakarma", duration:"1 day", frequency:"Once per course (seasonal)", materials:"Madanaphala Churna, Vacha", procedure:"Seasonal Vamana (especially in Vasanta/spring) to expel accumulated Kapha from lungs causing asthma.", benefits:"Long-term asthma control, reduces frequency of attacks", contraindications:"Acute attack, elderly, children, cardiac conditions", notes:"Most powerful treatment for chronic Kaphaja Shwasa" },
          { name:"Shirodhara (Takra)", type:"Panchakarma", duration:"45 min", frequency:"Daily for 7 days", materials:"Medicated buttermilk", procedure:"Buttermilk Shirodhara to calm the nervous system and reduce anxiety-triggered asthma attacks.", benefits:"Reduces stress-triggered bronchospasm, calms nervous system", contraindications:"Cold weather without proper covering", notes:"Effective for psychosomatic asthma" },
        ]
      },
      "Kaphaja Kasa (Productive Cough)": {
        therapies: [
          { name:"Kizhi (Valuka Sweda)", type:"External", duration:"20-30 min", frequency:"Daily", materials:"Sand bolus, Eranda leaves", procedure:"Dry sand bolus fomentation on chest to dry up excess Kapha and improve expectoration.", benefits:"Reduces chest congestion, improves expectoration, dries Kapha", contraindications:"Pitta disorders, thin patients", notes:"Valuka (sand) sweda preferred for Kapha conditions" },
        ]
      },
    }
  },
  "Manasika Roga (Mental Health)": {
    therapies: [
      { name:"Shirodhara", type:"Panchakarma", duration:"45-60 min", frequency:"Daily for 14-21 days", materials:"Ksheerabala Taila, Brahmi Taila, Takra", procedure:"Continuous stream of warm medicated oil or buttermilk over the forehead, inducing deep relaxation of mind and nervous system.", benefits:"Anxiety, depression, insomnia, PTSD, stress disorders, neurological conditions", contraindications:"Acute fever, scalp wounds, pregnancy (1st trimester)", notes:"Most important therapy for mental disorders. Oil for Vata, Takra for Pitta" },
      { name:"Shiro Abhyanga", type:"External", duration:"20-30 min", frequency:"Daily or alternate days", materials:"Brahmi Taila, Mahabhringraj Taila", procedure:"Deep scalp and head massage stimulating marma points on head to calm nervous system.", benefits:"Reduces anxiety, improves sleep, calms hyperactive mind", contraindications:"Scalp infections", notes:"Can be self-administered daily for maintenance" },
      { name:"Nasya (Pratimarsha)", type:"Panchakarma", duration:"10 min", frequency:"Daily", materials:"Anu Taila, Brahmi Ghrita", procedure:"Daily nasal administration of 2 drops of medicated oil or ghee to nourish brain tissue and calm mental agitation.", benefits:"Improves memory, reduces anxiety, nourishes brain", contraindications:"Acute cold, fever", notes:"Brahmi Ghrita nasal drops for depression and memory disorders" },
      { name:"Pada Abhyanga", type:"External", duration:"15-20 min", frequency:"Daily before sleep", materials:"Ksheerabala Taila, warm", procedure:"Warm oil massage of feet, especially the sole (Kshipra marma), before sleep to induce relaxation and improve sleep quality.", benefits:"Excellent for insomnia, reduces anxiety, grounds Vata", contraindications:"Foot wounds, infections", notes:"Simple home therapy with great efficacy for sleep and stress" },
    ],
    subConditions: {
      "Nidranasha (Insomnia)": {
        therapies: [
          { name:"Takra Shirodhara", type:"Panchakarma", duration:"45 min", frequency:"Daily for 14 days", materials:"Medicated buttermilk with Brahmi, Amalaki", procedure:"Buttermilk Shirodhara specifically for insomnia caused by Pitta or stress. Cooling and deeply calming.", benefits:"Restores sleep pattern, reduces hyperstimulation, calms Pitta mind", contraindications:"Kapha constitution, winter season (without adjustments)", notes:"Best for insomnia with anxiety and heat" },
          { name:"Pada Abhyanga + Shiro Lepa", type:"External", duration:"30 min", frequency:"Daily at bedtime", materials:"Ksheerabala Taila, Sandalwood paste", procedure:"Foot oil massage combined with cooling paste on head — a twin therapy specifically for inducing natural sleep.", benefits:"Rapid onset of natural sleep, reduces racing thoughts", contraindications:"Scalp wounds", notes:"" },
        ]
      },
      "Vishada (Depression)": {
        therapies: [
          { name:"Shirodhara (Oil)", type:"Panchakarma", duration:"60 min", frequency:"Daily for 21 days", materials:"Brahmi Taila, Ashwagandha Taila blend", procedure:"Extended Shirodhara with neuro-tonic oils to treat depression, motivation loss and cognitive decline.", benefits:"Elevates mood, restores motivation, supports dopamine balance", contraindications:"Acute psychosis, fever", notes:"Must be accompanied by counseling and lifestyle changes" },
          { name:"Udvartana + Abhyanga", type:"External", duration:"45 min", frequency:"3 times/week", materials:"Sesame oil, stimulating powders", procedure:"Combination of invigorating powder massage and warm oil massage to stimulate body energy and combat lethargy of depression.", benefits:"Energizes body, reduces Kapha-induced lethargy, improves self-image", contraindications:"Vata constitution, dry skin", notes:"Good for Kapha-type depression with heaviness and lethargy" },
        ]
      },
    }
  },
  "Kustha (Skin Disorders)": {
    therapies: [
      { name:"Raktamokshana", type:"Panchakarma", duration:"30-45 min", frequency:"Once per course (monthly)", materials:"Leech, sterile instruments", procedure:"Therapeutic bloodletting via leech therapy over affected skin areas to remove vitiated blood causing skin disorders.", benefits:"Removes vitiated Rakta, reduces inflammation, itching, eruptions", contraindications:"Anaemia, bleeding disorders, pregnancy, thin patients", notes:"Leech therapy (Jalauka) most preferred for skin conditions" },
      { name:"Virechana", type:"Panchakarma", duration:"1-3 days", frequency:"Once per course", materials:"Trivrit Lehya, Castor oil", procedure:"Therapeutic purgation to cleanse Pitta from liver and blood — root treatment for most skin disorders.", benefits:"Clears blood, reduces Pitta, treats chronic skin diseases", contraindications:"Debility, IBS, pregnancy", notes:"Most effective Panchakarma for Pitta-type skin disorders" },
      { name:"Lepa (Herbal Paste)", type:"External", duration:"1-2 hours", frequency:"Daily", materials:"Neem paste, Turmeric, Manjistha", procedure:"Application of customized herbal paste on skin lesions based on disease type and dosha involvement.", benefits:"Antimicrobial, reduces itching, promotes healing, pigmentation correction", contraindications:"Open wounds (some preparations)", notes:"Customize paste based on Dosha — cooling for Pitta, drying for Kapha" },
      { name:"Kaya Seka (Parisheka)", type:"External", duration:"20-30 min", frequency:"Daily", materials:"Tikta (bitter) herb decoctions", procedure:"Pouring of medicated decoctions made from bitter herbs over the entire body to cleanse skin channels.", benefits:"Deep skin cleansing, reduces infections, treats psoriasis", contraindications:"Vata conditions, cold weather", notes:"Tikta Ghrita internal along with Kaya Seka for best results" },
    ],
    subConditions: {
      "Vicharchika (Eczema)": {
        therapies: [
          { name:"Takradhara", type:"External", duration:"30-45 min", frequency:"Daily for 7-14 days", materials:"Medicated buttermilk with neem, Manjistha", procedure:"Continuous stream of medicated buttermilk over affected body areas for eczema and chronic itching disorders.", benefits:"Reduces itching, inflammation, dryness in eczema", contraindications:"Kapha constitution, cold climate", notes:"Excellent for Pittaja Vicharchika" },
        ]
      },
      "Shwitra (Vitiligo)": {
        therapies: [
          { name:"Bakuchi Lepa + Sunlight Exposure", type:"External", duration:"30 min lepa + 15 min sun", frequency:"Daily", materials:"Bakuchi (Psoralea) oil or paste", procedure:"Application of Bakuchi oil/paste on white patches followed by controlled sun exposure to activate melanocytes.", benefits:"Stimulates melanogenesis, reduces white patches", contraindications:"Severe sunburn risk, photo-sensitive conditions", notes:"Classic Ayurvedic phototherapy — similar to modern PUVA" },
          { name:"Raktamokshana (Leech)", type:"Panchakarma", duration:"30 min", frequency:"Monthly", materials:"Leech", procedure:"Leech application around vitiligo patches to improve local blood circulation and immune response.", benefits:"Improves local circulation, stimulates pigmentation", contraindications:"Anaemia, anticoagulant therapy", notes:"" },
        ]
      },
    }
  },
  "Arsha (Piles / Haemorrhoids)": {
    therapies: [
      { name:"Kshara Karma", type:"Panchakarma", duration:"30-45 min", frequency:"Once per course", materials:"Apamarga Kshara (alkali)", procedure:"Application of medicated alkali (Kshara) on haemorrhoid mass causing chemical cauterization and shrinkage.", benefits:"Destroys pile mass, stops bleeding, non-surgical treatment", contraindications:"Prolapsed piles, anal fissure with acute inflammation", notes:"Alternative to surgery for Arsha. Requires trained practitioner" },
      { name:"Agni Karma", type:"Panchakarma", duration:"20-30 min", frequency:"Once per course", materials:"Shalaka (cauterizing rod)", procedure:"Controlled thermal cauterization of hemorrhoid mass using heated metal probe.", benefits:"Quick shrinkage of pile mass, stops bleeding", contraindications:"Bleeding disorders, severe Pitta constitution", notes:"Effective for both bleeding and non-bleeding piles" },
      { name:"Basti (Piccha Basti)", type:"Panchakarma", duration:"20 min", frequency:"Daily for 7 days", materials:"Slippery mucilaginous herbs (Mocharasa, Lodhra)", procedure:"Soothing mucilaginous enema to heal rectal inflammation, fissures and hemorrhoidal tissue.", benefits:"Heals anal mucosa, reduces inflammation, stops bleeding", contraindications:"Diarrhea, rectal tumors", notes:"Piccha Basti is specific soothing Basti for rectal conditions" },
      { name:"Sitz Bath (Avagaha Sweda)", type:"External", duration:"15-20 min", frequency:"Twice daily", materials:"Triphala Kwath, Panchavalakala Kwath", procedure:"Medicated sitz bath where patient sits in warm herbal decoction covering the pelvic area for local relief.", benefits:"Reduces pain, itching, swelling, promotes healing", contraindications:"Bleeding piles (use cooler water)", notes:"Easy home therapy. Excellent adjunct to other treatments" },
    ],
    subConditions: {}
  },
};


export { initialTherapyDB };

(function (global) {
  "use strict";

  var CGMSC = global.CGMSC = global.CGMSC || {};

  var FALLBACK_DATA = {
  "meta": {
    "app_name": "CGMSC Citizen Terminal v3.0",
    "source": "CGMSCL / DPDMIS Open Snapshot",
    "last_updated": "2026-12-16T06:00:00+05:30",
    "total_edl": 30,
    "total_facilities": 24,
    "total_records": 703
  },
  "districts": [
    {
      "id": "korba",
      "name_en": "Korba",
      "name_hi": "कोरबा"
    },
    {
      "id": "raipur",
      "name_en": "Raipur",
      "name_hi": "रायपुर"
    },
    {
      "id": "bilaspur",
      "name_en": "Bilaspur",
      "name_hi": "बिलासपुर"
    },
    {
      "id": "durg",
      "name_en": "Durg",
      "name_hi": "दुर्ग"
    },
    {
      "id": "rajnandgaon",
      "name_en": "Rajnandgaon",
      "name_hi": "राजनांदगांव"
    },
    {
      "id": "surguja",
      "name_en": "Surguja (Ambikapur)",
      "name_hi": "सरगुजा (अंबिकापुर)"
    },
    {
      "id": "bastar",
      "name_en": "Bastar (Jagdalpur)",
      "name_hi": "बस्तर (जगदलपुर)"
    }
  ],
  "facilities": [
    {
      "id": "KOR-DDW-01",
      "district_id": "korba",
      "name_en": "District Drug Warehouse, Korba",
      "name_hi": "जिला औषधि भंडार, कोरबा",
      "type": "WAREHOUSE",
      "block": "Korba",
      "distance_km_from_hq": 2,
      "opd_hours": "10:00–17:00 (24x7 Dispatch)"
    },
    {
      "id": "KOR-DH-01",
      "district_id": "korba",
      "name_en": "Medical College & District Hospital, Korba",
      "name_hi": "मेडिकल कॉलेज एवं जिला चिकित्सालय, कोरबा",
      "type": "DIST_HOSPITAL",
      "block": "Korba",
      "distance_km_from_hq": 0,
      "opd_hours": "09:00–14:00, 17:00–19:00"
    },
    {
      "id": "KOR-CHC-01",
      "district_id": "korba",
      "name_en": "CHC Katghora",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, कटघोरा",
      "type": "CHC",
      "block": "Katghora",
      "distance_km_from_hq": 28,
      "opd_hours": "09:00–14:00 (24x7 Emergency)"
    },
    {
      "id": "KOR-CHC-02",
      "district_id": "korba",
      "name_en": "CHC Pali",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, पाली",
      "type": "CHC",
      "block": "Pali",
      "distance_km_from_hq": 44,
      "opd_hours": "09:00–14:00 (24x7 Emergency)"
    },
    {
      "id": "KOR-PHC-01",
      "district_id": "korba",
      "name_en": "PHC Banki Mongra",
      "name_hi": "प्राथमिक स्वास्थ्य केंद्र, बांकी मोंगरा",
      "type": "PHC",
      "block": "Katghora",
      "distance_km_from_hq": 18,
      "opd_hours": "09:00–14:00"
    },
    {
      "id": "KOR-PHC-02",
      "district_id": "korba",
      "name_en": "PHC Dipka",
      "name_hi": "प्राथमिक स्वास्थ्य केंद्र, दीपका",
      "type": "PHC",
      "block": "Katghora",
      "distance_km_from_hq": 24,
      "opd_hours": "09:00–14:00"
    },
    {
      "id": "RPR-DDW-01",
      "district_id": "raipur",
      "name_en": "State & District Drug Warehouse, Raipur",
      "name_hi": "राज्य एवं जिला औषधि भंडार, रायपुर",
      "type": "WAREHOUSE",
      "block": "Raipur",
      "distance_km_from_hq": 5,
      "opd_hours": "10:00–17:00 (24x7 Dispatch)"
    },
    {
      "id": "RPR-MC-01",
      "district_id": "raipur",
      "name_en": "Dr. B.R.A.M. Hospital (Mekahara), Raipur",
      "name_hi": "डॉ. भीमराव अंबेडकर स्मृति चिकित्सालय (मेकाहारा), रायपुर",
      "type": "DIST_HOSPITAL",
      "block": "Raipur",
      "distance_km_from_hq": 0,
      "opd_hours": "09:00–14:00 (24x7 Emergency)"
    },
    {
      "id": "RPR-CHC-01",
      "district_id": "raipur",
      "name_en": "CHC Abhanpur",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, अभनपुर",
      "type": "CHC",
      "block": "Abhanpur",
      "distance_km_from_hq": 28,
      "opd_hours": "09:00–14:00 (24x7 Emergency)"
    },
    {
      "id": "RPR-PHC-01",
      "district_id": "raipur",
      "name_en": "PHC Mana Camp",
      "name_hi": "प्राथमिक स्वास्थ्य केंद्र, माना कैंप",
      "type": "PHC",
      "block": "Dharsiwa",
      "distance_km_from_hq": 15,
      "opd_hours": "09:00–14:00"
    },
    {
      "id": "BSP-DDW-01",
      "district_id": "bilaspur",
      "name_en": "District Drug Warehouse, Bilaspur",
      "name_hi": "जिला औषधि भंडार, बिलासपुर",
      "type": "WAREHOUSE",
      "block": "Bilaspur",
      "distance_km_from_hq": 4,
      "opd_hours": "10:00–17:00"
    },
    {
      "id": "BSP-MC-01",
      "district_id": "bilaspur",
      "name_en": "CIMS Medical College & Hospital, Bilaspur",
      "name_hi": "सिम्स मेडिकल कॉलेज एवं अस्पताल, बिलासपुर",
      "type": "DIST_HOSPITAL",
      "block": "Bilaspur",
      "distance_km_from_hq": 0,
      "opd_hours": "09:00–14:00 (24x7 Emergency)"
    },
    {
      "id": "BSP-CHC-01",
      "district_id": "bilaspur",
      "name_en": "CHC Takhatpur",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, तखतपुर",
      "type": "CHC",
      "block": "Takhatpur",
      "distance_km_from_hq": 29,
      "opd_hours": "09:00–14:00 (24x7 Emergency)"
    },
    {
      "id": "DRG-DDW-01",
      "district_id": "durg",
      "name_en": "District Drug Warehouse, Durg",
      "name_hi": "जिला औषधि भंडार, दुर्ग",
      "type": "WAREHOUSE",
      "block": "Durg",
      "distance_km_from_hq": 3,
      "opd_hours": "10:00–17:00"
    },
    {
      "id": "DRG-DH-01",
      "district_id": "durg",
      "name_en": "District Hospital, Durg",
      "name_hi": "जिला चिकित्सालय, दुर्ग",
      "type": "DIST_HOSPITAL",
      "block": "Durg",
      "distance_km_from_hq": 0,
      "opd_hours": "09:00–14:00, 17:00–19:00"
    },
    {
      "id": "DRG-CHC-01",
      "district_id": "durg",
      "name_en": "CHC Patan",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, पाटन",
      "type": "CHC",
      "block": "Patan",
      "distance_km_from_hq": 32,
      "opd_hours": "09:00–14:00 (24x7 Emergency)"
    },
    {
      "id": "RJN-DDW-01",
      "district_id": "rajnandgaon",
      "name_en": "District Drug Warehouse, Rajnandgaon",
      "name_hi": "जिला औषधि भंडार, राजनांदगांव",
      "type": "WAREHOUSE",
      "block": "Rajnandgaon",
      "distance_km_from_hq": 4,
      "opd_hours": "10:00–17:00"
    },
    {
      "id": "RJN-MC-01",
      "district_id": "rajnandgaon",
      "name_en": "Govt. Medical College Hospital, Rajnandgaon",
      "name_hi": "शासकीय मेडिकल कॉलेज अस्पताल, राजनांदगांव",
      "type": "DIST_HOSPITAL",
      "block": "Rajnandgaon",
      "distance_km_from_hq": 0,
      "opd_hours": "09:00–14:00 (24x7 Emergency)"
    },
    {
      "id": "RJN-CHC-01",
      "district_id": "rajnandgaon",
      "name_en": "CHC Dongargarh",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, डोंगरगढ़",
      "type": "CHC",
      "block": "Dongargarh",
      "distance_km_from_hq": 36,
      "opd_hours": "09:00–14:00 (24x7 Emergency)"
    },
    {
      "id": "SRG-DDW-01",
      "district_id": "surguja",
      "name_en": "District Drug Warehouse, Ambikapur",
      "name_hi": "जिला औषधि भंडार, अंबिकापुर",
      "type": "WAREHOUSE",
      "block": "Ambikapur",
      "distance_km_from_hq": 3,
      "opd_hours": "10:00–17:00"
    },
    {
      "id": "SRG-MC-01",
      "district_id": "surguja",
      "name_en": "Govt. Medical College Hospital, Ambikapur",
      "name_hi": "शासकीय मेडिकल कॉलेज अस्पताल, अंबिकापुर",
      "type": "DIST_HOSPITAL",
      "block": "Ambikapur",
      "distance_km_from_hq": 0,
      "opd_hours": "09:00–14:00 (24x7 Emergency)"
    },
    {
      "id": "SRG-CHC-01",
      "district_id": "surguja",
      "name_en": "CHC Sitapur",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, सीतापुर",
      "type": "CHC",
      "block": "Sitapur",
      "distance_km_from_hq": 56,
      "opd_hours": "09:00–14:00 (24x7 Emergency)"
    },
    {
      "id": "BST-DDW-01",
      "district_id": "bastar",
      "name_en": "District Drug Warehouse, Jagdalpur",
      "name_hi": "जिला औषधि भंडार, जगदलपुर",
      "type": "WAREHOUSE",
      "block": "Jagdalpur",
      "distance_km_from_hq": 4,
      "opd_hours": "10:00–17:00"
    },
    {
      "id": "BST-MC-01",
      "district_id": "bastar",
      "name_en": "Govt. Medical College (Dimrapal), Jagdalpur",
      "name_hi": "शासकीय मेडिकल कॉलेज (डिमारपाल), जगदलपुर",
      "type": "DIST_HOSPITAL",
      "block": "Jagdalpur",
      "distance_km_from_hq": 10,
      "opd_hours": "09:00–14:00 (24x7 Emergency)"
    }
  ],
  "edl": [
    {
      "code": "EDL-001",
      "name_en": "Paracetamol 500 mg Tablet",
      "name_hi": "पैरासिटामोल 500 मिग्रा टैबलेट",
      "salt": "Paracetamol",
      "category": "Fever/Pain",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Used for fever reduction and mild-to-moderate body pain or headache.",
      "usage_hi": "बुखार कम करने और हल्के से मध्यम शरीर दर्द या सिरदर्द में उपयोगी।",
      "caution_en": "Do not exceed 4,000 mg/day in adults. Store below 30°C."
    },
    {
      "code": "EDL-002",
      "name_en": "Paracetamol 125 mg/5 ml Syrup",
      "name_hi": "पैरासिटामोल 125 मिग्रा/5 मिली सिरप",
      "salt": "Paracetamol",
      "category": "Maternal/Pediatric",
      "dosage_form": "Syrup (60 ml)",
      "pack_multiplier": 1,
      "unit_label": "Bottles",
      "usage_en": "Pediatric suspension for fever and post-vaccination discomfort in children.",
      "usage_hi": "बच्चों में बुखार और टीकाकरण के बाद दर्द/बुखार के लिए सिरप।",
      "caution_en": "Shake well before use. Dose strictly by child weight as advised by doctor."
    },
    {
      "code": "EDL-003",
      "name_en": "Ibuprofen 400 mg Tablet",
      "name_hi": "इबुप्रोफेन 400 मिग्रा टैबलेट",
      "salt": "Ibuprofen",
      "category": "Fever/Pain",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "NSAID pain reliever for joint pain, dental pain, inflammation, and fever.",
      "usage_hi": "जोड़ों के दर्द, दांत दर्द, सूजन और बुखार के लिए दर्द निवारक।",
      "caution_en": "Take after food to avoid stomach irritation."
    },
    {
      "code": "EDL-004",
      "name_en": "Diclofenac Sodium 50 mg Tablet",
      "name_hi": "डाइक्लोफेनाक सोडियम 50 मिग्रा टैबलेट",
      "salt": "Diclofenac Sodium",
      "category": "Fever/Pain",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Anti-inflammatory analgesic for musculoskeletal pain and arthritis.",
      "usage_hi": "मांसपेशियों और जोड़ों के दर्द व सूजन में उपयोगी।",
      "caution_en": "Take with food; avoid in severe peptic ulcer disease."
    },
    {
      "code": "EDL-005",
      "name_en": "Azithromycin 500 mg Tablet",
      "name_hi": "एज़िथ्रोमाइसिन 500 मिग्रा टैबलेट",
      "salt": "Azithromycin",
      "category": "Antibiotics",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Macrolide antibiotic for respiratory tract, throat, and skin infections.",
      "usage_hi": "श्वसन तंत्र, गले और त्वचा के बैक्टीरियल संक्रमण के लिए एंटीबायोटिक।",
      "caution_en": "Complete the full prescribed course even if symptoms improve."
    },
    {
      "code": "EDL-006",
      "name_en": "Azithromycin 200 mg/5 ml Suspension",
      "name_hi": "एज़िथ्रोमाइसिन 200 मिग्रा/5 मिली सिरप",
      "salt": "Azithromycin",
      "category": "Antibiotics",
      "dosage_form": "Oral Suspension",
      "pack_multiplier": 1,
      "unit_label": "Bottles",
      "usage_en": "Pediatric antibiotic syrup for ear, throat, and chest infections.",
      "usage_hi": "बच्चों में कान, गले और छाती के संक्रमण के लिए एंटीबायोटिक सिरप।",
      "caution_en": "Shake well before each dose; use within 5 days of reconstitution."
    },
    {
      "code": "EDL-007",
      "name_en": "Amoxicillin 500 mg Capsule",
      "name_hi": "एमोक्सिसिलिन 500 मिग्रा कैप्सूल",
      "salt": "Amoxicillin",
      "category": "Antibiotics",
      "dosage_form": "Capsule",
      "pack_multiplier": 100,
      "unit_label": "Capsules",
      "usage_en": "Broad-spectrum penicillin antibiotic for bacterial infections.",
      "usage_hi": "बैक्टीरियल संक्रमण (गला, कान, मूत्र मार्ग) के लिए ब्रॉड-स्पेक्ट्रम एंटीबायोटिक।",
      "caution_en": "Inform doctor if allergic to penicillin."
    },
    {
      "code": "EDL-008",
      "name_en": "Amoxicillin 250 mg Dispersible Tablet",
      "name_hi": "एमोक्सिसिलिन 250 मिग्रा डिस्पर्सिबल टैबलेट",
      "salt": "Amoxicillin",
      "category": "Antibiotics",
      "dosage_form": "Dispersible Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Child-friendly dispersible antibiotic tablet for pneumonia and ENT infections.",
      "usage_hi": "बच्चों के लिए पानी में घुलनशील एंटीबायोटिक टैबलेट।",
      "caution_en": "Dissolve in a teaspoon of clean drinking water before giving."
    },
    {
      "code": "EDL-009",
      "name_en": "Ciprofloxacin 500 mg Tablet",
      "name_hi": "सिप्रोफ्लोक्सासिन 500 मिग्रा टैबलेट",
      "salt": "Ciprofloxacin",
      "category": "Antibiotics",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Fluoroquinolone antibiotic for urinary tract and gastrointestinal infections.",
      "usage_hi": "मूत्र मार्ग और पेट के बैक्टीरियल संक्रमण के लिए।",
      "caution_en": "Drink plenty of water; avoid taking with antacids or milk."
    },
    {
      "code": "EDL-010",
      "name_en": "Cefixime 200 mg Tablet",
      "name_hi": "सेफिक्सिम 200 मिग्रा टैबलेट",
      "salt": "Cefixime",
      "category": "Antibiotics",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Cephalosporin antibiotic for typhoid, UTI, and respiratory infections.",
      "usage_hi": "टाइफाइड, मूत्र संक्रमण और श्वसन संक्रमण के लिए एंटीबायोटिक।",
      "caution_en": "Take only on doctor's prescription; complete full course."
    },
    {
      "code": "EDL-011",
      "name_en": "Metronidazole 400 mg Tablet",
      "name_hi": "मेट्रोनिडाज़ोल 400 मिग्रा टैबलेट",
      "salt": "Metronidazole",
      "category": "Antibiotics",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Treats amoebic dysentery, dental infections, and anaerobic bacteria.",
      "usage_hi": "अमीबिक पेचिश, दांतों के संक्रमण और पेट के कीटाणुओं के लिए।",
      "caution_en": "Take after meals. Strictly avoid alcohol during therapy."
    },
    {
      "code": "EDL-012",
      "name_en": "Bromhexine 8 mg Tablet",
      "name_hi": "ब्रोमहेक्सिन 8 मिग्रा टैबलेट",
      "salt": "Bromhexine",
      "category": "Respiratory/Cough",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Mucolytic agent that thins thick mucus in productive cough and bronchitis.",
      "usage_hi": "बलगम वाली खांसी में कफ को पतला कर बाहर निकालने में सहायक।",
      "caution_en": "Drink warm water to help loosen phlegm."
    },
    {
      "code": "EDL-013",
      "name_en": "Montelukast 10 mg + Levocetirizine 5 mg",
      "name_hi": "मोंटेलुकास्ट 10 मिग्रा + लेवोसेटिरिज़िन 5 मिग्रा",
      "salt": "Montelukast + Levocetirizine",
      "category": "Respiratory/Cough",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Controls allergic rhinitis, sneezing, and mild seasonal asthma symptoms.",
      "usage_hi": "एलर्जी, छींक, नाक बहना और मौसमी दमे के लक्षणों में उपयोगी।",
      "caution_en": "Usually taken in the evening; may cause mild drowsiness."
    },
    {
      "code": "EDL-014",
      "name_en": "Cetirizine 10 mg Tablet",
      "name_hi": "सेटिरिज़िन 10 मिग्रा टैबलेट",
      "salt": "Cetirizine",
      "category": "Respiratory/Cough",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Antihistamine for skin allergies, hives, itching, and runny nose.",
      "usage_hi": "त्वचा की एलर्जी, खुजली और सर्दी-जुकाम में राहत के लिए।",
      "caution_en": "May cause mild sleepiness; use caution while driving."
    },
    {
      "code": "EDL-015",
      "name_en": "Salbutamol 4 mg Tablet",
      "name_hi": "सालबुटामोल 4 मिग्रा टैबलेट",
      "salt": "Salbutamol",
      "category": "Respiratory/Cough",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Bronchodilator that opens airways in asthma and COPD wheezing.",
      "usage_hi": "दमा (अस्थमा) और सांस फूलने की समस्या में श्वासनली खोलने के लिए।",
      "caution_en": "May cause mild hand tremors or faster heartbeat."
    },
    {
      "code": "EDL-016",
      "name_en": "Dextromethorphan + CPM Syrup",
      "name_hi": "डेक्सट्रोमेथॉर्फन + सीपीएम खांसी सिरप",
      "salt": "Dextromethorphan + CPM",
      "category": "Respiratory/Cough",
      "dosage_form": "Syrup (100 ml)",
      "pack_multiplier": 1,
      "unit_label": "Bottles",
      "usage_en": "Cough suppressant syrup for dry, irritating non-productive cough.",
      "usage_hi": "सूखी खांसी और गले की खराश से राहत के लिए सिरप।",
      "caution_en": "Use measuring cap; keep out of reach of young children."
    },
    {
      "code": "EDL-017",
      "name_en": "Metformin 500 mg Tablet",
      "name_hi": "मेटफॉर्मिन 500 मिग्रा टैबलेट",
      "salt": "Metformin",
      "category": "Diabetes",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "First-line oral medicine to control blood sugar in Type 2 Diabetes.",
      "usage_hi": "टाइप-2 मधुमेह (शुगर) में रक्त शर्करा नियंत्रित करने की मुख्य दवा।",
      "caution_en": "Take with or right after meals to reduce stomach upset."
    },
    {
      "code": "EDL-018",
      "name_en": "Metformin 500 mg Sustained Release",
      "name_hi": "मेटफॉर्मिन 500 मिग्रा एसआर टैबलेट",
      "salt": "Metformin",
      "category": "Diabetes",
      "dosage_form": "SR Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Extended-release Metformin for smoother 24-hour blood glucose control.",
      "usage_hi": "दिन भर शुगर के स्तर को स्थिर रखने वाली एक्सटेंडेड-रिलीज़ दवा।",
      "caution_en": "Swallow whole; do not crush or chew."
    },
    {
      "code": "EDL-019",
      "name_en": "Glimepiride 2 mg Tablet",
      "name_hi": "ग्लिमेपिराइड 2 मिग्रा टैबलेट",
      "salt": "Glimepiride",
      "category": "Diabetes",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Stimulates insulin release to lower blood sugar in Type 2 Diabetes.",
      "usage_hi": "टाइप-2 मधुमेह में ब्लड शुगर कम करने के लिए।",
      "caution_en": "Take before breakfast; do not skip meals to avoid low sugar."
    },
    {
      "code": "EDL-020",
      "name_en": "Amlodipine 5 mg Tablet",
      "name_hi": "एम्लोडिपिन 5 मिग्रा टैबलेट",
      "salt": "Amlodipine",
      "category": "Hypertension",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Calcium channel blocker for high blood pressure (BP) and chest pain.",
      "usage_hi": "उच्च रक्तचाप (हाई बीपी) नियंत्रित करने की नियमित दवा।",
      "caution_en": "Take at the same time daily; do not stop abruptly."
    },
    {
      "code": "EDL-021",
      "name_en": "Telmisartan 40 mg Tablet",
      "name_hi": "टेल्मिसर्टन 40 मिग्रा टैबलेट",
      "salt": "Telmisartan",
      "category": "Hypertension",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "ARB medicine to lower blood pressure and protect kidney/heart health.",
      "usage_hi": "हाई बीपी नियंत्रण और हृदय व गुर्दे की सुरक्षा के लिए।",
      "caution_en": "Avoid during pregnancy; monitor BP regularly."
    },
    {
      "code": "EDL-022",
      "name_en": "Atenolol 50 mg Tablet",
      "name_hi": "एटेनोलोल 50 मिग्रा टैबलेट",
      "salt": "Atenolol",
      "category": "Hypertension",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Beta-blocker for hypertension, fast heart rate, and angina.",
      "usage_hi": "हाई बीपी और तेज़ धड़कन को नियंत्रित करने के लिए।",
      "caution_en": "Consult doctor before stopping; avoid sudden withdrawal."
    },
    {
      "code": "EDL-023",
      "name_en": "Iron + Folic Acid (IFA) Tablet",
      "name_hi": "आयरन + फोलिक एसिड (IFA) टैबलेट",
      "salt": "Ferrous Sulphate + Folic Acid",
      "category": "Maternal/Pediatric",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Prevents and treats anemia in pregnant women, mothers, and adolescents.",
      "usage_hi": "गर्भवती महिलाओं और किशोरों में खून की कमी (एनीमिया) दूर करने के लिए।",
      "caution_en": "Take with vitamin C/water; avoid taking with tea, coffee, or milk."
    },
    {
      "code": "EDL-024",
      "name_en": "Calcium 500 mg + Vitamin D3 Tablet",
      "name_hi": "कैल्शियम 500 मिग्रा + विटामिन डी3 टैबलेट",
      "salt": "Calcium + Vitamin D3",
      "category": "Maternal/Pediatric",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Supports bone strength and maternal nutrition during pregnancy/lactation.",
      "usage_hi": "हड्डियों की मजबूती और गर्भावस्था में पोषण के लिए।",
      "caution_en": "Take at a different time of day than Iron (IFA) tablets."
    },
    {
      "code": "EDL-025",
      "name_en": "ORS (WHO Formula) 20.5 g Sachet",
      "name_hi": "ओआरएस (WHO फॉर्मूला) 20.5 ग्राम पैकेट",
      "salt": "Oral Rehydration Salts",
      "category": "GI",
      "dosage_form": "Powder Sachet",
      "pack_multiplier": 1,
      "unit_label": "Sachets",
      "usage_en": "Restores fluids and electrolytes during diarrhea, vomiting, and heatstroke.",
      "usage_hi": "दस्त, उल्टी और लू लगने पर शरीर में पानी व नमक की कमी पूरी करने के लिए।",
      "caution_en": "Dissolve 1 entire packet in 1 litre of clean drinking water; use within 24 hrs."
    },
    {
      "code": "EDL-026",
      "name_en": "Pantoprazole 40 mg Tablet",
      "name_hi": "पैंटोप्राज़ोल 40 मिग्रा टैबलेट",
      "salt": "Pantoprazole",
      "category": "GI",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Reduces stomach acid for acidity, gastritis, and heartburn.",
      "usage_hi": "गैस, एसिडिटी और सीने की जलन कम करने के लिए।",
      "caution_en": "Take 30 minutes before breakfast on an empty stomach."
    },
    {
      "code": "EDL-027",
      "name_en": "Domperidone 10 mg Tablet",
      "name_hi": "डोमपेरिडोन 10 मिग्रा टैबलेट",
      "salt": "Domperidone",
      "category": "GI",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Relieves nausea, vomiting, and bloating.",
      "usage_hi": "मतली, उल्टी और पेट फूलने की समस्या में राहत के लिए।",
      "caution_en": "Take 15–30 minutes before meals."
    },
    {
      "code": "EDL-028",
      "name_en": "Ringer Lactate (RL) 500 ml IV",
      "name_hi": "रिंगर लैक्टेट (RL) 500 मिली आईवी फ्लूइड",
      "salt": "Sodium Lactate Compound",
      "category": "Emergency IVs",
      "dosage_form": "IV Bottle",
      "pack_multiplier": 1,
      "unit_label": "Bottles",
      "usage_en": "Emergency intravenous fluid for severe dehydration, trauma, and shock.",
      "usage_hi": "गंभीर डिहाइड्रेशन और इमरजेंसी में नसों के जरिए दिया जाने वाला फ्लूइड।",
      "caution_en": "For hospital/clinical intravenous administration only."
    },
    {
      "code": "EDL-029",
      "name_en": "Normal Saline (0.9% NaCl) 500 ml IV",
      "name_hi": "नॉर्मल सलाइन (0.9% NaCl) 500 मिली आईवी",
      "salt": "Sodium Chloride 0.9%",
      "category": "Emergency IVs",
      "dosage_form": "IV Bottle",
      "pack_multiplier": 1,
      "unit_label": "Bottles",
      "usage_en": "Isotonic IV fluid for rehydration, wound irrigation, and drug dilution.",
      "usage_hi": "इमरजेंसी में पानी की कमी पूरी करने और इंजेक्शन घोलने के लिए आईवी फ्लूइड।",
      "caution_en": "Check seal and clarity before clinical use."
    },
    {
      "code": "EDL-030",
      "name_en": "Ceftriaxone 1 g Injection",
      "name_hi": "सेफ्ट्रियाक्सोन 1 ग्राम इंजेक्शन",
      "salt": "Ceftriaxone",
      "category": "Emergency IVs",
      "dosage_form": "Injection Vial",
      "pack_multiplier": 1,
      "unit_label": "Vials",
      "usage_en": "Injectable broad-spectrum antibiotic for severe hospitalized infections.",
      "usage_hi": "गंभीर संक्रमण में अस्पताल में दिया जाने वाला एंटीबायोटिक इंजेक्शन।",
      "caution_en": "Administer strictly under medical supervision."
    }
  ],
  "inventory": [
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 51,
      "reorder_level": 100,
      "trend_7d": [
        55,
        52,
        56,
        55,
        57,
        46,
        51
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 1688,
      "reorder_level": 150,
      "trend_7d": [
        1932,
        1463,
        1715,
        1606,
        1990,
        1663,
        1688
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 333,
      "reorder_level": 100,
      "trend_7d": [
        353,
        373,
        346,
        391,
        374,
        321,
        333
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 796,
      "reorder_level": 100,
      "trend_7d": [
        727,
        859,
        904,
        864,
        874,
        690,
        796
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 54,
      "reorder_level": 100,
      "trend_7d": [
        56,
        63,
        58,
        52,
        52,
        46,
        54
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 1346,
      "reorder_level": 150,
      "trend_7d": [
        1415,
        1274,
        1475,
        1310,
        1485,
        1300,
        1346
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 739,
      "reorder_level": 100,
      "trend_7d": [
        736,
        736,
        830,
        742,
        722,
        680,
        739
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 307,
      "reorder_level": 100,
      "trend_7d": [
        267,
        277,
        279,
        283,
        305,
        297,
        307
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 821,
      "reorder_level": 100,
      "trend_7d": [
        856,
        805,
        770,
        897,
        874,
        747,
        821
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 307,
      "reorder_level": 100,
      "trend_7d": [
        342,
        283,
        320,
        310,
        308,
        286,
        307
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 779,
      "reorder_level": 100,
      "trend_7d": [
        791,
        910,
        781,
        692,
        720,
        886,
        779
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 484,
      "reorder_level": 100,
      "trend_7d": [
        502,
        546,
        568,
        432,
        504,
        444,
        484
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 907,
      "reorder_level": 100,
      "trend_7d": [
        792,
        841,
        822,
        941,
        976,
        932,
        907
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 796,
      "reorder_level": 100,
      "trend_7d": [
        728,
        815,
        768,
        720,
        828,
        828,
        796
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 600,
      "reorder_level": 100,
      "trend_7d": [
        629,
        544,
        657,
        538,
        598,
        544,
        600
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 1788,
      "reorder_level": 150,
      "trend_7d": [
        1791,
        1762,
        1730,
        2080,
        1837,
        1525,
        1788
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 581,
      "reorder_level": 100,
      "trend_7d": [
        684,
        633,
        598,
        651,
        553,
        589,
        581
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 621,
      "reorder_level": 100,
      "trend_7d": [
        566,
        678,
        634,
        624,
        697,
        608,
        621
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 596,
      "reorder_level": 100,
      "trend_7d": [
        566,
        604,
        527,
        647,
        515,
        527,
        596
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 66,
      "reorder_level": 100,
      "trend_7d": [
        56,
        56,
        62,
        58,
        63,
        65,
        66
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 1173,
      "reorder_level": 100,
      "trend_7d": [
        1321,
        1187,
        1143,
        1264,
        1277,
        1271,
        1173
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 764,
      "reorder_level": 100,
      "trend_7d": [
        800,
        694,
        899,
        894,
        652,
        755,
        764
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 1106,
      "reorder_level": 100,
      "trend_7d": [
        1056,
        1196,
        1258,
        958,
        1303,
        1018,
        1106
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 65,
      "reorder_level": 100,
      "trend_7d": [
        64,
        74,
        73,
        72,
        74,
        64,
        65
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 1360,
      "reorder_level": 150,
      "trend_7d": [
        1520,
        1278,
        1369,
        1200,
        1177,
        1236,
        1360
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 537,
      "reorder_level": 100,
      "trend_7d": [
        618,
        615,
        515,
        531,
        611,
        604,
        537
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 318,
      "reorder_level": 100,
      "trend_7d": [
        276,
        358,
        343,
        297,
        283,
        273,
        318
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 1054,
      "reorder_level": 150,
      "trend_7d": [
        1219,
        1055,
        915,
        926,
        1173,
        1085,
        1054
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 1504,
      "reorder_level": 150,
      "trend_7d": [
        1757,
        1397,
        1289,
        1383,
        1390,
        1281,
        1504
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 586,
      "reorder_level": 150,
      "trend_7d": [
        647,
        612,
        683,
        662,
        512,
        591,
        586
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-001",
      "qty_packs": 680,
      "reorder_level": 100,
      "trend_7d": [
        620,
        640,
        650,
        660,
        670,
        675,
        680
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-002",
      "qty_packs": 350,
      "reorder_level": 80,
      "trend_7d": [
        326,
        342,
        337,
        369,
        303,
        410,
        350
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-003",
      "qty_packs": 263,
      "reorder_level": 60,
      "trend_7d": [
        289,
        236,
        246,
        286,
        273,
        289,
        263
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-004",
      "qty_packs": 233,
      "reorder_level": 60,
      "trend_7d": [
        267,
        265,
        247,
        271,
        223,
        241,
        233
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-005",
      "qty_packs": 320,
      "reorder_level": 50,
      "trend_7d": [
        280,
        290,
        310,
        315,
        318,
        320,
        320
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-006",
      "qty_packs": 493,
      "reorder_level": 80,
      "trend_7d": [
        459,
        548,
        447,
        463,
        456,
        581,
        493
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-007",
      "qty_packs": 410,
      "reorder_level": 60,
      "trend_7d": [
        390,
        395,
        400,
        405,
        408,
        410,
        410
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-008",
      "qty_packs": 377,
      "reorder_level": 60,
      "trend_7d": [
        348,
        385,
        327,
        421,
        401,
        339,
        377
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-009",
      "qty_packs": 288,
      "reorder_level": 60,
      "trend_7d": [
        251,
        299,
        335,
        245,
        287,
        279,
        288
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-010",
      "qty_packs": 310,
      "reorder_level": 60,
      "trend_7d": [
        362,
        326,
        364,
        306,
        278,
        291,
        310
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-011",
      "qty_packs": 301,
      "reorder_level": 60,
      "trend_7d": [
        318,
        335,
        291,
        333,
        303,
        324,
        301
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-012",
      "qty_packs": 328,
      "reorder_level": 60,
      "trend_7d": [
        348,
        285,
        301,
        285,
        339,
        326,
        328
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-013",
      "qty_packs": 173,
      "reorder_level": 60,
      "trend_7d": [
        199,
        171,
        196,
        162,
        189,
        182,
        173
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-014",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        5,
        5,
        4,
        4,
        4,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-015",
      "qty_packs": 435,
      "reorder_level": 60,
      "trend_7d": [
        484,
        402,
        433,
        480,
        403,
        509,
        435
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-016",
      "qty_packs": 520,
      "reorder_level": 80,
      "trend_7d": [
        547,
        594,
        585,
        598,
        543,
        500,
        520
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-017",
      "qty_packs": 271,
      "reorder_level": 60,
      "trend_7d": [
        315,
        243,
        318,
        289,
        266,
        291,
        271
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-018",
      "qty_packs": 147,
      "reorder_level": 60,
      "trend_7d": [
        162,
        139,
        145,
        161,
        165,
        140,
        147
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-019",
      "qty_packs": 376,
      "reorder_level": 60,
      "trend_7d": [
        395,
        425,
        371,
        363,
        384,
        348,
        376
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-020",
      "qty_packs": 46,
      "reorder_level": 60,
      "trend_7d": [
        48,
        53,
        42,
        44,
        43,
        48,
        46
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-021",
      "qty_packs": 37,
      "reorder_level": 60,
      "trend_7d": [
        40,
        31,
        33,
        43,
        43,
        40,
        37
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-022",
      "qty_packs": 463,
      "reorder_level": 60,
      "trend_7d": [
        526,
        393,
        526,
        436,
        394,
        479,
        463
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-023",
      "qty_packs": 383,
      "reorder_level": 60,
      "trend_7d": [
        408,
        346,
        338,
        345,
        379,
        349,
        383
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-024",
      "qty_packs": 301,
      "reorder_level": 60,
      "trend_7d": [
        326,
        323,
        304,
        286,
        327,
        330,
        301
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-025",
      "qty_packs": 475,
      "reorder_level": 80,
      "trend_7d": [
        525,
        532,
        489,
        478,
        521,
        434,
        475
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-026",
      "qty_packs": 137,
      "reorder_level": 60,
      "trend_7d": [
        126,
        152,
        139,
        125,
        119,
        153,
        137
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-027",
      "qty_packs": 216,
      "reorder_level": 60,
      "trend_7d": [
        246,
        252,
        207,
        227,
        251,
        250,
        216
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-028",
      "qty_packs": 242,
      "reorder_level": 80,
      "trend_7d": [
        231,
        273,
        255,
        233,
        241,
        239,
        242
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-029",
      "qty_packs": 444,
      "reorder_level": 80,
      "trend_7d": [
        481,
        474,
        395,
        426,
        456,
        404,
        444
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-030",
      "qty_packs": 611,
      "reorder_level": 80,
      "trend_7d": [
        545,
        662,
        536,
        704,
        549,
        587,
        611
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 43,
      "reorder_level": 30,
      "trend_7d": [
        48,
        37,
        43,
        37,
        44,
        39,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 191,
      "reorder_level": 40,
      "trend_7d": [
        204,
        181,
        170,
        202,
        177,
        208,
        191
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        4,
        4,
        5,
        4,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 131,
      "reorder_level": 30,
      "trend_7d": [
        143,
        125,
        139,
        115,
        131,
        116,
        131
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 140,
      "reorder_level": 30,
      "trend_7d": [
        120,
        125,
        130,
        135,
        138,
        140,
        140
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 63,
      "reorder_level": 40,
      "trend_7d": [
        66,
        66,
        69,
        59,
        61,
        65,
        63
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 12,
      "reorder_level": 30,
      "trend_7d": [
        12,
        11,
        11,
        11,
        13,
        12,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 5,
      "reorder_level": 30,
      "trend_7d": [
        5,
        4,
        5,
        5,
        5,
        4,
        5
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 52,
      "reorder_level": 30,
      "trend_7d": [
        61,
        56,
        47,
        44,
        57,
        46,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 78,
      "reorder_level": 30,
      "trend_7d": [
        88,
        68,
        79,
        89,
        67,
        90,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 69,
      "reorder_level": 30,
      "trend_7d": [
        63,
        75,
        75,
        73,
        74,
        74,
        69
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 43,
      "reorder_level": 30,
      "trend_7d": [
        48,
        37,
        37,
        45,
        44,
        41,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 27,
      "reorder_level": 30,
      "trend_7d": [
        24,
        26,
        23,
        23,
        26,
        29,
        27
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 62,
      "reorder_level": 30,
      "trend_7d": [
        69,
        61,
        58,
        57,
        57,
        53,
        62
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 106,
      "reorder_level": 30,
      "trend_7d": [
        99,
        109,
        96,
        109,
        123,
        98,
        106
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 63,
      "reorder_level": 40,
      "trend_7d": [
        62,
        72,
        67,
        58,
        70,
        61,
        63
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 25,
      "reorder_level": 30,
      "trend_7d": [
        28,
        28,
        22,
        28,
        27,
        26,
        25
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 136,
      "reorder_level": 30,
      "trend_7d": [
        150,
        135,
        120,
        137,
        151,
        154,
        136
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 114,
      "reorder_level": 30,
      "trend_7d": [
        108,
        122,
        107,
        98,
        97,
        133,
        114
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 59,
      "reorder_level": 30,
      "trend_7d": [
        57,
        68,
        55,
        60,
        58,
        51,
        59
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 127,
      "reorder_level": 30,
      "trend_7d": [
        134,
        125,
        108,
        112,
        133,
        126,
        127
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 102,
      "reorder_level": 30,
      "trend_7d": [
        99,
        91,
        106,
        117,
        105,
        93,
        102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 81,
      "reorder_level": 30,
      "trend_7d": [
        79,
        86,
        95,
        93,
        91,
        84,
        81
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 47,
      "reorder_level": 30,
      "trend_7d": [
        47,
        44,
        43,
        54,
        52,
        41,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 55,
      "reorder_level": 40,
      "trend_7d": [
        59,
        57,
        48,
        62,
        47,
        52,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 122,
      "reorder_level": 30,
      "trend_7d": [
        112,
        124,
        134,
        124,
        118,
        113,
        122
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 76,
      "reorder_level": 30,
      "trend_7d": [
        67,
        76,
        77,
        65,
        86,
        78,
        76
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 145,
      "reorder_level": 40,
      "trend_7d": [
        166,
        154,
        129,
        163,
        124,
        150,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 57,
      "reorder_level": 40,
      "trend_7d": [
        52,
        49,
        57,
        63,
        60,
        65,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 101,
      "reorder_level": 40,
      "trend_7d": [
        98,
        113,
        117,
        113,
        94,
        103,
        101
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-001",
      "qty_packs": 0,
      "reorder_level": 40,
      "trend_7d": [
        35,
        22,
        15,
        9,
        4,
        0,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-002",
      "qty_packs": 65,
      "reorder_level": 20,
      "trend_7d": [
        70,
        69,
        68,
        67,
        66,
        65,
        65
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-003",
      "qty_packs": 27,
      "reorder_level": 30,
      "trend_7d": [
        31,
        30,
        31,
        26,
        24,
        29,
        27
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-004",
      "qty_packs": 89,
      "reorder_level": 30,
      "trend_7d": [
        93,
        98,
        82,
        92,
        79,
        84,
        89
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-005",
      "qty_packs": 18,
      "reorder_level": 30,
      "trend_7d": [
        19,
        15,
        17,
        19,
        16,
        16,
        18
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-006",
      "qty_packs": 0,
      "reorder_level": 40,
      "trend_7d": [
        5,
        5,
        5,
        5,
        5,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-007",
      "qty_packs": 143,
      "reorder_level": 30,
      "trend_7d": [
        144,
        149,
        157,
        162,
        129,
        153,
        143
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-008",
      "qty_packs": 23,
      "reorder_level": 30,
      "trend_7d": [
        22,
        26,
        23,
        24,
        20,
        24,
        23
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-009",
      "qty_packs": 24,
      "reorder_level": 30,
      "trend_7d": [
        21,
        20,
        26,
        27,
        25,
        25,
        24
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-010",
      "qty_packs": 144,
      "reorder_level": 30,
      "trend_7d": [
        162,
        123,
        123,
        128,
        152,
        132,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-011",
      "qty_packs": 101,
      "reorder_level": 30,
      "trend_7d": [
        91,
        102,
        118,
        106,
        93,
        93,
        101
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-012",
      "qty_packs": 112,
      "reorder_level": 30,
      "trend_7d": [
        130,
        105,
        128,
        123,
        107,
        130,
        112
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-013",
      "qty_packs": 26,
      "reorder_level": 30,
      "trend_7d": [
        30,
        28,
        24,
        30,
        26,
        28,
        26
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-014",
      "qty_packs": 126,
      "reorder_level": 30,
      "trend_7d": [
        138,
        110,
        137,
        122,
        122,
        120,
        126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-015",
      "qty_packs": 8,
      "reorder_level": 30,
      "trend_7d": [
        7,
        8,
        8,
        8,
        7,
        8,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-016",
      "qty_packs": 23,
      "reorder_level": 40,
      "trend_7d": [
        20,
        27,
        26,
        22,
        20,
        26,
        23
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-017",
      "qty_packs": 87,
      "reorder_level": 30,
      "trend_7d": [
        79,
        100,
        98,
        95,
        88,
        98,
        87
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-018",
      "qty_packs": 117,
      "reorder_level": 30,
      "trend_7d": [
        122,
        110,
        122,
        113,
        110,
        117,
        117
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-019",
      "qty_packs": 62,
      "reorder_level": 30,
      "trend_7d": [
        60,
        68,
        67,
        65,
        58,
        65,
        62
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-020",
      "qty_packs": 105,
      "reorder_level": 30,
      "trend_7d": [
        93,
        99,
        122,
        92,
        115,
        106,
        105
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-021",
      "qty_packs": 138,
      "reorder_level": 30,
      "trend_7d": [
        160,
        146,
        126,
        134,
        161,
        136,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-022",
      "qty_packs": 64,
      "reorder_level": 30,
      "trend_7d": [
        57,
        54,
        73,
        69,
        55,
        65,
        64
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-023",
      "qty_packs": 54,
      "reorder_level": 30,
      "trend_7d": [
        54,
        53,
        50,
        51,
        51,
        52,
        54
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-024",
      "qty_packs": 6,
      "reorder_level": 30,
      "trend_7d": [
        5,
        6,
        5,
        5,
        5,
        5,
        6
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-025",
      "qty_packs": 82,
      "reorder_level": 40,
      "trend_7d": [
        84,
        87,
        90,
        89,
        82,
        72,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-026",
      "qty_packs": 115,
      "reorder_level": 30,
      "trend_7d": [
        113,
        107,
        118,
        106,
        108,
        124,
        115
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-027",
      "qty_packs": 148,
      "reorder_level": 30,
      "trend_7d": [
        131,
        128,
        157,
        164,
        161,
        129,
        148
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-028",
      "qty_packs": 163,
      "reorder_level": 40,
      "trend_7d": [
        162,
        138,
        160,
        168,
        170,
        180,
        163
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-029",
      "qty_packs": 105,
      "reorder_level": 40,
      "trend_7d": [
        95,
        101,
        102,
        118,
        105,
        110,
        105
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-030",
      "qty_packs": 145,
      "reorder_level": 40,
      "trend_7d": [
        135,
        138,
        127,
        132,
        132,
        127,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 20,
      "reorder_level": 15,
      "trend_7d": [
        21,
        19,
        21,
        17,
        18,
        21,
        20
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 76,
      "reorder_level": 20,
      "trend_7d": [
        83,
        70,
        82,
        87,
        69,
        78,
        76
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        41,
        36,
        39,
        40,
        37,
        32,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 48,
      "reorder_level": 15,
      "trend_7d": [
        47,
        49,
        55,
        51,
        46,
        43,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 0,
      "reorder_level": 25,
      "trend_7d": [
        12,
        8,
        5,
        2,
        0,
        0,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 42,
      "reorder_level": 15,
      "trend_7d": [
        48,
        46,
        45,
        44,
        43,
        42,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 3,
      "reorder_level": 15,
      "trend_7d": [
        5,
        5,
        5,
        5,
        4,
        5,
        3
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 7,
      "reorder_level": 15,
      "trend_7d": [
        7,
        6,
        7,
        7,
        7,
        6,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 30,
      "reorder_level": 15,
      "trend_7d": [
        35,
        30,
        28,
        27,
        26,
        35,
        30
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 13,
      "reorder_level": 15,
      "trend_7d": [
        12,
        12,
        12,
        11,
        12,
        11,
        13
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        4,
        5,
        5,
        5,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 22,
      "reorder_level": 15,
      "trend_7d": [
        20,
        21,
        23,
        20,
        18,
        22,
        22
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 52,
      "reorder_level": 15,
      "trend_7d": [
        60,
        52,
        58,
        55,
        46,
        44,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 52,
      "reorder_level": 20,
      "trend_7d": [
        52,
        52,
        46,
        51,
        45,
        55,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 8,
      "reorder_level": 20,
      "trend_7d": [
        24,
        20,
        16,
        14,
        11,
        9,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 35,
      "reorder_level": 15,
      "trend_7d": [
        30,
        32,
        34,
        35,
        35,
        35,
        35
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 53,
      "reorder_level": 15,
      "trend_7d": [
        56,
        50,
        47,
        53,
        61,
        59,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 41,
      "reorder_level": 15,
      "trend_7d": [
        45,
        41,
        43,
        44,
        46,
        46,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        5,
        4,
        5,
        5,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 11,
      "reorder_level": 15,
      "trend_7d": [
        11,
        11,
        11,
        11,
        10,
        10,
        11
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        5,
        4,
        5,
        5,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 27,
      "reorder_level": 15,
      "trend_7d": [
        24,
        25,
        24,
        28,
        25,
        26,
        27
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 27,
      "reorder_level": 15,
      "trend_7d": [
        27,
        24,
        23,
        23,
        31,
        29,
        27
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 46,
      "reorder_level": 20,
      "trend_7d": [
        40,
        50,
        54,
        45,
        52,
        40,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 79,
      "reorder_level": 20,
      "trend_7d": [
        85,
        87,
        78,
        72,
        71,
        78,
        79
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-001",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        38,
        38,
        40,
        36,
        32,
        43,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-002",
      "qty_packs": 17,
      "reorder_level": 20,
      "trend_7d": [
        15,
        17,
        16,
        17,
        15,
        15,
        17
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-003",
      "qty_packs": 21,
      "reorder_level": 15,
      "trend_7d": [
        17,
        23,
        22,
        18,
        19,
        18,
        21
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-004",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        5,
        4,
        5,
        4,
        4,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-006",
      "qty_packs": 0,
      "reorder_level": 20,
      "trend_7d": [
        5,
        4,
        5,
        5,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-007",
      "qty_packs": 0,
      "reorder_level": 20,
      "trend_7d": [
        18,
        12,
        7,
        3,
        1,
        0,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-008",
      "qty_packs": 28,
      "reorder_level": 15,
      "trend_7d": [
        32,
        30,
        30,
        29,
        28,
        28,
        28
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-009",
      "qty_packs": 53,
      "reorder_level": 15,
      "trend_7d": [
        48,
        49,
        56,
        59,
        45,
        51,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-011",
      "qty_packs": 12,
      "reorder_level": 15,
      "trend_7d": [
        12,
        10,
        12,
        11,
        12,
        13,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-012",
      "qty_packs": 51,
      "reorder_level": 15,
      "trend_7d": [
        51,
        55,
        53,
        48,
        45,
        55,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-013",
      "qty_packs": 48,
      "reorder_level": 15,
      "trend_7d": [
        55,
        46,
        46,
        49,
        46,
        46,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-014",
      "qty_packs": 32,
      "reorder_level": 15,
      "trend_7d": [
        34,
        27,
        37,
        34,
        32,
        35,
        32
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-016",
      "qty_packs": 0,
      "reorder_level": 20,
      "trend_7d": [
        4,
        4,
        5,
        5,
        4,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-017",
      "qty_packs": 28,
      "reorder_level": 15,
      "trend_7d": [
        27,
        24,
        24,
        29,
        27,
        29,
        28
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-018",
      "qty_packs": 31,
      "reorder_level": 15,
      "trend_7d": [
        33,
        27,
        29,
        36,
        30,
        35,
        31
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-019",
      "qty_packs": 25,
      "reorder_level": 15,
      "trend_7d": [
        25,
        29,
        21,
        28,
        27,
        21,
        25
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-021",
      "qty_packs": 58,
      "reorder_level": 15,
      "trend_7d": [
        61,
        65,
        64,
        67,
        64,
        60,
        58
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-022",
      "qty_packs": 53,
      "reorder_level": 15,
      "trend_7d": [
        56,
        62,
        46,
        62,
        51,
        45,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-023",
      "qty_packs": 57,
      "reorder_level": 15,
      "trend_7d": [
        66,
        57,
        56,
        62,
        54,
        62,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-024",
      "qty_packs": 23,
      "reorder_level": 15,
      "trend_7d": [
        26,
        24,
        20,
        26,
        25,
        20,
        23
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-026",
      "qty_packs": 29,
      "reorder_level": 15,
      "trend_7d": [
        33,
        33,
        26,
        28,
        26,
        25,
        29
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-027",
      "qty_packs": 4,
      "reorder_level": 15,
      "trend_7d": [
        5,
        5,
        5,
        4,
        4,
        4,
        4
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-028",
      "qty_packs": 75,
      "reorder_level": 20,
      "trend_7d": [
        75,
        73,
        69,
        85,
        85,
        74,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-029",
      "qty_packs": 42,
      "reorder_level": 20,
      "trend_7d": [
        44,
        36,
        37,
        36,
        46,
        48,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 863,
      "reorder_level": 100,
      "trend_7d": [
        810,
        886,
        829,
        923,
        931,
        928,
        863
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 42,
      "reorder_level": 150,
      "trend_7d": [
        39,
        49,
        48,
        36,
        43,
        42,
        42
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 71,
      "reorder_level": 100,
      "trend_7d": [
        74,
        75,
        81,
        71,
        76,
        80,
        71
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        5,
        5,
        5,
        5,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 1049,
      "reorder_level": 100,
      "trend_7d": [
        900,
        904,
        1008,
        1061,
        915,
        1226,
        1049
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 598,
      "reorder_level": 150,
      "trend_7d": [
        668,
        663,
        633,
        688,
        621,
        683,
        598
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 737,
      "reorder_level": 100,
      "trend_7d": [
        690,
        649,
        844,
        837,
        685,
        679,
        737
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 1167,
      "reorder_level": 100,
      "trend_7d": [
        1082,
        1293,
        1143,
        1039,
        1101,
        1330,
        1167
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 885,
      "reorder_level": 100,
      "trend_7d": [
        790,
        1026,
        837,
        769,
        925,
        841,
        885
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 747,
      "reorder_level": 100,
      "trend_7d": [
        652,
        871,
        846,
        825,
        812,
        724,
        747
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 902,
      "reorder_level": 100,
      "trend_7d": [
        924,
        1022,
        805,
        955,
        967,
        853,
        902
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 766,
      "reorder_level": 100,
      "trend_7d": [
        776,
        826,
        850,
        737,
        859,
        655,
        766
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        5,
        4,
        5,
        5,
        5,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 378,
      "reorder_level": 100,
      "trend_7d": [
        403,
        389,
        363,
        416,
        334,
        408,
        378
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 1116,
      "reorder_level": 100,
      "trend_7d": [
        1280,
        1279,
        1243,
        1033,
        1266,
        1240,
        1116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 1620,
      "reorder_level": 150,
      "trend_7d": [
        1534,
        1788,
        1802,
        1410,
        1728,
        1404,
        1620
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        5,
        4,
        4,
        4,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 661,
      "reorder_level": 100,
      "trend_7d": [
        654,
        681,
        728,
        605,
        638,
        641,
        661
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 307,
      "reorder_level": 100,
      "trend_7d": [
        317,
        273,
        293,
        274,
        300,
        307,
        307
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 1190,
      "reorder_level": 100,
      "trend_7d": [
        1193,
        1143,
        1318,
        1331,
        1306,
        1267,
        1190
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 51,
      "reorder_level": 100,
      "trend_7d": [
        45,
        52,
        50,
        52,
        45,
        53,
        51
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 489,
      "reorder_level": 100,
      "trend_7d": [
        468,
        523,
        467,
        510,
        446,
        540,
        489
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 666,
      "reorder_level": 100,
      "trend_7d": [
        671,
        659,
        705,
        612,
        635,
        661,
        666
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 1132,
      "reorder_level": 100,
      "trend_7d": [
        1073,
        1159,
        1082,
        1242,
        1308,
        1260,
        1132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 1490,
      "reorder_level": 150,
      "trend_7d": [
        1482,
        1554,
        1510,
        1696,
        1595,
        1655,
        1490
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 32,
      "reorder_level": 100,
      "trend_7d": [
        35,
        34,
        28,
        34,
        33,
        35,
        32
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 1031,
      "reorder_level": 100,
      "trend_7d": [
        961,
        1051,
        1023,
        915,
        1045,
        1137,
        1031
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 959,
      "reorder_level": 150,
      "trend_7d": [
        1030,
        902,
        1073,
        983,
        1000,
        963,
        959
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        4,
        5,
        5,
        5,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 1637,
      "reorder_level": 150,
      "trend_7d": [
        1451,
        1888,
        1751,
        1742,
        1687,
        1627,
        1637
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 295,
      "reorder_level": 60,
      "trend_7d": [
        252,
        302,
        293,
        328,
        279,
        295,
        295
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 58,
      "reorder_level": 80,
      "trend_7d": [
        50,
        64,
        63,
        63,
        55,
        60,
        58
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 292,
      "reorder_level": 60,
      "trend_7d": [
        287,
        252,
        321,
        298,
        286,
        255,
        292
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 38,
      "reorder_level": 60,
      "trend_7d": [
        36,
        36,
        32,
        41,
        44,
        35,
        38
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 181,
      "reorder_level": 60,
      "trend_7d": [
        196,
        203,
        157,
        169,
        182,
        193,
        181
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 251,
      "reorder_level": 80,
      "trend_7d": [
        270,
        261,
        218,
        219,
        225,
        246,
        251
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 322,
      "reorder_level": 60,
      "trend_7d": [
        358,
        370,
        358,
        338,
        349,
        351,
        322
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 16,
      "reorder_level": 60,
      "trend_7d": [
        14,
        17,
        14,
        16,
        16,
        16,
        16
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 306,
      "reorder_level": 60,
      "trend_7d": [
        354,
        311,
        313,
        292,
        325,
        327,
        306
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 199,
      "reorder_level": 60,
      "trend_7d": [
        219,
        220,
        207,
        169,
        176,
        206,
        199
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 292,
      "reorder_level": 60,
      "trend_7d": [
        292,
        322,
        310,
        281,
        321,
        250,
        292
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        4,
        4,
        4,
        4,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 328,
      "reorder_level": 60,
      "trend_7d": [
        322,
        298,
        334,
        375,
        357,
        336,
        328
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 32,
      "reorder_level": 60,
      "trend_7d": [
        37,
        27,
        34,
        28,
        30,
        33,
        32
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 330,
      "reorder_level": 60,
      "trend_7d": [
        375,
        374,
        309,
        292,
        290,
        379,
        330
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 326,
      "reorder_level": 80,
      "trend_7d": [
        289,
        372,
        378,
        361,
        278,
        301,
        326
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 44,
      "reorder_level": 60,
      "trend_7d": [
        42,
        42,
        39,
        49,
        37,
        46,
        44
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 418,
      "reorder_level": 60,
      "trend_7d": [
        468,
        408,
        366,
        370,
        360,
        375,
        418
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 34,
      "reorder_level": 60,
      "trend_7d": [
        30,
        39,
        29,
        32,
        36,
        33,
        34
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 200,
      "reorder_level": 60,
      "trend_7d": [
        210,
        207,
        212,
        181,
        183,
        212,
        200
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 443,
      "reorder_level": 60,
      "trend_7d": [
        402,
        417,
        422,
        430,
        428,
        423,
        443
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 385,
      "reorder_level": 60,
      "trend_7d": [
        407,
        387,
        353,
        426,
        393,
        390,
        385
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 307,
      "reorder_level": 60,
      "trend_7d": [
        287,
        332,
        289,
        357,
        330,
        303,
        307
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 36,
      "reorder_level": 60,
      "trend_7d": [
        32,
        37,
        41,
        38,
        39,
        38,
        36
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 499,
      "reorder_level": 80,
      "trend_7d": [
        452,
        459,
        519,
        492,
        551,
        537,
        499
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 376,
      "reorder_level": 60,
      "trend_7d": [
        335,
        424,
        319,
        376,
        405,
        431,
        376
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 27,
      "reorder_level": 60,
      "trend_7d": [
        31,
        30,
        28,
        25,
        24,
        24,
        27
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 0,
      "reorder_level": 80,
      "trend_7d": [
        5,
        4,
        4,
        5,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 620,
      "reorder_level": 80,
      "trend_7d": [
        581,
        726,
        721,
        544,
        713,
        711,
        620
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 206,
      "reorder_level": 80,
      "trend_7d": [
        221,
        240,
        202,
        180,
        226,
        222,
        206
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 134,
      "reorder_level": 30,
      "trend_7d": [
        142,
        138,
        114,
        125,
        129,
        117,
        134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 97,
      "reorder_level": 40,
      "trend_7d": [
        112,
        88,
        95,
        100,
        95,
        95,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 26,
      "reorder_level": 30,
      "trend_7d": [
        25,
        26,
        30,
        23,
        26,
        27,
        26
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 47,
      "reorder_level": 30,
      "trend_7d": [
        42,
        48,
        49,
        47,
        54,
        45,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 70,
      "reorder_level": 30,
      "trend_7d": [
        70,
        80,
        75,
        73,
        70,
        66,
        70
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 196,
      "reorder_level": 40,
      "trend_7d": [
        194,
        190,
        213,
        224,
        187,
        230,
        196
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 150,
      "reorder_level": 30,
      "trend_7d": [
        169,
        149,
        140,
        150,
        151,
        154,
        150
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 68,
      "reorder_level": 30,
      "trend_7d": [
        60,
        66,
        77,
        66,
        80,
        58,
        68
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 13,
      "reorder_level": 30,
      "trend_7d": [
        12,
        13,
        11,
        14,
        13,
        13,
        13
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 103,
      "reorder_level": 30,
      "trend_7d": [
        106,
        100,
        91,
        105,
        102,
        99,
        103
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 122,
      "reorder_level": 30,
      "trend_7d": [
        138,
        121,
        113,
        111,
        137,
        111,
        122
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 138,
      "reorder_level": 30,
      "trend_7d": [
        120,
        157,
        127,
        154,
        126,
        127,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 51,
      "reorder_level": 30,
      "trend_7d": [
        46,
        52,
        47,
        59,
        57,
        59,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 123,
      "reorder_level": 30,
      "trend_7d": [
        143,
        143,
        125,
        124,
        144,
        124,
        123
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 73,
      "reorder_level": 30,
      "trend_7d": [
        67,
        80,
        78,
        78,
        72,
        65,
        73
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 197,
      "reorder_level": 40,
      "trend_7d": [
        167,
        196,
        225,
        217,
        182,
        223,
        197
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
        5,
        5,
        5,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 103,
      "reorder_level": 30,
      "trend_7d": [
        107,
        113,
        115,
        95,
        115,
        90,
        103
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 45,
      "reorder_level": 30,
      "trend_7d": [
        52,
        44,
        47,
        40,
        44,
        45,
        45
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 20,
      "reorder_level": 30,
      "trend_7d": [
        21,
        19,
        19,
        23,
        17,
        17,
        20
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 6,
      "reorder_level": 30,
      "trend_7d": [
        6,
        6,
        6,
        5,
        6,
        5,
        6
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 103,
      "reorder_level": 30,
      "trend_7d": [
        92,
        102,
        102,
        100,
        118,
        111,
        103
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 70,
      "reorder_level": 30,
      "trend_7d": [
        60,
        81,
        63,
        61,
        77,
        61,
        70
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 64,
      "reorder_level": 30,
      "trend_7d": [
        71,
        55,
        64,
        57,
        57,
        62,
        64
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 111,
      "reorder_level": 40,
      "trend_7d": [
        107,
        118,
        106,
        106,
        127,
        115,
        111
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 102,
      "reorder_level": 30,
      "trend_7d": [
        96,
        96,
        108,
        116,
        113,
        88,
        102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 120,
      "reorder_level": 30,
      "trend_7d": [
        106,
        138,
        103,
        140,
        108,
        104,
        120
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 30,
      "reorder_level": 40,
      "trend_7d": [
        32,
        26,
        27,
        28,
        28,
        29,
        30
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 139,
      "reorder_level": 40,
      "trend_7d": [
        151,
        139,
        125,
        162,
        122,
        122,
        139
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 27,
      "reorder_level": 40,
      "trend_7d": [
        29,
        31,
        25,
        23,
        25,
        27,
        27
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 29,
      "reorder_level": 15,
      "trend_7d": [
        24,
        25,
        31,
        27,
        31,
        32,
        29
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 65,
      "reorder_level": 20,
      "trend_7d": [
        56,
        55,
        55,
        61,
        64,
        56,
        65
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 11,
      "reorder_level": 15,
      "trend_7d": [
        11,
        9,
        9,
        11,
        10,
        9,
        11
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 33,
      "reorder_level": 15,
      "trend_7d": [
        38,
        35,
        38,
        34,
        30,
        34,
        33
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 49,
      "reorder_level": 20,
      "trend_7d": [
        49,
        47,
        46,
        45,
        46,
        48,
        49
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 13,
      "reorder_level": 15,
      "trend_7d": [
        12,
        15,
        12,
        12,
        13,
        14,
        13
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 43,
      "reorder_level": 15,
      "trend_7d": [
        48,
        48,
        36,
        49,
        48,
        38,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 55,
      "reorder_level": 15,
      "trend_7d": [
        53,
        64,
        52,
        59,
        47,
        58,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        4,
        4,
        4,
        5,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 42,
      "reorder_level": 15,
      "trend_7d": [
        44,
        36,
        38,
        43,
        39,
        40,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 48,
      "reorder_level": 15,
      "trend_7d": [
        47,
        47,
        47,
        43,
        45,
        51,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 42,
      "reorder_level": 15,
      "trend_7d": [
        49,
        48,
        45,
        39,
        37,
        44,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 0,
      "reorder_level": 20,
      "trend_7d": [
        4,
        4,
        5,
        5,
        5,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 27,
      "reorder_level": 15,
      "trend_7d": [
        25,
        26,
        23,
        24,
        24,
        25,
        27
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 53,
      "reorder_level": 15,
      "trend_7d": [
        47,
        59,
        52,
        61,
        56,
        55,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 54,
      "reorder_level": 15,
      "trend_7d": [
        49,
        51,
        58,
        46,
        57,
        50,
        54
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 31,
      "reorder_level": 15,
      "trend_7d": [
        29,
        34,
        30,
        27,
        33,
        31,
        31
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 11,
      "reorder_level": 15,
      "trend_7d": [
        10,
        9,
        10,
        12,
        11,
        11,
        11
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 28,
      "reorder_level": 15,
      "trend_7d": [
        31,
        25,
        30,
        26,
        30,
        26,
        28
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 58,
      "reorder_level": 15,
      "trend_7d": [
        61,
        60,
        62,
        67,
        57,
        63,
        58
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 0,
      "reorder_level": 20,
      "trend_7d": [
        15,
        10,
        6,
        3,
        1,
        0,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 43,
      "reorder_level": 15,
      "trend_7d": [
        46,
        39,
        42,
        37,
        40,
        39,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 28,
      "reorder_level": 20,
      "trend_7d": [
        29,
        24,
        28,
        24,
        28,
        29,
        28
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 67,
      "reorder_level": 20,
      "trend_7d": [
        71,
        61,
        62,
        74,
        63,
        70,
        67
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 562,
      "reorder_level": 100,
      "trend_7d": [
        573,
        596,
        655,
        522,
        643,
        491,
        562
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 714,
      "reorder_level": 150,
      "trend_7d": [
        770,
        808,
        617,
        682,
        628,
        793,
        714
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 1067,
      "reorder_level": 100,
      "trend_7d": [
        1172,
        1208,
        1091,
        1043,
        1165,
        1214,
        1067
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 542,
      "reorder_level": 100,
      "trend_7d": [
        582,
        591,
        603,
        487,
        577,
        511,
        542
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 322,
      "reorder_level": 100,
      "trend_7d": [
        317,
        368,
        325,
        343,
        348,
        306,
        322
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 577,
      "reorder_level": 150,
      "trend_7d": [
        496,
        553,
        557,
        519,
        659,
        641,
        577
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 448,
      "reorder_level": 100,
      "trend_7d": [
        386,
        439,
        398,
        486,
        412,
        416,
        448
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 677,
      "reorder_level": 100,
      "trend_7d": [
        672,
        748,
        577,
        673,
        703,
        751,
        677
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 1086,
      "reorder_level": 100,
      "trend_7d": [
        1085,
        1106,
        934,
        1147,
        1143,
        1105,
        1086
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 41,
      "reorder_level": 100,
      "trend_7d": [
        39,
        37,
        46,
        38,
        35,
        36,
        41
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 1111,
      "reorder_level": 100,
      "trend_7d": [
        1168,
        1017,
        1258,
        1230,
        1008,
        1261,
        1111
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 843,
      "reorder_level": 100,
      "trend_7d": [
        782,
        752,
        950,
        963,
        881,
        755,
        843
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 502,
      "reorder_level": 100,
      "trend_7d": [
        436,
        476,
        591,
        529,
        450,
        578,
        502
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 797,
      "reorder_level": 100,
      "trend_7d": [
        706,
        821,
        908,
        849,
        794,
        680,
        797
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 1115,
      "reorder_level": 100,
      "trend_7d": [
        1002,
        948,
        1221,
        1216,
        968,
        1145,
        1115
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 1161,
      "reorder_level": 150,
      "trend_7d": [
        1210,
        1217,
        1042,
        1110,
        1120,
        1119,
        1161
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 361,
      "reorder_level": 100,
      "trend_7d": [
        331,
        308,
        402,
        398,
        394,
        420,
        361
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 308,
      "reorder_level": 100,
      "trend_7d": [
        309,
        339,
        298,
        322,
        302,
        305,
        308
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 595,
      "reorder_level": 100,
      "trend_7d": [
        604,
        633,
        594,
        507,
        635,
        605,
        595
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 75,
      "reorder_level": 100,
      "trend_7d": [
        67,
        71,
        65,
        73,
        88,
        76,
        75
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 430,
      "reorder_level": 100,
      "trend_7d": [
        397,
        372,
        426,
        505,
        481,
        371,
        430
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 1147,
      "reorder_level": 100,
      "trend_7d": [
        1040,
        1281,
        1116,
        1002,
        1019,
        976,
        1147
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 590,
      "reorder_level": 100,
      "trend_7d": [
        660,
        572,
        608,
        595,
        517,
        523,
        590
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 1105,
      "reorder_level": 100,
      "trend_7d": [
        1301,
        1108,
        1042,
        1118,
        1041,
        1246,
        1105
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 1397,
      "reorder_level": 150,
      "trend_7d": [
        1590,
        1197,
        1211,
        1490,
        1387,
        1504,
        1397
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 676,
      "reorder_level": 100,
      "trend_7d": [
        702,
        699,
        728,
        728,
        604,
        657,
        676
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 321,
      "reorder_level": 100,
      "trend_7d": [
        305,
        363,
        304,
        296,
        342,
        293,
        321
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 681,
      "reorder_level": 150,
      "trend_7d": [
        692,
        667,
        674,
        624,
        715,
        641,
        681
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 658,
      "reorder_level": 150,
      "trend_7d": [
        749,
        664,
        726,
        679,
        714,
        736,
        658
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 44,
      "reorder_level": 150,
      "trend_7d": [
        51,
        47,
        38,
        48,
        49,
        39,
        44
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 329,
      "reorder_level": 60,
      "trend_7d": [
        303,
        291,
        296,
        377,
        296,
        309,
        329
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 496,
      "reorder_level": 80,
      "trend_7d": [
        504,
        474,
        524,
        476,
        512,
        431,
        496
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 240,
      "reorder_level": 60,
      "trend_7d": [
        253,
        267,
        260,
        212,
        259,
        216,
        240
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 350,
      "reorder_level": 60,
      "trend_7d": [
        358,
        312,
        352,
        387,
        355,
        327,
        350
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 250,
      "reorder_level": 60,
      "trend_7d": [
        232,
        229,
        225,
        287,
        243,
        268,
        250
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 440,
      "reorder_level": 80,
      "trend_7d": [
        500,
        487,
        410,
        391,
        389,
        508,
        440
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 312,
      "reorder_level": 60,
      "trend_7d": [
        280,
        335,
        301,
        274,
        368,
        303,
        312
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 201,
      "reorder_level": 60,
      "trend_7d": [
        193,
        213,
        209,
        215,
        214,
        226,
        201
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 279,
      "reorder_level": 60,
      "trend_7d": [
        269,
        237,
        246,
        296,
        239,
        249,
        279
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 289,
      "reorder_level": 60,
      "trend_7d": [
        328,
        326,
        287,
        264,
        276,
        251,
        289
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 407,
      "reorder_level": 60,
      "trend_7d": [
        454,
        406,
        448,
        434,
        380,
        397,
        407
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 378,
      "reorder_level": 60,
      "trend_7d": [
        397,
        350,
        399,
        358,
        332,
        427,
        378
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 381,
      "reorder_level": 60,
      "trend_7d": [
        337,
        370,
        343,
        392,
        358,
        336,
        381
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 294,
      "reorder_level": 60,
      "trend_7d": [
        296,
        277,
        274,
        253,
        253,
        270,
        294
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 383,
      "reorder_level": 60,
      "trend_7d": [
        355,
        433,
        416,
        433,
        369,
        336,
        383
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 588,
      "reorder_level": 80,
      "trend_7d": [
        582,
        536,
        514,
        665,
        559,
        664,
        588
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 266,
      "reorder_level": 60,
      "trend_7d": [
        251,
        257,
        263,
        250,
        307,
        268,
        266
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 428,
      "reorder_level": 60,
      "trend_7d": [
        498,
        493,
        495,
        463,
        405,
        428,
        428
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 340,
      "reorder_level": 60,
      "trend_7d": [
        372,
        365,
        394,
        389,
        308,
        292,
        340
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 26,
      "reorder_level": 60,
      "trend_7d": [
        27,
        30,
        27,
        23,
        25,
        26,
        26
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 304,
      "reorder_level": 60,
      "trend_7d": [
        347,
        351,
        319,
        268,
        303,
        296,
        304
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 212,
      "reorder_level": 60,
      "trend_7d": [
        181,
        227,
        211,
        225,
        248,
        231,
        212
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 279,
      "reorder_level": 60,
      "trend_7d": [
        280,
        281,
        276,
        297,
        257,
        270,
        279
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 387,
      "reorder_level": 60,
      "trend_7d": [
        422,
        384,
        388,
        414,
        352,
        366,
        387
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 166,
      "reorder_level": 80,
      "trend_7d": [
        146,
        195,
        142,
        162,
        188,
        149,
        166
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        5,
        4,
        5,
        4,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 354,
      "reorder_level": 60,
      "trend_7d": [
        358,
        387,
        315,
        415,
        373,
        323,
        354
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 421,
      "reorder_level": 80,
      "trend_7d": [
        439,
        446,
        420,
        414,
        382,
        431,
        421
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 0,
      "reorder_level": 80,
      "trend_7d": [
        4,
        5,
        4,
        4,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 519,
      "reorder_level": 80,
      "trend_7d": [
        541,
        464,
        451,
        580,
        595,
        559,
        519
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 148,
      "reorder_level": 30,
      "trend_7d": [
        146,
        152,
        127,
        136,
        142,
        150,
        148
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 85,
      "reorder_level": 40,
      "trend_7d": [
        91,
        80,
        90,
        83,
        91,
        82,
        85
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 135,
      "reorder_level": 30,
      "trend_7d": [
        115,
        121,
        129,
        133,
        153,
        141,
        135
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 46,
      "reorder_level": 30,
      "trend_7d": [
        48,
        48,
        42,
        41,
        41,
        49,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 126,
      "reorder_level": 30,
      "trend_7d": [
        146,
        120,
        116,
        147,
        111,
        109,
        126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 161,
      "reorder_level": 40,
      "trend_7d": [
        142,
        183,
        140,
        182,
        181,
        152,
        161
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 80,
      "reorder_level": 30,
      "trend_7d": [
        82,
        69,
        79,
        78,
        80,
        86,
        80
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 104,
      "reorder_level": 30,
      "trend_7d": [
        116,
        99,
        100,
        104,
        113,
        114,
        104
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 102,
      "reorder_level": 30,
      "trend_7d": [
        91,
        98,
        90,
        119,
        115,
        109,
        102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 46,
      "reorder_level": 30,
      "trend_7d": [
        51,
        49,
        40,
        49,
        52,
        40,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 62,
      "reorder_level": 30,
      "trend_7d": [
        71,
        58,
        70,
        70,
        63,
        55,
        62
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 134,
      "reorder_level": 30,
      "trend_7d": [
        139,
        155,
        123,
        144,
        130,
        115,
        134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 5,
      "reorder_level": 30,
      "trend_7d": [
        5,
        4,
        5,
        5,
        4,
        4,
        5
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 41,
      "reorder_level": 30,
      "trend_7d": [
        45,
        35,
        40,
        36,
        38,
        40,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 69,
      "reorder_level": 30,
      "trend_7d": [
        75,
        71,
        73,
        77,
        66,
        80,
        69
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 80,
      "reorder_level": 40,
      "trend_7d": [
        92,
        93,
        75,
        68,
        70,
        72,
        80
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 76,
      "reorder_level": 30,
      "trend_7d": [
        81,
        89,
        69,
        77,
        77,
        76,
        76
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 96,
      "reorder_level": 30,
      "trend_7d": [
        94,
        107,
        89,
        92,
        92,
        83,
        96
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 115,
      "reorder_level": 30,
      "trend_7d": [
        109,
        127,
        123,
        128,
        105,
        105,
        115
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 14,
      "reorder_level": 25,
      "trend_7d": [
        30,
        26,
        22,
        19,
        17,
        15,
        14
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 101,
      "reorder_level": 30,
      "trend_7d": [
        118,
        93,
        92,
        91,
        110,
        112,
        101
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 121,
      "reorder_level": 30,
      "trend_7d": [
        111,
        116,
        110,
        140,
        115,
        105,
        121
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
        5,
        4,
        5,
        4,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 42,
      "reorder_level": 30,
      "trend_7d": [
        46,
        47,
        39,
        41,
        39,
        47,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 170,
      "reorder_level": 40,
      "trend_7d": [
        200,
        168,
        176,
        181,
        159,
        178,
        170
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 9,
      "reorder_level": 30,
      "trend_7d": [
        9,
        8,
        10,
        9,
        9,
        10,
        9
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 22,
      "reorder_level": 30,
      "trend_7d": [
        19,
        19,
        22,
        25,
        25,
        25,
        22
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 29,
      "reorder_level": 40,
      "trend_7d": [
        30,
        34,
        25,
        33,
        33,
        31,
        29
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 138,
      "reorder_level": 40,
      "trend_7d": [
        160,
        156,
        139,
        152,
        118,
        151,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 112,
      "reorder_level": 40,
      "trend_7d": [
        120,
        121,
        118,
        100,
        95,
        120,
        112
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 362,
      "reorder_level": 100,
      "trend_7d": [
        336,
        321,
        348,
        315,
        350,
        425,
        362
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 848,
      "reorder_level": 150,
      "trend_7d": [
        802,
        1000,
        731,
        922,
        991,
        735,
        848
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 998,
      "reorder_level": 100,
      "trend_7d": [
        932,
        936,
        1089,
        937,
        986,
        944,
        998
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 621,
      "reorder_level": 100,
      "trend_7d": [
        584,
        570,
        613,
        709,
        541,
        527,
        621
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 29,
      "reorder_level": 100,
      "trend_7d": [
        24,
        31,
        31,
        29,
        28,
        33,
        29
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 39,
      "reorder_level": 150,
      "trend_7d": [
        34,
        34,
        45,
        42,
        37,
        43,
        39
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 736,
      "reorder_level": 100,
      "trend_7d": [
        788,
        776,
        629,
        786,
        741,
        837,
        736
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 349,
      "reorder_level": 100,
      "trend_7d": [
        331,
        316,
        373,
        366,
        392,
        318,
        349
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 854,
      "reorder_level": 100,
      "trend_7d": [
        936,
        1006,
        814,
        931,
        891,
        861,
        854
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 639,
      "reorder_level": 100,
      "trend_7d": [
        638,
        591,
        567,
        552,
        717,
        597,
        639
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 392,
      "reorder_level": 100,
      "trend_7d": [
        457,
        447,
        334,
        454,
        335,
        459,
        392
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 370,
      "reorder_level": 100,
      "trend_7d": [
        325,
        355,
        395,
        426,
        424,
        341,
        370
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 376,
      "reorder_level": 100,
      "trend_7d": [
        423,
        359,
        440,
        340,
        388,
        431,
        376
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 811,
      "reorder_level": 100,
      "trend_7d": [
        870,
        904,
        866,
        713,
        910,
        799,
        811
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        4,
        5,
        5,
        5,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 707,
      "reorder_level": 150,
      "trend_7d": [
        669,
        745,
        702,
        819,
        814,
        680,
        707
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 1121,
      "reorder_level": 100,
      "trend_7d": [
        1082,
        1115,
        1000,
        1211,
        1105,
        1230,
        1121
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 658,
      "reorder_level": 100,
      "trend_7d": [
        678,
        620,
        580,
        734,
        571,
        642,
        658
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 1102,
      "reorder_level": 100,
      "trend_7d": [
        1096,
        1054,
        1032,
        1241,
        940,
        1119,
        1102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 913,
      "reorder_level": 100,
      "trend_7d": [
        802,
        1021,
        799,
        890,
        1021,
        807,
        913
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 33,
      "reorder_level": 100,
      "trend_7d": [
        28,
        31,
        30,
        38,
        28,
        31,
        33
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 1083,
      "reorder_level": 100,
      "trend_7d": [
        1118,
        1082,
        1040,
        1020,
        1213,
        1130,
        1083
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        4,
        5,
        4,
        5,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 63,
      "reorder_level": 100,
      "trend_7d": [
        67,
        61,
        64,
        70,
        61,
        59,
        63
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 741,
      "reorder_level": 150,
      "trend_7d": [
        765,
        827,
        691,
        851,
        838,
        849,
        741
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 402,
      "reorder_level": 100,
      "trend_7d": [
        455,
        349,
        361,
        378,
        372,
        357,
        402
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 386,
      "reorder_level": 100,
      "trend_7d": [
        334,
        453,
        434,
        369,
        342,
        381,
        386
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 532,
      "reorder_level": 150,
      "trend_7d": [
        469,
        472,
        533,
        627,
        591,
        598,
        532
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 1596,
      "reorder_level": 150,
      "trend_7d": [
        1363,
        1848,
        1595,
        1556,
        1844,
        1702,
        1596
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 956,
      "reorder_level": 150,
      "trend_7d": [
        846,
        1042,
        987,
        898,
        909,
        903,
        956
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-001",
      "qty_packs": 124,
      "reorder_level": 60,
      "trend_7d": [
        112,
        105,
        116,
        126,
        122,
        123,
        124
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-002",
      "qty_packs": 596,
      "reorder_level": 80,
      "trend_7d": [
        678,
        608,
        560,
        558,
        528,
        690,
        596
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-003",
      "qty_packs": 451,
      "reorder_level": 60,
      "trend_7d": [
        419,
        492,
        434,
        452,
        449,
        467,
        451
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-004",
      "qty_packs": 209,
      "reorder_level": 60,
      "trend_7d": [
        246,
        236,
        235,
        232,
        206,
        191,
        209
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-005",
      "qty_packs": 193,
      "reorder_level": 60,
      "trend_7d": [
        168,
        209,
        185,
        188,
        167,
        217,
        193
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-006",
      "qty_packs": 60,
      "reorder_level": 80,
      "trend_7d": [
        68,
        62,
        69,
        55,
        58,
        51,
        60
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-007",
      "qty_packs": 430,
      "reorder_level": 60,
      "trend_7d": [
        429,
        498,
        380,
        369,
        493,
        444,
        430
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-008",
      "qty_packs": 293,
      "reorder_level": 60,
      "trend_7d": [
        259,
        272,
        337,
        292,
        325,
        291,
        293
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-009",
      "qty_packs": 136,
      "reorder_level": 60,
      "trend_7d": [
        132,
        123,
        139,
        137,
        125,
        140,
        136
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-010",
      "qty_packs": 319,
      "reorder_level": 60,
      "trend_7d": [
        325,
        348,
        316,
        304,
        366,
        310,
        319
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-011",
      "qty_packs": 457,
      "reorder_level": 60,
      "trend_7d": [
        428,
        394,
        423,
        509,
        487,
        491,
        457
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-012",
      "qty_packs": 478,
      "reorder_level": 60,
      "trend_7d": [
        519,
        427,
        539,
        443,
        505,
        428,
        478
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-013",
      "qty_packs": 120,
      "reorder_level": 60,
      "trend_7d": [
        139,
        105,
        104,
        140,
        138,
        121,
        120
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-014",
      "qty_packs": 458,
      "reorder_level": 60,
      "trend_7d": [
        451,
        533,
        529,
        427,
        527,
        434,
        458
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-015",
      "qty_packs": 368,
      "reorder_level": 60,
      "trend_7d": [
        394,
        345,
        341,
        321,
        359,
        410,
        368
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-016",
      "qty_packs": 246,
      "reorder_level": 80,
      "trend_7d": [
        269,
        227,
        230,
        228,
        273,
        239,
        246
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-017",
      "qty_packs": 310,
      "reorder_level": 60,
      "trend_7d": [
        293,
        336,
        309,
        335,
        280,
        309,
        310
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-018",
      "qty_packs": 462,
      "reorder_level": 60,
      "trend_7d": [
        533,
        513,
        520,
        463,
        491,
        402,
        462
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-019",
      "qty_packs": 218,
      "reorder_level": 60,
      "trend_7d": [
        208,
        185,
        250,
        243,
        239,
        187,
        218
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-020",
      "qty_packs": 123,
      "reorder_level": 60,
      "trend_7d": [
        110,
        137,
        142,
        122,
        118,
        144,
        123
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-021",
      "qty_packs": 456,
      "reorder_level": 60,
      "trend_7d": [
        532,
        460,
        454,
        415,
        416,
        460,
        456
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-022",
      "qty_packs": 300,
      "reorder_level": 60,
      "trend_7d": [
        297,
        312,
        330,
        288,
        283,
        328,
        300
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-023",
      "qty_packs": 250,
      "reorder_level": 60,
      "trend_7d": [
        262,
        239,
        288,
        282,
        249,
        280,
        250
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-024",
      "qty_packs": 181,
      "reorder_level": 60,
      "trend_7d": [
        213,
        200,
        199,
        201,
        186,
        201,
        181
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-025",
      "qty_packs": 168,
      "reorder_level": 80,
      "trend_7d": [
        174,
        197,
        177,
        197,
        166,
        145,
        168
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-026",
      "qty_packs": 449,
      "reorder_level": 60,
      "trend_7d": [
        508,
        485,
        528,
        517,
        390,
        528,
        449
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-027",
      "qty_packs": 258,
      "reorder_level": 60,
      "trend_7d": [
        238,
        300,
        262,
        247,
        255,
        226,
        258
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-028",
      "qty_packs": 230,
      "reorder_level": 80,
      "trend_7d": [
        213,
        234,
        237,
        213,
        264,
        231,
        230
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-029",
      "qty_packs": 541,
      "reorder_level": 80,
      "trend_7d": [
        521,
        514,
        634,
        608,
        463,
        582,
        541
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-030",
      "qty_packs": 509,
      "reorder_level": 80,
      "trend_7d": [
        447,
        568,
        434,
        496,
        459,
        459,
        509
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 145,
      "reorder_level": 30,
      "trend_7d": [
        151,
        153,
        159,
        147,
        167,
        148,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 101,
      "reorder_level": 40,
      "trend_7d": [
        98,
        106,
        111,
        113,
        112,
        105,
        101
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 48,
      "reorder_level": 30,
      "trend_7d": [
        54,
        46,
        46,
        45,
        49,
        54,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 42,
      "reorder_level": 30,
      "trend_7d": [
        47,
        47,
        48,
        49,
        36,
        43,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 20,
      "reorder_level": 30,
      "trend_7d": [
        22,
        17,
        20,
        17,
        20,
        22,
        20
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 127,
      "reorder_level": 40,
      "trend_7d": [
        145,
        145,
        121,
        108,
        141,
        138,
        127
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 24,
      "reorder_level": 30,
      "trend_7d": [
        21,
        27,
        22,
        22,
        28,
        27,
        24
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 64,
      "reorder_level": 30,
      "trend_7d": [
        62,
        65,
        75,
        63,
        63,
        61,
        64
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
        4,
        4,
        5,
        4,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 50,
      "reorder_level": 30,
      "trend_7d": [
        52,
        54,
        56,
        57,
        56,
        47,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 74,
      "reorder_level": 30,
      "trend_7d": [
        70,
        72,
        84,
        71,
        67,
        75,
        74
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 81,
      "reorder_level": 30,
      "trend_7d": [
        74,
        76,
        70,
        85,
        75,
        81,
        81
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 73,
      "reorder_level": 30,
      "trend_7d": [
        80,
        68,
        83,
        70,
        75,
        62,
        73
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 80,
      "reorder_level": 30,
      "trend_7d": [
        68,
        83,
        89,
        90,
        82,
        87,
        80
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 12,
      "reorder_level": 30,
      "trend_7d": [
        10,
        13,
        10,
        12,
        10,
        10,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 96,
      "reorder_level": 40,
      "trend_7d": [
        91,
        98,
        112,
        96,
        87,
        108,
        96
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 60,
      "reorder_level": 30,
      "trend_7d": [
        58,
        64,
        55,
        55,
        66,
        61,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        4,
        5,
        4,
        5,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 59,
      "reorder_level": 30,
      "trend_7d": [
        55,
        60,
        62,
        65,
        66,
        64,
        59
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 102,
      "reorder_level": 30,
      "trend_7d": [
        117,
        93,
        115,
        114,
        99,
        108,
        102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 24,
      "reorder_level": 30,
      "trend_7d": [
        26,
        21,
        26,
        21,
        26,
        22,
        24
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 19,
      "reorder_level": 30,
      "trend_7d": [
        19,
        16,
        16,
        20,
        19,
        16,
        19
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 42,
      "reorder_level": 30,
      "trend_7d": [
        49,
        46,
        42,
        36,
        40,
        48,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 146,
      "reorder_level": 30,
      "trend_7d": [
        156,
        161,
        128,
        154,
        142,
        143,
        146
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 161,
      "reorder_level": 40,
      "trend_7d": [
        149,
        170,
        169,
        177,
        151,
        175,
        161
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 50,
      "reorder_level": 30,
      "trend_7d": [
        58,
        56,
        50,
        46,
        47,
        55,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 70,
      "reorder_level": 30,
      "trend_7d": [
        70,
        74,
        72,
        72,
        62,
        60,
        70
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 190,
      "reorder_level": 40,
      "trend_7d": [
        186,
        185,
        162,
        213,
        171,
        178,
        190
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 136,
      "reorder_level": 40,
      "trend_7d": [
        124,
        145,
        121,
        153,
        153,
        145,
        136
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 108,
      "reorder_level": 40,
      "trend_7d": [
        106,
        98,
        110,
        119,
        127,
        120,
        108
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 909,
      "reorder_level": 100,
      "trend_7d": [
        903,
        1061,
        959,
        949,
        923,
        805,
        909
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 964,
      "reorder_level": 150,
      "trend_7d": [
        890,
        876,
        1016,
        1106,
        1006,
        909,
        964
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 743,
      "reorder_level": 100,
      "trend_7d": [
        825,
        779,
        667,
        770,
        807,
        793,
        743
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 966,
      "reorder_level": 100,
      "trend_7d": [
        1000,
        915,
        894,
        1084,
        1106,
        1085,
        966
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 539,
      "reorder_level": 100,
      "trend_7d": [
        532,
        536,
        458,
        545,
        609,
        495,
        539
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 1348,
      "reorder_level": 150,
      "trend_7d": [
        1386,
        1155,
        1377,
        1170,
        1387,
        1385,
        1348
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 928,
      "reorder_level": 100,
      "trend_7d": [
        854,
        1051,
        939,
        850,
        1093,
        1015,
        928
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 447,
      "reorder_level": 100,
      "trend_7d": [
        506,
        462,
        519,
        394,
        503,
        437,
        447
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 747,
      "reorder_level": 100,
      "trend_7d": [
        716,
        683,
        747,
        642,
        651,
        736,
        747
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 954,
      "reorder_level": 100,
      "trend_7d": [
        930,
        1110,
        1038,
        893,
        1001,
        1103,
        954
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 1142,
      "reorder_level": 100,
      "trend_7d": [
        1001,
        1181,
        1332,
        1210,
        1231,
        1055,
        1142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 312,
      "reorder_level": 100,
      "trend_7d": [
        367,
        320,
        349,
        279,
        301,
        283,
        312
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 1094,
      "reorder_level": 100,
      "trend_7d": [
        950,
        1143,
        1010,
        1249,
        1287,
        1284,
        1094
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 1014,
      "reorder_level": 100,
      "trend_7d": [
        970,
        880,
        935,
        1150,
        1142,
        1128,
        1014
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        4,
        5,
        4,
        5,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 1286,
      "reorder_level": 150,
      "trend_7d": [
        1283,
        1235,
        1308,
        1199,
        1424,
        1119,
        1286
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 1118,
      "reorder_level": 100,
      "trend_7d": [
        1231,
        1257,
        1070,
        1119,
        1045,
        1275,
        1118
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 331,
      "reorder_level": 100,
      "trend_7d": [
        389,
        342,
        358,
        321,
        302,
        329,
        331
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 418,
      "reorder_level": 100,
      "trend_7d": [
        485,
        382,
        464,
        437,
        363,
        491,
        418
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 460,
      "reorder_level": 100,
      "trend_7d": [
        476,
        533,
        525,
        399,
        414,
        456,
        460
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 622,
      "reorder_level": 100,
      "trend_7d": [
        725,
        531,
        668,
        690,
        542,
        606,
        622
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        5,
        5,
        4,
        4,
        4,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 750,
      "reorder_level": 100,
      "trend_7d": [
        728,
        847,
        698,
        760,
        778,
        748,
        750
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 1160,
      "reorder_level": 100,
      "trend_7d": [
        1209,
        1246,
        1279,
        1045,
        1078,
        1361,
        1160
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 459,
      "reorder_level": 150,
      "trend_7d": [
        478,
        440,
        452,
        420,
        489,
        466,
        459
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 1100,
      "reorder_level": 100,
      "trend_7d": [
        1168,
        1239,
        1296,
        1239,
        991,
        1203,
        1100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 44,
      "reorder_level": 100,
      "trend_7d": [
        49,
        41,
        39,
        37,
        37,
        38,
        44
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 1661,
      "reorder_level": 150,
      "trend_7d": [
        1629,
        1508,
        1463,
        1423,
        1867,
        1850,
        1661
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 941,
      "reorder_level": 150,
      "trend_7d": [
        917,
        821,
        943,
        864,
        852,
        983,
        941
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 552,
      "reorder_level": 150,
      "trend_7d": [
        552,
        603,
        624,
        622,
        650,
        614,
        552
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 153,
      "reorder_level": 60,
      "trend_7d": [
        156,
        159,
        159,
        133,
        164,
        158,
        153
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 0,
      "reorder_level": 80,
      "trend_7d": [
        4,
        5,
        4,
        4,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 162,
      "reorder_level": 60,
      "trend_7d": [
        165,
        176,
        165,
        160,
        188,
        157,
        162
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        4,
        5,
        4,
        4,
        5,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 187,
      "reorder_level": 60,
      "trend_7d": [
        162,
        211,
        219,
        198,
        191,
        206,
        187
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 223,
      "reorder_level": 80,
      "trend_7d": [
        194,
        248,
        237,
        257,
        197,
        240,
        223
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 205,
      "reorder_level": 60,
      "trend_7d": [
        187,
        240,
        221,
        188,
        224,
        195,
        205
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 18,
      "reorder_level": 60,
      "trend_7d": [
        19,
        16,
        17,
        18,
        16,
        15,
        18
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 33,
      "reorder_level": 60,
      "trend_7d": [
        37,
        33,
        33,
        29,
        31,
        30,
        33
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 366,
      "reorder_level": 60,
      "trend_7d": [
        345,
        328,
        380,
        408,
        350,
        386,
        366
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 230,
      "reorder_level": 60,
      "trend_7d": [
        232,
        215,
        262,
        247,
        247,
        208,
        230
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 24,
      "reorder_level": 60,
      "trend_7d": [
        26,
        22,
        20,
        25,
        27,
        23,
        24
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 345,
      "reorder_level": 60,
      "trend_7d": [
        302,
        332,
        401,
        351,
        382,
        294,
        345
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 342,
      "reorder_level": 60,
      "trend_7d": [
        291,
        339,
        397,
        389,
        305,
        300,
        342
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 467,
      "reorder_level": 60,
      "trend_7d": [
        494,
        492,
        472,
        498,
        399,
        523,
        467
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 427,
      "reorder_level": 80,
      "trend_7d": [
        390,
        412,
        481,
        371,
        484,
        406,
        427
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 132,
      "reorder_level": 60,
      "trend_7d": [
        114,
        152,
        119,
        149,
        124,
        132,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 157,
      "reorder_level": 60,
      "trend_7d": [
        145,
        156,
        139,
        133,
        166,
        139,
        157
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 204,
      "reorder_level": 60,
      "trend_7d": [
        199,
        208,
        226,
        195,
        204,
        227,
        204
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 147,
      "reorder_level": 60,
      "trend_7d": [
        145,
        145,
        154,
        152,
        145,
        134,
        147
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 31,
      "reorder_level": 60,
      "trend_7d": [
        30,
        30,
        28,
        30,
        32,
        29,
        31
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 332,
      "reorder_level": 60,
      "trend_7d": [
        297,
        336,
        345,
        380,
        321,
        380,
        332
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 196,
      "reorder_level": 60,
      "trend_7d": [
        192,
        178,
        177,
        205,
        189,
        178,
        196
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 289,
      "reorder_level": 60,
      "trend_7d": [
        293,
        247,
        314,
        250,
        306,
        259,
        289
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 0,
      "reorder_level": 80,
      "trend_7d": [
        5,
        4,
        4,
        5,
        5,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 243,
      "reorder_level": 60,
      "trend_7d": [
        224,
        216,
        274,
        275,
        208,
        208,
        243
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 249,
      "reorder_level": 60,
      "trend_7d": [
        247,
        233,
        262,
        232,
        214,
        215,
        249
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 530,
      "reorder_level": 80,
      "trend_7d": [
        581,
        472,
        453,
        605,
        485,
        517,
        530
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 456,
      "reorder_level": 80,
      "trend_7d": [
        401,
        536,
        535,
        463,
        403,
        514,
        456
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 69,
      "reorder_level": 80,
      "trend_7d": [
        69,
        59,
        68,
        77,
        76,
        76,
        69
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 116,
      "reorder_level": 30,
      "trend_7d": [
        101,
        114,
        113,
        131,
        134,
        114,
        116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 0,
      "reorder_level": 40,
      "trend_7d": [
        4,
        4,
        4,
        4,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 86,
      "reorder_level": 30,
      "trend_7d": [
        74,
        91,
        86,
        84,
        83,
        87,
        86
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 93,
      "reorder_level": 30,
      "trend_7d": [
        81,
        81,
        85,
        82,
        89,
        106,
        93
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 11,
      "reorder_level": 30,
      "trend_7d": [
        10,
        10,
        11,
        11,
        10,
        12,
        11
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 143,
      "reorder_level": 40,
      "trend_7d": [
        167,
        156,
        125,
        164,
        154,
        139,
        143
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 92,
      "reorder_level": 30,
      "trend_7d": [
        102,
        101,
        104,
        107,
        90,
        96,
        92
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 100,
      "reorder_level": 30,
      "trend_7d": [
        106,
        116,
        92,
        101,
        108,
        95,
        100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 103,
      "reorder_level": 30,
      "trend_7d": [
        90,
        113,
        96,
        96,
        110,
        113,
        103
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 78,
      "reorder_level": 30,
      "trend_7d": [
        71,
        81,
        90,
        84,
        70,
        89,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
        4,
        5,
        4,
        5,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 128,
      "reorder_level": 30,
      "trend_7d": [
        113,
        126,
        128,
        149,
        120,
        115,
        128
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 22,
      "reorder_level": 30,
      "trend_7d": [
        24,
        22,
        25,
        20,
        21,
        25,
        22
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 143,
      "reorder_level": 30,
      "trend_7d": [
        146,
        121,
        140,
        145,
        145,
        122,
        143
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 130,
      "reorder_level": 30,
      "trend_7d": [
        126,
        147,
        150,
        149,
        139,
        115,
        130
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 165,
      "reorder_level": 40,
      "trend_7d": [
        174,
        141,
        169,
        176,
        145,
        172,
        165
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 80,
      "reorder_level": 30,
      "trend_7d": [
        72,
        93,
        90,
        78,
        68,
        71,
        80
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
        4,
        4,
        5,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        4,
        4,
        5,
        5,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 55,
      "reorder_level": 30,
      "trend_7d": [
        60,
        56,
        54,
        58,
        47,
        56,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 93,
      "reorder_level": 30,
      "trend_7d": [
        104,
        104,
        79,
        84,
        87,
        83,
        93
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 67,
      "reorder_level": 30,
      "trend_7d": [
        61,
        76,
        74,
        67,
        75,
        58,
        67
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        4,
        5,
        5,
        4,
        5,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 125,
      "reorder_level": 30,
      "trend_7d": [
        134,
        137,
        137,
        139,
        146,
        119,
        125
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 36,
      "reorder_level": 40,
      "trend_7d": [
        32,
        37,
        34,
        41,
        42,
        32,
        36
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 91,
      "reorder_level": 30,
      "trend_7d": [
        105,
        82,
        86,
        93,
        84,
        85,
        91
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 78,
      "reorder_level": 30,
      "trend_7d": [
        91,
        78,
        83,
        66,
        78,
        75,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 20,
      "reorder_level": 40,
      "trend_7d": [
        22,
        19,
        18,
        20,
        20,
        19,
        20
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 0,
      "reorder_level": 40,
      "trend_7d": [
        5,
        4,
        5,
        4,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 35,
      "reorder_level": 40,
      "trend_7d": [
        33,
        29,
        39,
        35,
        31,
        40,
        35
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 891,
      "reorder_level": 100,
      "trend_7d": [
        946,
        1024,
        855,
        897,
        803,
        935,
        891
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 53,
      "reorder_level": 150,
      "trend_7d": [
        52,
        59,
        47,
        56,
        59,
        50,
        53
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        5,
        5,
        5,
        5,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 1070,
      "reorder_level": 100,
      "trend_7d": [
        977,
        1163,
        1087,
        1185,
        930,
        1125,
        1070
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 36,
      "reorder_level": 100,
      "trend_7d": [
        31,
        41,
        41,
        35,
        42,
        34,
        36
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 1233,
      "reorder_level": 150,
      "trend_7d": [
        1349,
        1079,
        1212,
        1453,
        1280,
        1361,
        1233
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 1065,
      "reorder_level": 100,
      "trend_7d": [
        939,
        918,
        944,
        1252,
        966,
        928,
        1065
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 1013,
      "reorder_level": 100,
      "trend_7d": [
        1191,
        1162,
        1071,
        1061,
        871,
        1019,
        1013
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 804,
      "reorder_level": 100,
      "trend_7d": [
        813,
        828,
        815,
        854,
        727,
        731,
        804
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 88,
      "reorder_level": 100,
      "trend_7d": [
        81,
        75,
        80,
        79,
        97,
        96,
        88
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 473,
      "reorder_level": 100,
      "trend_7d": [
        509,
        470,
        552,
        409,
        532,
        487,
        473
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 410,
      "reorder_level": 100,
      "trend_7d": [
        440,
        407,
        471,
        430,
        366,
        475,
        410
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 476,
      "reorder_level": 100,
      "trend_7d": [
        549,
        431,
        550,
        552,
        431,
        441,
        476
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 432,
      "reorder_level": 100,
      "trend_7d": [
        404,
        492,
        382,
        500,
        414,
        495,
        432
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 671,
      "reorder_level": 100,
      "trend_7d": [
        673,
        581,
        766,
        672,
        620,
        773,
        671
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 1796,
      "reorder_level": 150,
      "trend_7d": [
        1893,
        1890,
        2018,
        1851,
        1640,
        1665,
        1796
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 50,
      "reorder_level": 100,
      "trend_7d": [
        57,
        48,
        47,
        49,
        44,
        51,
        50
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 1126,
      "reorder_level": 100,
      "trend_7d": [
        1086,
        1307,
        1092,
        974,
        1136,
        1221,
        1126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 661,
      "reorder_level": 100,
      "trend_7d": [
        692,
        685,
        726,
        741,
        613,
        644,
        661
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 478,
      "reorder_level": 100,
      "trend_7d": [
        497,
        550,
        540,
        481,
        488,
        494,
        478
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 793,
      "reorder_level": 100,
      "trend_7d": [
        887,
        798,
        761,
        674,
        902,
        812,
        793
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 1102,
      "reorder_level": 100,
      "trend_7d": [
        1089,
        947,
        1217,
        1001,
        1134,
        1219,
        1102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 837,
      "reorder_level": 100,
      "trend_7d": [
        965,
        914,
        873,
        818,
        942,
        910,
        837
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 665,
      "reorder_level": 100,
      "trend_7d": [
        726,
        570,
        730,
        606,
        749,
        613,
        665
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 125,
      "reorder_level": 150,
      "trend_7d": [
        115,
        112,
        145,
        129,
        127,
        133,
        125
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 1091,
      "reorder_level": 100,
      "trend_7d": [
        1108,
        1145,
        1163,
        996,
        1106,
        1062,
        1091
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 952,
      "reorder_level": 100,
      "trend_7d": [
        1061,
        924,
        1059,
        879,
        873,
        959,
        952
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 1342,
      "reorder_level": 150,
      "trend_7d": [
        1213,
        1394,
        1494,
        1384,
        1151,
        1348,
        1342
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 1446,
      "reorder_level": 150,
      "trend_7d": [
        1432,
        1499,
        1526,
        1583,
        1353,
        1652,
        1446
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 494,
      "reorder_level": 150,
      "trend_7d": [
        476,
        503,
        531,
        537,
        478,
        563,
        494
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 348,
      "reorder_level": 60,
      "trend_7d": [
        360,
        324,
        349,
        399,
        338,
        403,
        348
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 535,
      "reorder_level": 80,
      "trend_7d": [
        472,
        513,
        491,
        487,
        463,
        523,
        535
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 230,
      "reorder_level": 60,
      "trend_7d": [
        216,
        240,
        204,
        264,
        253,
        234,
        230
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 208,
      "reorder_level": 60,
      "trend_7d": [
        187,
        197,
        179,
        211,
        215,
        219,
        208
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 289,
      "reorder_level": 60,
      "trend_7d": [
        303,
        336,
        302,
        262,
        335,
        319,
        289
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 342,
      "reorder_level": 80,
      "trend_7d": [
        299,
        395,
        341,
        314,
        385,
        341,
        342
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 406,
      "reorder_level": 60,
      "trend_7d": [
        393,
        478,
        428,
        477,
        386,
        363,
        406
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 144,
      "reorder_level": 60,
      "trend_7d": [
        157,
        162,
        144,
        135,
        164,
        167,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 289,
      "reorder_level": 60,
      "trend_7d": [
        253,
        321,
        251,
        281,
        300,
        277,
        289
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 364,
      "reorder_level": 60,
      "trend_7d": [
        310,
        358,
        320,
        374,
        346,
        336,
        364
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 366,
      "reorder_level": 60,
      "trend_7d": [
        388,
        393,
        404,
        382,
        378,
        416,
        366
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 457,
      "reorder_level": 60,
      "trend_7d": [
        536,
        399,
        484,
        520,
        418,
        490,
        457
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 161,
      "reorder_level": 60,
      "trend_7d": [
        177,
        147,
        143,
        143,
        163,
        183,
        161
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 328,
      "reorder_level": 60,
      "trend_7d": [
        330,
        358,
        335,
        335,
        340,
        385,
        328
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 227,
      "reorder_level": 60,
      "trend_7d": [
        212,
        237,
        206,
        218,
        225,
        193,
        227
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 590,
      "reorder_level": 80,
      "trend_7d": [
        595,
        577,
        679,
        506,
        658,
        553,
        590
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 171,
      "reorder_level": 60,
      "trend_7d": [
        193,
        152,
        180,
        177,
        161,
        189,
        171
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 162,
      "reorder_level": 60,
      "trend_7d": [
        185,
        171,
        166,
        172,
        163,
        156,
        162
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 29,
      "reorder_level": 60,
      "trend_7d": [
        29,
        30,
        28,
        26,
        34,
        27,
        29
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 407,
      "reorder_level": 60,
      "trend_7d": [
        439,
        368,
        458,
        439,
        355,
        348,
        407
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 231,
      "reorder_level": 60,
      "trend_7d": [
        250,
        225,
        272,
        268,
        211,
        226,
        231
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 415,
      "reorder_level": 60,
      "trend_7d": [
        488,
        427,
        391,
        411,
        418,
        435,
        415
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 276,
      "reorder_level": 60,
      "trend_7d": [
        237,
        246,
        285,
        267,
        239,
        264,
        276
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        5,
        5,
        4,
        4,
        4,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 469,
      "reorder_level": 80,
      "trend_7d": [
        446,
        471,
        500,
        445,
        506,
        398,
        469
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 37,
      "reorder_level": 60,
      "trend_7d": [
        35,
        34,
        35,
        42,
        39,
        38,
        37
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 220,
      "reorder_level": 60,
      "trend_7d": [
        221,
        250,
        243,
        210,
        252,
        231,
        220
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 531,
      "reorder_level": 80,
      "trend_7d": [
        540,
        585,
        562,
        548,
        605,
        575,
        531
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 350,
      "reorder_level": 80,
      "trend_7d": [
        403,
        330,
        342,
        318,
        354,
        368,
        350
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 623,
      "reorder_level": 80,
      "trend_7d": [
        529,
        612,
        606,
        551,
        529,
        591,
        623
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 44,
      "reorder_level": 30,
      "trend_7d": [
        39,
        51,
        39,
        40,
        42,
        39,
        44
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 106,
      "reorder_level": 40,
      "trend_7d": [
        121,
        122,
        118,
        90,
        106,
        118,
        106
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 150,
      "reorder_level": 30,
      "trend_7d": [
        147,
        136,
        148,
        175,
        174,
        158,
        150
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 139,
      "reorder_level": 30,
      "trend_7d": [
        143,
        160,
        121,
        132,
        145,
        128,
        139
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 87,
      "reorder_level": 30,
      "trend_7d": [
        92,
        101,
        93,
        99,
        90,
        94,
        87
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 26,
      "reorder_level": 40,
      "trend_7d": [
        23,
        23,
        26,
        24,
        28,
        22,
        26
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 126,
      "reorder_level": 30,
      "trend_7d": [
        113,
        127,
        128,
        115,
        127,
        120,
        126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 132,
      "reorder_level": 30,
      "trend_7d": [
        155,
        127,
        132,
        139,
        117,
        130,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 51,
      "reorder_level": 30,
      "trend_7d": [
        45,
        57,
        44,
        53,
        44,
        47,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 21,
      "reorder_level": 30,
      "trend_7d": [
        23,
        20,
        21,
        24,
        19,
        18,
        21
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 17,
      "reorder_level": 30,
      "trend_7d": [
        15,
        18,
        17,
        16,
        18,
        18,
        17
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 7,
      "reorder_level": 30,
      "trend_7d": [
        7,
        7,
        7,
        6,
        6,
        6,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 146,
      "reorder_level": 30,
      "trend_7d": [
        139,
        158,
        129,
        141,
        162,
        154,
        146
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 118,
      "reorder_level": 30,
      "trend_7d": [
        101,
        109,
        134,
        133,
        135,
        130,
        118
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 145,
      "reorder_level": 30,
      "trend_7d": [
        162,
        170,
        163,
        165,
        127,
        161,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 106,
      "reorder_level": 40,
      "trend_7d": [
        118,
        96,
        110,
        112,
        92,
        94,
        106
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 50,
      "reorder_level": 30,
      "trend_7d": [
        50,
        58,
        43,
        44,
        58,
        55,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 131,
      "reorder_level": 30,
      "trend_7d": [
        114,
        147,
        117,
        143,
        118,
        127,
        131
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 120,
      "reorder_level": 30,
      "trend_7d": [
        128,
        120,
        102,
        127,
        134,
        141,
        120
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 128,
      "reorder_level": 30,
      "trend_7d": [
        123,
        113,
        146,
        142,
        128,
        137,
        128
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 21,
      "reorder_level": 30,
      "trend_7d": [
        20,
        18,
        22,
        23,
        18,
        23,
        21
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 40,
      "reorder_level": 30,
      "trend_7d": [
        41,
        35,
        36,
        35,
        44,
        42,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
        5,
        4,
        5,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 91,
      "reorder_level": 30,
      "trend_7d": [
        81,
        91,
        78,
        87,
        92,
        92,
        91
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 183,
      "reorder_level": 40,
      "trend_7d": [
        169,
        207,
        175,
        157,
        208,
        165,
        183
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 88,
      "reorder_level": 30,
      "trend_7d": [
        95,
        101,
        87,
        93,
        95,
        95,
        88
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 112,
      "reorder_level": 30,
      "trend_7d": [
        129,
        120,
        106,
        105,
        120,
        118,
        112
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 75,
      "reorder_level": 40,
      "trend_7d": [
        77,
        80,
        81,
        85,
        67,
        76,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 60,
      "reorder_level": 40,
      "trend_7d": [
        70,
        59,
        65,
        58,
        69,
        56,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 21,
      "reorder_level": 40,
      "trend_7d": [
        19,
        21,
        21,
        23,
        23,
        24,
        21
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 1194,
      "reorder_level": 100,
      "trend_7d": [
        1257,
        1278,
        1308,
        1229,
        1345,
        1305,
        1194
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 65,
      "reorder_level": 150,
      "trend_7d": [
        73,
        71,
        56,
        60,
        69,
        65,
        65
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 58,
      "reorder_level": 100,
      "trend_7d": [
        55,
        66,
        57,
        57,
        51,
        66,
        58
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 1121,
      "reorder_level": 100,
      "trend_7d": [
        1248,
        1261,
        1289,
        1219,
        1119,
        1282,
        1121
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 1195,
      "reorder_level": 100,
      "trend_7d": [
        1278,
        1391,
        1114,
        1033,
        1168,
        1072,
        1195
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 91,
      "reorder_level": 150,
      "trend_7d": [
        92,
        87,
        88,
        88,
        96,
        81,
        91
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 1040,
      "reorder_level": 100,
      "trend_7d": [
        884,
        914,
        1115,
        994,
        1176,
        1049,
        1040
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 752,
      "reorder_level": 100,
      "trend_7d": [
        831,
        839,
        858,
        841,
        874,
        725,
        752
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 847,
      "reorder_level": 100,
      "trend_7d": [
        977,
        908,
        934,
        938,
        829,
        725,
        847
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 328,
      "reorder_level": 100,
      "trend_7d": [
        340,
        296,
        336,
        304,
        377,
        337,
        328
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 1085,
      "reorder_level": 100,
      "trend_7d": [
        1256,
        1045,
        1124,
        1205,
        1043,
        1211,
        1085
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 421,
      "reorder_level": 100,
      "trend_7d": [
        441,
        405,
        456,
        397,
        427,
        434,
        421
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 506,
      "reorder_level": 100,
      "trend_7d": [
        495,
        581,
        463,
        577,
        475,
        477,
        506
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 455,
      "reorder_level": 100,
      "trend_7d": [
        399,
        536,
        420,
        519,
        453,
        415,
        455
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 548,
      "reorder_level": 100,
      "trend_7d": [
        546,
        471,
        646,
        594,
        508,
        636,
        548
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 1535,
      "reorder_level": 150,
      "trend_7d": [
        1588,
        1515,
        1588,
        1621,
        1544,
        1570,
        1535
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 479,
      "reorder_level": 100,
      "trend_7d": [
        484,
        432,
        530,
        424,
        466,
        411,
        479
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 542,
      "reorder_level": 100,
      "trend_7d": [
        615,
        547,
        596,
        501,
        485,
        631,
        542
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 393,
      "reorder_level": 100,
      "trend_7d": [
        362,
        411,
        381,
        380,
        385,
        349,
        393
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 703,
      "reorder_level": 100,
      "trend_7d": [
        604,
        703,
        600,
        753,
        760,
        732,
        703
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 428,
      "reorder_level": 100,
      "trend_7d": [
        451,
        406,
        453,
        415,
        449,
        412,
        428
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 557,
      "reorder_level": 100,
      "trend_7d": [
        593,
        612,
        567,
        523,
        611,
        578,
        557
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 657,
      "reorder_level": 100,
      "trend_7d": [
        648,
        623,
        767,
        666,
        774,
        659,
        657
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 423,
      "reorder_level": 100,
      "trend_7d": [
        480,
        485,
        494,
        468,
        437,
        385,
        423
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 1344,
      "reorder_level": 150,
      "trend_7d": [
        1582,
        1344,
        1481,
        1200,
        1259,
        1200,
        1344
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 430,
      "reorder_level": 100,
      "trend_7d": [
        406,
        447,
        372,
        461,
        451,
        377,
        430
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 305,
      "reorder_level": 100,
      "trend_7d": [
        297,
        341,
        323,
        286,
        349,
        332,
        305
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 1043,
      "reorder_level": 150,
      "trend_7d": [
        930,
        902,
        1051,
        980,
        994,
        1067,
        1043
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 510,
      "reorder_level": 150,
      "trend_7d": [
        593,
        524,
        528,
        557,
        490,
        538,
        510
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 1128,
      "reorder_level": 150,
      "trend_7d": [
        1164,
        1193,
        1126,
        1303,
        1277,
        1089,
        1128
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 141,
      "reorder_level": 60,
      "trend_7d": [
        130,
        145,
        148,
        155,
        137,
        135,
        141
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 530,
      "reorder_level": 80,
      "trend_7d": [
        508,
        611,
        478,
        595,
        534,
        551,
        530
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 316,
      "reorder_level": 60,
      "trend_7d": [
        329,
        360,
        320,
        368,
        275,
        281,
        316
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 160,
      "reorder_level": 60,
      "trend_7d": [
        144,
        142,
        143,
        138,
        137,
        155,
        160
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 225,
      "reorder_level": 60,
      "trend_7d": [
        262,
        201,
        252,
        214,
        255,
        205,
        225
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 214,
      "reorder_level": 80,
      "trend_7d": [
        199,
        232,
        196,
        192,
        224,
        242,
        214
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 433,
      "reorder_level": 60,
      "trend_7d": [
        500,
        506,
        489,
        504,
        432,
        469,
        433
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 347,
      "reorder_level": 60,
      "trend_7d": [
        394,
        330,
        353,
        362,
        351,
        357,
        347
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 280,
      "reorder_level": 60,
      "trend_7d": [
        256,
        309,
        320,
        292,
        295,
        294,
        280
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 185,
      "reorder_level": 60,
      "trend_7d": [
        192,
        211,
        190,
        174,
        184,
        216,
        185
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 251,
      "reorder_level": 60,
      "trend_7d": [
        245,
        278,
        263,
        242,
        241,
        240,
        251
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 369,
      "reorder_level": 60,
      "trend_7d": [
        428,
        428,
        408,
        364,
        378,
        381,
        369
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 373,
      "reorder_level": 60,
      "trend_7d": [
        374,
        322,
        418,
        385,
        391,
        414,
        373
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 449,
      "reorder_level": 60,
      "trend_7d": [
        473,
        413,
        504,
        436,
        526,
        408,
        449
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 438,
      "reorder_level": 60,
      "trend_7d": [
        428,
        435,
        385,
        513,
        435,
        402,
        438
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 43,
      "reorder_level": 80,
      "trend_7d": [
        42,
        39,
        43,
        49,
        41,
        44,
        43
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 329,
      "reorder_level": 60,
      "trend_7d": [
        327,
        342,
        303,
        361,
        297,
        351,
        329
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 41,
      "reorder_level": 60,
      "trend_7d": [
        42,
        46,
        34,
        35,
        44,
        43,
        41
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 410,
      "reorder_level": 60,
      "trend_7d": [
        433,
        352,
        401,
        459,
        412,
        422,
        410
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 318,
      "reorder_level": 60,
      "trend_7d": [
        274,
        356,
        340,
        276,
        296,
        348,
        318
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 186,
      "reorder_level": 60,
      "trend_7d": [
        214,
        168,
        167,
        211,
        170,
        158,
        186
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 362,
      "reorder_level": 60,
      "trend_7d": [
        322,
        326,
        401,
        323,
        382,
        425,
        362
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 174,
      "reorder_level": 60,
      "trend_7d": [
        201,
        161,
        188,
        158,
        192,
        173,
        174
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 195,
      "reorder_level": 60,
      "trend_7d": [
        205,
        181,
        211,
        227,
        169,
        193,
        195
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 626,
      "reorder_level": 80,
      "trend_7d": [
        554,
        584,
        651,
        533,
        685,
        636,
        626
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 247,
      "reorder_level": 60,
      "trend_7d": [
        225,
        274,
        283,
        217,
        221,
        224,
        247
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 229,
      "reorder_level": 60,
      "trend_7d": [
        224,
        266,
        206,
        213,
        221,
        266,
        229
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 588,
      "reorder_level": 80,
      "trend_7d": [
        545,
        652,
        506,
        641,
        509,
        541,
        588
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 181,
      "reorder_level": 80,
      "trend_7d": [
        164,
        185,
        185,
        195,
        184,
        191,
        181
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 422,
      "reorder_level": 80,
      "trend_7d": [
        415,
        413,
        458,
        367,
        389,
        468,
        422
      ],
      "status": "IN_STOCK"
    }
  ]
};

  var STORAGE_KEYS = {
    district: "cgmsc_v3_district",
    theme: "cgmsc_v3_theme",
    lang: "cgmsc_v3_lang",
    scanlines: "cgmsc_v3_scanlines",
    basket: "cgmsc_v3_basket",
    watchlist: "cgmsc_v3_watchlist"
  };

  function safeGetStorage(key, defaultVal) {
    try {
      var raw = global.localStorage.getItem(key);
      if (raw === null || raw === undefined) return defaultVal;
      return raw;
    } catch (e) {
      return defaultVal;
    }
  }

  function safeSetStorage(key, val) {
    try {
      global.localStorage.setItem(key, val);
    } catch (e) {
      // Ignore storage quota or private browsing errors
    }
  }

  function safeGetJson(key, defaultVal) {
    try {
      var raw = global.localStorage.getItem(key);
      if (!raw) return defaultVal;
      var parsed = JSON.parse(raw);
      return Array.isArray(defaultVal) && !Array.isArray(parsed) ? defaultVal : parsed;
    } catch (e) {
      return defaultVal;
    }
  }

  function safeSetJson(key, obj) {
    try {
      global.localStorage.setItem(key, JSON.stringify(obj));
    } catch (e) {
      // Ignore storage errors
    }
  }

  var dataset = FALLBACK_DATA;
  var syncInfo = {
    last_attempt: FALLBACK_DATA.meta.last_updated,
    last_success: FALLBACK_DATA.meta.last_updated,
    source_status: "CACHED_SNAPSHOT",
    records_parsed: FALLBACK_DATA.inventory.length,
    scraper_version: "3.0.0"
  };

  function buildLookups(data) {
    var districtMap = {};
    var facilityMap = {};
    var edlMap = {};
    (data.districts || []).forEach(function (d) { districtMap[d.id] = d; });
    (data.facilities || []).forEach(function (f) { facilityMap[f.id] = f; });
    (data.edl || []).forEach(function (e) { edlMap[e.code] = e; });
    return {
      districtMap: districtMap,
      facilityMap: facilityMap,
      edlMap: edlMap
    };
  }

  var lookups = buildLookups(dataset);

  function loadRemoteData() {
    var proto = global.location && global.location.protocol ? global.location.protocol : "file:";
    if (proto !== "http:" && proto !== "https:") {
      return Promise.resolve({ data: dataset, sync: syncInfo, isLive: false });
    }
    var bust = "?t=" + Date.now();
    var pData = fetch("./data/cgmsc_data.json" + bust)
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
    var pSync = fetch("./data/sync_log.json" + bust)
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });

    return Promise.all([pData, pSync]).then(function (results) {
      var remoteData = results[0];
      var remoteSync = results[1];
      if (remoteData && Array.isArray(remoteData.edl) && Array.isArray(remoteData.inventory) && remoteData.inventory.length > 0) {
        dataset = remoteData;
        lookups = buildLookups(dataset);
      }
      if (remoteSync && remoteSync.source_status) {
        syncInfo = remoteSync;
      }
      var isLive = syncInfo.source_status === "LIVE_DPDMIS_SYNC" || syncInfo.source_status === "LIVE";
      return { data: dataset, sync: syncInfo, isLive: isLive };
    });
  }

  function getDistricts() {
    return dataset.districts || [];
  }

  function getFacilitiesByDistrict(districtId) {
    var list = dataset.facilities || [];
    if (!districtId || districtId === "ALL") return list.slice();
    return list.filter(function (f) { return f.district_id === districtId; });
  }

  function getEdlList() {
    return dataset.edl || [];
  }

  function getInventoryEnriched(districtId, facilityId) {
    var facMap = lookups.facilityMap;
    var edlMap = lookups.edlMap;
    var rows = [];
    (dataset.inventory || []).forEach(function (item) {
      var fac = facMap[item.facility_id];
      var drug = edlMap[item.edl_code];
      if (!fac || !drug) return;
      if (districtId && districtId !== "ALL" && fac.district_id !== districtId) return;
      if (facilityId && facilityId !== "ALL" && fac.id !== facilityId) return;
      var totalUnits = (Number(item.qty_packs) || 0) * (Number(drug.pack_multiplier) || 1);
      rows.push({
        facility_id: fac.id,
        facility: fac,
        edl_code: drug.code,
        drug: drug,
        qty_packs: Number(item.qty_packs) || 0,
        total_units: totalUnits,
        reorder_level: Number(item.reorder_level) || 0,
        trend_7d: Array.isArray(item.trend_7d) ? item.trend_7d : [0, 0, 0, 0, 0, 0, 0],
        status: item.status || "OUT_OF_STOCK"
      });
    });
    return rows;
  }

  function computeKpis(districtId) {
    var facs = getFacilitiesByDistrict(districtId);
    var rows = getInventoryEnriched(districtId, "ALL");
    var total = rows.length;
    var inStockCount = 0;
    var stockOutCount = 0;
    var uniqueEdl = {};
    rows.forEach(function (r) {
      uniqueEdl[r.edl_code] = true;
      if (r.status === "IN_STOCK" || r.status === "LOW_STOCK") {
        inStockCount += 1;
      }
      if (r.status === "OUT_OF_STOCK") {
        stockOutCount += 1;
      }
    });
    var availabilityPct = total > 0 ? Math.round((inStockCount / total) * 100) : 0;
    return {
      medicinesTracked: Object.keys(uniqueEdl).length || (dataset.edl ? dataset.edl.length : 0),
      facilitiesCovered: facs.length,
      availabilityPct: availabilityPct,
      stockOuts: stockOutCount
    };
  }

  function findOutOfStockRescue(districtId, facilityId, edlCode) {
    var targetDrug = lookups.edlMap[edlCode];
    if (!targetDrug) return { alternatives: [], sameSalt: [] };

    // Nearest facilities in the same district where this drug IS available
    var distRows = getInventoryEnriched(districtId, "ALL");
    var alternatives = distRows
      .filter(function (r) {
        return r.edl_code === edlCode &&
          r.facility_id !== facilityId &&
          (r.status === "IN_STOCK" || r.status === "LOW_STOCK");
      })
      .sort(function (a, b) {
        return (a.facility.distance_km_from_hq || 0) - (b.facility.distance_km_from_hq || 0);
      })
      .slice(0, 4);

    // Same-Salt Therapeutic Equivalents in stock at selected facility (or district)
    var targetSalt = (targetDrug.salt || "").toLowerCase();
    var scopeRows = facilityId && facilityId !== "ALL"
      ? getInventoryEnriched(districtId, facilityId)
      : distRows;

    var seenCodes = {};
    var sameSalt = [];
    scopeRows.forEach(function (r) {
      if (r.edl_code === edlCode) return;
      if ((r.drug.salt || "").toLowerCase() === targetSalt &&
          (r.status === "IN_STOCK" || r.status === "LOW_STOCK") &&
          !seenCodes[r.edl_code + "::" + r.facility_id]) {
        seenCodes[r.edl_code + "::" + r.facility_id] = true;
        sameSalt.push(r);
      }
    });

    return {
      drug: targetDrug,
      alternatives: alternatives,
      sameSalt: sameSalt.slice(0, 4)
    };
  }

  function getFacilityHealthStats(districtId) {
    var facs = getFacilitiesByDistrict(districtId);
    return facs.map(function (fac) {
      var rows = getInventoryEnriched(districtId, fac.id);
      var total = rows.length;
      var inStock = 0;
      var lowStock = 0;
      var outStock = 0;
      rows.forEach(function (r) {
        if (r.status === "IN_STOCK") inStock += 1;
        else if (r.status === "LOW_STOCK") lowStock += 1;
        else outStock += 1;
      });
      var healthPct = total > 0 ? Math.round(((inStock + lowStock * 0.5) / total) * 100) : 0;
      return {
        facility: fac,
        totalTracked: total,
        inStock: inStock,
        lowStock: lowStock,
        outStock: outStock,
        healthPct: healthPct
      };
    });
  }

  function rankFacilitiesForBasket(districtId, basketCodes) {
    var facs = getFacilitiesByDistrict(districtId);
    if (!Array.isArray(basketCodes) || basketCodes.length === 0) return [];
    return facs.map(function (fac) {
      var rows = getInventoryEnriched(districtId, fac.id);
      var rowByCode = {};
      rows.forEach(function (r) { rowByCode[r.edl_code] = r; });
      var available = [];
      var missing = [];
      basketCodes.forEach(function (code) {
        var match = rowByCode[code];
        var drug = lookups.edlMap[code];
        if (match && (match.status === "IN_STOCK" || match.status === "LOW_STOCK")) {
          available.push(match);
        } else {
          missing.push(drug || { code: code, name_en: code, name_hi: code });
        }
      });
      return {
        facility: fac,
        availableCount: available.length,
        totalRequested: basketCodes.length,
        availableItems: available,
        missingItems: missing
      };
    }).sort(function (a, b) {
      if (b.availableCount !== a.availableCount) return b.availableCount - a.availableCount;
      return (a.facility.distance_km_from_hq || 0) - (b.facility.distance_km_from_hq || 0);
    });
  }

  CGMSC.Data = {
    STORAGE_KEYS: STORAGE_KEYS,
    loadRemoteData: loadRemoteData,
    getMeta: function () { return dataset.meta || {}; },
    getSyncInfo: function () { return syncInfo; },
    getDistricts: getDistricts,
    getDistrictById: function (id) { return lookups.districtMap[id] || null; },
    getFacilitiesByDistrict: getFacilitiesByDistrict,
    getFacilityById: function (id) { return lookups.facilityMap[id] || null; },
    getEdlList: getEdlList,
    getEdlByCode: function (code) { return lookups.edlMap[code] || null; },
    getInventoryEnriched: getInventoryEnriched,
    computeKpis: computeKpis,
    findOutOfStockRescue: findOutOfStockRescue,
    getFacilityHealthStats: getFacilityHealthStats,
    rankFacilitiesForBasket: rankFacilitiesForBasket,
    safeGetStorage: safeGetStorage,
    safeSetStorage: safeSetStorage,
    safeGetJson: safeGetJson,
    safeSetJson: safeSetJson
  };
})(window);

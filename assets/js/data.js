(function (global) {
  "use strict";

  var CGMSC = global.CGMSC = global.CGMSC || {};

  var FALLBACK_DATA = {
  "meta": {
    "app_name": "CGMSC Medicine Finder",
    "source": "CGMSCL / DPDMIS Open Snapshot",
    "last_updated": "2026-12-16T06:00:00+05:30",
    "published_at": "2026-12-16T14:15:00+05:30",
    "total_edl": 50,
    "total_facilities": 24,
    "total_records": 1171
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
      "opd_hours": "10:00–17:00 (24x7 Dispatch)",
      "last_updated_at": "2026-12-16T08:15:00+05:30"
    },
    {
      "id": "KOR-DH-01",
      "district_id": "korba",
      "name_en": "Medical College & District Hospital, Korba",
      "name_hi": "मेडिकल कॉलेज एवं जिला चिकित्सालय, कोरबा",
      "type": "DIST_HOSPITAL",
      "block": "Korba",
      "distance_km_from_hq": 0,
      "opd_hours": "09:00–14:00, 17:00–19:00",
      "last_updated_at": "2026-12-16T11:20:00+05:30"
    },
    {
      "id": "KOR-CHC-01",
      "district_id": "korba",
      "name_en": "CHC Katghora",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, कटघोरा",
      "type": "CHC",
      "block": "Katghora",
      "distance_km_from_hq": 28,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T10:40:00+05:30"
    },
    {
      "id": "KOR-CHC-02",
      "district_id": "korba",
      "name_en": "CHC Pali",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, पाली",
      "type": "CHC",
      "block": "Pali",
      "distance_km_from_hq": 44,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T09:55:00+05:30"
    },
    {
      "id": "KOR-PHC-01",
      "district_id": "korba",
      "name_en": "PHC Banki Mongra",
      "name_hi": "प्राथमिक स्वास्थ्य केंद्र, बांकी मोंगरा",
      "type": "PHC",
      "block": "Katghora",
      "distance_km_from_hq": 18,
      "opd_hours": "09:00–14:00",
      "last_updated_at": "2026-12-16T10:15:00+05:30"
    },
    {
      "id": "KOR-PHC-02",
      "district_id": "korba",
      "name_en": "PHC Dipka",
      "name_hi": "प्राथमिक स्वास्थ्य केंद्र, दीपका",
      "type": "PHC",
      "block": "Katghora",
      "distance_km_from_hq": 24,
      "opd_hours": "09:00–14:00",
      "last_updated_at": "2026-12-16T09:30:00+05:30"
    },
    {
      "id": "RPR-DDW-01",
      "district_id": "raipur",
      "name_en": "State & District Drug Warehouse, Raipur",
      "name_hi": "राज्य एवं जिला औषधि भंडार, रायपुर",
      "type": "WAREHOUSE",
      "block": "Raipur",
      "distance_km_from_hq": 5,
      "opd_hours": "10:00–17:00 (24x7 Dispatch)",
      "last_updated_at": "2026-12-16T08:00:00+05:30"
    },
    {
      "id": "RPR-MC-01",
      "district_id": "raipur",
      "name_en": "Dr. B.R.A.M. Hospital (Mekahara), Raipur",
      "name_hi": "डॉ. भीमराव अंबेडकर स्मृति चिकित्सालय (मेकाहारा), रायपुर",
      "type": "DIST_HOSPITAL",
      "block": "Raipur",
      "distance_km_from_hq": 0,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T11:45:00+05:30"
    },
    {
      "id": "RPR-CHC-01",
      "district_id": "raipur",
      "name_en": "CHC Abhanpur",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, अभनपुर",
      "type": "CHC",
      "block": "Abhanpur",
      "distance_km_from_hq": 28,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T10:05:00+05:30"
    },
    {
      "id": "RPR-PHC-01",
      "district_id": "raipur",
      "name_en": "PHC Mana Camp",
      "name_hi": "प्राथमिक स्वास्थ्य केंद्र, माना कैंप",
      "type": "PHC",
      "block": "Dharsiwa",
      "distance_km_from_hq": 15,
      "opd_hours": "09:00–14:00",
      "last_updated_at": "2026-12-16T09:20:00+05:30"
    },
    {
      "id": "BSP-DDW-01",
      "district_id": "bilaspur",
      "name_en": "District Drug Warehouse, Bilaspur",
      "name_hi": "जिला औषधि भंडार, बिलासपुर",
      "type": "WAREHOUSE",
      "block": "Bilaspur",
      "distance_km_from_hq": 4,
      "opd_hours": "10:00–17:00",
      "last_updated_at": "2026-12-16T08:30:00+05:30"
    },
    {
      "id": "BSP-MC-01",
      "district_id": "bilaspur",
      "name_en": "CIMS Medical College & Hospital, Bilaspur",
      "name_hi": "सिम्स मेडिकल कॉलेज एवं अस्पताल, बिलासपुर",
      "type": "DIST_HOSPITAL",
      "block": "Bilaspur",
      "distance_km_from_hq": 0,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T11:10:00+05:30"
    },
    {
      "id": "BSP-CHC-01",
      "district_id": "bilaspur",
      "name_en": "CHC Takhatpur",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, तखतपुर",
      "type": "CHC",
      "block": "Takhatpur",
      "distance_km_from_hq": 29,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T10:25:00+05:30"
    },
    {
      "id": "DRG-DDW-01",
      "district_id": "durg",
      "name_en": "District Drug Warehouse, Durg",
      "name_hi": "जिला औषधि भंडार, दुर्ग",
      "type": "WAREHOUSE",
      "block": "Durg",
      "distance_km_from_hq": 3,
      "opd_hours": "10:00–17:00",
      "last_updated_at": "2026-12-16T08:45:00+05:30"
    },
    {
      "id": "DRG-DH-01",
      "district_id": "durg",
      "name_en": "District Hospital, Durg",
      "name_hi": "जिला चिकित्सालय, दुर्ग",
      "type": "DIST_HOSPITAL",
      "block": "Durg",
      "distance_km_from_hq": 0,
      "opd_hours": "09:00–14:00, 17:00–19:00",
      "last_updated_at": "2026-12-16T11:05:00+05:30"
    },
    {
      "id": "DRG-CHC-01",
      "district_id": "durg",
      "name_en": "CHC Patan",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, पाटन",
      "type": "CHC",
      "block": "Patan",
      "distance_km_from_hq": 32,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T09:50:00+05:30"
    },
    {
      "id": "RJN-DDW-01",
      "district_id": "rajnandgaon",
      "name_en": "District Drug Warehouse, Rajnandgaon",
      "name_hi": "जिला औषधि भंडार, राजनांदगांव",
      "type": "WAREHOUSE",
      "block": "Rajnandgaon",
      "distance_km_from_hq": 4,
      "opd_hours": "10:00–17:00",
      "last_updated_at": "2026-12-16T08:20:00+05:30"
    },
    {
      "id": "RJN-MC-01",
      "district_id": "rajnandgaon",
      "name_en": "Govt. Medical College Hospital, Rajnandgaon",
      "name_hi": "शासकीय मेडिकल कॉलेज अस्पताल, राजनांदगांव",
      "type": "DIST_HOSPITAL",
      "block": "Rajnandgaon",
      "distance_km_from_hq": 0,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T11:00:00+05:30"
    },
    {
      "id": "RJN-CHC-01",
      "district_id": "rajnandgaon",
      "name_en": "CHC Dongargarh",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, डोंगरगढ़",
      "type": "CHC",
      "block": "Dongargarh",
      "distance_km_from_hq": 36,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T10:10:00+05:30"
    },
    {
      "id": "SRG-DDW-01",
      "district_id": "surguja",
      "name_en": "District Drug Warehouse, Ambikapur",
      "name_hi": "जिला औषधि भंडार, अंबिकापुर",
      "type": "WAREHOUSE",
      "block": "Ambikapur",
      "distance_km_from_hq": 3,
      "opd_hours": "10:00–17:00",
      "last_updated_at": "2026-12-16T08:10:00+05:30"
    },
    {
      "id": "SRG-MC-01",
      "district_id": "surguja",
      "name_en": "Govt. Medical College Hospital, Ambikapur",
      "name_hi": "शासकीय मेडिकल कॉलेज अस्पताल, अंबिकापुर",
      "type": "DIST_HOSPITAL",
      "block": "Ambikapur",
      "distance_km_from_hq": 0,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T10:55:00+05:30"
    },
    {
      "id": "SRG-CHC-01",
      "district_id": "surguja",
      "name_en": "CHC Sitapur",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, सीतापुर",
      "type": "CHC",
      "block": "Sitapur",
      "distance_km_from_hq": 56,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T09:40:00+05:30"
    },
    {
      "id": "BST-DDW-01",
      "district_id": "bastar",
      "name_en": "District Drug Warehouse, Jagdalpur",
      "name_hi": "जिला औषधि भंडार, जगदलपुर",
      "type": "WAREHOUSE",
      "block": "Jagdalpur",
      "distance_km_from_hq": 4,
      "opd_hours": "10:00–17:00",
      "last_updated_at": "2026-12-16T08:05:00+05:30"
    },
    {
      "id": "BST-MC-01",
      "district_id": "bastar",
      "name_en": "Govt. Medical College (Dimrapal), Jagdalpur",
      "name_hi": "शासकीय मेडिकल कॉलेज (डिमारपाल), जगदलपुर",
      "type": "DIST_HOSPITAL",
      "block": "Jagdalpur",
      "distance_km_from_hq": 10,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T11:15:00+05:30"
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
    },
    {
      "code": "EDL-031",
      "name_en": "Vitamin B-Complex Tablet (NFI)",
      "name_hi": "विटामिन बी-कॉम्प्लेक्स टैबलेट",
      "salt": "Thiamine + Riboflavin + Pyridoxine + Niacinamide",
      "category": "Vitamins/Supplements",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Treats vitamin B deficiency, mouth ulcers, fatigue, and nerve weakness.",
      "usage_hi": "विटामिन बी की कमी, मुंह के छाले, कमजोरी और नसों की ताकत के लिए।",
      "caution_en": "May turn urine bright yellow (harmless riboflavin effect)."
    },
    {
      "code": "EDL-032",
      "name_en": "Vitamin B-Complex + B12 Syrup",
      "name_hi": "विटामिन बी-कॉम्प्लेक्स + बी12 सिरप",
      "salt": "Vitamin B-Complex + Cyanocobalamin",
      "category": "Vitamins/Supplements",
      "dosage_form": "Syrup (200 ml)",
      "pack_multiplier": 1,
      "unit_label": "Bottles",
      "usage_en": "Nutritional supplement syrup for general weakness and recovery.",
      "usage_hi": "सामान्य कमजोरी, भूख न लगने और बीमारी से उबरने के लिए टॉनिक।",
      "caution_en": "Store in a cool, dry place away from direct sunlight."
    },
    {
      "code": "EDL-033",
      "name_en": "Ascorbic Acid (Vitamin C) 500 mg Tablet",
      "name_hi": "विटामिन सी (एस्कॉर्बिक एसिड) 500 मिग्रा",
      "salt": "Ascorbic Acid",
      "category": "Vitamins/Supplements",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Supports immunity, wound healing, and improves iron absorption.",
      "usage_hi": "रोग प्रतिरोधक क्षमता, घाव भरने और आयरन के अवशोषण में सहायक।",
      "caution_en": "Take with water; avoid excessive doses in kidney stone history."
    },
    {
      "code": "EDL-034",
      "name_en": "Zinc Sulphate 20 mg Dispersible Tablet",
      "name_hi": "जिंक सल्फेट 20 मिग्रा डिस्पर्सिबल टैबलेट",
      "salt": "Zinc Sulphate",
      "category": "Maternal/Pediatric",
      "dosage_form": "Dispersible Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Used alongside ORS for 14 days in pediatric diarrhea to speed recovery.",
      "usage_hi": "बच्चों में दस्त होने पर ORS के साथ 14 दिन तक दी जाने वाली आवश्यक दवा।",
      "caution_en": "Dissolve in clean water or breast milk."
    },
    {
      "code": "EDL-035",
      "name_en": "Albendazole 400 mg Chewable Tablet",
      "name_hi": "एल्बेंडाज़ोल 400 मिग्रा चबाने वाली टैबलेट",
      "salt": "Albendazole",
      "category": "GI",
      "dosage_form": "Chewable Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Deworming medicine for intestinal worm infections in adults and children.",
      "usage_hi": "पेट के कीड़े (कृमि) समाप्त करने की दवा।",
      "caution_en": "Chew thoroughly before swallowing; avoid in early pregnancy."
    },
    {
      "code": "EDL-036",
      "name_en": "Omeprazole 20 mg Capsule",
      "name_hi": "ओमेप्राज़ोल 20 मिग्रा कैप्सूल",
      "salt": "Omeprazole",
      "category": "GI",
      "dosage_form": "Capsule",
      "pack_multiplier": 100,
      "unit_label": "Capsules",
      "usage_en": "Proton pump inhibitor for acidity, acid reflux, and stomach ulcers.",
      "usage_hi": "एसिडिटी, खट्टी डकार और पेट के अल्सर के इलाज के लिए।",
      "caution_en": "Take 30 minutes before morning meal."
    },
    {
      "code": "EDL-037",
      "name_en": "Ondansetron 4 mg Tablet",
      "name_hi": "ऑन्डेनसेट्रॉन 4 मिग्रा टैबलेट",
      "salt": "Ondansetron",
      "category": "GI",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Prevents and stops nausea and vomiting.",
      "usage_hi": "उल्टी और जी मिचलाने से तुरंत राहत के लिए।",
      "caution_en": "Use only as directed by a doctor."
    },
    {
      "code": "EDL-038",
      "name_en": "Amoxicillin 500 mg + Clavulanic Acid 125 mg",
      "name_hi": "एमोक्सिसिलिन 500 + क्लैवुलैनिक एसिड 125 मिग्रा",
      "salt": "Amoxicillin + Clavulanic Acid",
      "category": "Antibiotics",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Enhanced broad-spectrum antibiotic for resistant respiratory/dental infections.",
      "usage_hi": "गंभीर श्वसन, कान और दांत के बैक्टीरियल संक्रमण के लिए।",
      "caution_en": "Take at the start of a meal to minimize stomach upset."
    },
    {
      "code": "EDL-039",
      "name_en": "Doxycycline 100 mg Capsule",
      "name_hi": "डॉक्सीसाइक्लिन 100 मिग्रा कैप्सूल",
      "salt": "Doxycycline",
      "category": "Antibiotics",
      "dosage_form": "Capsule",
      "pack_multiplier": 100,
      "unit_label": "Capsules",
      "usage_en": "Tetracycline antibiotic for respiratory, skin, and vector-borne fevers.",
      "usage_hi": "फेफड़ों, त्वचा और मौसमी बुखार के संक्रमण के लिए एंटीबायोटिक।",
      "caution_en": "Swallow upright with plenty of water; avoid lying down for 30 mins."
    },
    {
      "code": "EDL-040",
      "name_en": "Ofloxacin 200 mg Tablet",
      "name_hi": "ऑफ्लोक्सासिन 200 मिग्रा टैबलेट",
      "salt": "Ofloxacin",
      "category": "Antibiotics",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Antibiotic for urinary tract, diarrheal, and respiratory infections.",
      "usage_hi": "दस्त, मूत्र मार्ग और श्वसन संक्रमण के इलाज के लिए।",
      "caution_en": "Complete full course; maintain hydration."
    },
    {
      "code": "EDL-041",
      "name_en": "Mefenamic Acid 500 mg Tablet",
      "name_hi": "मेफेनामिक एसिड 500 मिग्रा टैबलेट",
      "salt": "Mefenamic Acid",
      "category": "Fever/Pain",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Pain reliever for menstrual cramps, muscle pain, and fever.",
      "usage_hi": "मासिक धर्म दर्द, मांसपेशियों के दर्द और बुखार में उपयोगी।",
      "caution_en": "Take after food."
    },
    {
      "code": "EDL-042",
      "name_en": "Atorvastatin 10 mg Tablet",
      "name_hi": "एटोरवास्टेटिन 10 मिग्रा टैबलेट",
      "salt": "Atorvastatin",
      "category": "Hypertension",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Lowers cholesterol and reduces heart attack/stroke risk.",
      "usage_hi": "कोलेस्ट्रॉल कम करने और हृदय रोग से बचाव के लिए।",
      "caution_en": "Usually taken at night; report unexplained muscle pain."
    },
    {
      "code": "EDL-043",
      "name_en": "Losartan 50 mg Tablet",
      "name_hi": "लोसार्टन 50 मिग्रा टैबलेट",
      "salt": "Losartan",
      "category": "Hypertension",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Blood pressure lowering medicine that also protects diabetic kidneys.",
      "usage_hi": "हाई बीपी नियंत्रण और डायबिटीज में किडनी सुरक्षा के लिए।",
      "caution_en": "Avoid during pregnancy."
    },
    {
      "code": "EDL-044",
      "name_en": "Furosemide 40 mg Tablet",
      "name_hi": "फ्यूरोसेमाइड 40 मिग्रा टैबलेट",
      "salt": "Furosemide",
      "category": "Hypertension",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Diuretic (water pill) for fluid overload, swelling, and heart failure.",
      "usage_hi": "शरीर में सूजन (पानी भरना) और हाई बीपी कम करने की दवा।",
      "caution_en": "Take in the morning so urination does not disturb sleep."
    },
    {
      "code": "EDL-045",
      "name_en": "Levothyroxine 50 mcg Tablet",
      "name_hi": "लेवोथायरोक्सिन 50 एमसीजी टैबलेट",
      "salt": "Levothyroxine",
      "category": "Diabetes",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Thyroid hormone replacement for hypothyroidism.",
      "usage_hi": "थायराइड (हाइपोथायरायडिज्म) के नियमित उपचार के लिए।",
      "caution_en": "Take on an empty stomach 30–60 mins before breakfast."
    },
    {
      "code": "EDL-046",
      "name_en": "Prednisolone 10 mg Tablet",
      "name_hi": "प्रेडनिसोलोन 10 मिग्रा टैबलेट",
      "salt": "Prednisolone",
      "category": "Respiratory/Cough",
      "dosage_form": "Tablet",
      "pack_multiplier": 100,
      "unit_label": "Tablets",
      "usage_en": "Short-course corticosteroid for severe asthma flare-ups and allergies.",
      "usage_hi": "गंभीर दमा, एलर्जी और सूजन को नियंत्रित करने के लिए।",
      "caution_en": "Take after food; never stop abruptly after prolonged use."
    },
    {
      "code": "EDL-047",
      "name_en": "Budesonide 200 mcg Inhaler",
      "name_hi": "ब्यूडेसोनाइड 200 एमसीजी इनहेलर",
      "salt": "Budesonide",
      "category": "Respiratory/Cough",
      "dosage_form": "MDI Inhaler",
      "pack_multiplier": 1,
      "unit_label": "Inhalers",
      "usage_en": "Preventer inhaler for chronic asthma airway inflammation.",
      "usage_hi": "दमा (अस्थमा) के दौरों को रोकने वाला नियमित इनहेलर।",
      "caution_en": "Rinse mouth with water after each inhalation."
    },
    {
      "code": "EDL-048",
      "name_en": "Povidone-Iodine 5% Solution",
      "name_hi": "पोविडोन-आयोडीन 5% घोल",
      "salt": "Povidone-Iodine",
      "category": "Topical/Antiseptic",
      "dosage_form": "Solution (100 ml)",
      "pack_multiplier": 1,
      "unit_label": "Bottles",
      "usage_en": "Topical antiseptic for cleaning cuts, wounds, and surgical dressing.",
      "usage_hi": "चोट, घाव और ड्रेसिंग की सफाई के लिए एंटीसेप्टिक घोल।",
      "caution_en": "For external use only."
    },
    {
      "code": "EDL-049",
      "name_en": "Clotrimazole 1% Cream",
      "name_hi": "क्लोट्रिमाज़ोल 1% क्रीम",
      "salt": "Clotrimazole",
      "category": "Topical/Antiseptic",
      "dosage_form": "Cream Tube (15 g)",
      "pack_multiplier": 1,
      "unit_label": "Tubes",
      "usage_en": "Antifungal skin cream for ringworm, itching, and fungal infections.",
      "usage_hi": "दाद, खाज और फंगल त्वचा संक्रमण के लिए क्रीम।",
      "caution_en": "Apply thinly twice daily; continue 1 week after rash clears."
    },
    {
      "code": "EDL-050",
      "name_en": "Dextrose 5% (D5) 500 ml IV Fluid",
      "name_hi": "डेक्सट्रोज़ 5% (D5) 500 मिली आईवी",
      "salt": "Dextrose 5%",
      "category": "Emergency IVs",
      "dosage_form": "IV Bottle",
      "pack_multiplier": 1,
      "unit_label": "Bottles",
      "usage_en": "IV glucose fluid for hypoglycemia and hospital fluid maintenance.",
      "usage_hi": "अस्पताल में कम शुगर और ऊर्जा की कमी में नसों के जरिए दिया जाने वाला फ्लूइड।",
      "caution_en": "For clinical intravenous administration only."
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
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 680,
      "reorder_level": 100,
      "trend_7d": [
        633,
        665,
        656,
        717,
        590,
        797,
        680
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 1025,
      "reorder_level": 150,
      "trend_7d": [
        1128,
        922,
        959,
        1115,
        1066,
        1128,
        1025
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 526,
      "reorder_level": 100,
      "trend_7d": [
        603,
        600,
        558,
        613,
        504,
        544,
        526
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 966,
      "reorder_level": 100,
      "trend_7d": [
        901,
        1073,
        876,
        908,
        895,
        1139,
        966
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 814,
      "reorder_level": 100,
      "trend_7d": [
        752,
        831,
        706,
        910,
        867,
        733,
        814
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 1166,
      "reorder_level": 100,
      "trend_7d": [
        1117,
        1186,
        1045,
        1374,
        1001,
        1268,
        1166
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 570,
      "reorder_level": 100,
      "trend_7d": [
        664,
        670,
        554,
        508,
        649,
        614,
        570
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 577,
      "reorder_level": 100,
      "trend_7d": [
        584,
        560,
        611,
        643,
        558,
        639,
        577
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 1002,
      "reorder_level": 100,
      "trend_7d": [
        937,
        1068,
        986,
        898,
        1152,
        1033,
        1002
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 754,
      "reorder_level": 100,
      "trend_7d": [
        795,
        647,
        884,
        667,
        807,
        730,
        754
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 806,
      "reorder_level": 100,
      "trend_7d": [
        884,
        849,
        691,
        903,
        909,
        771,
        806
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 730,
      "reorder_level": 100,
      "trend_7d": [
        629,
        701,
        804,
        813,
        675,
        726,
        730
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-043",
      "qty_packs": 539,
      "reorder_level": 100,
      "trend_7d": [
        510,
        537,
        483,
        567,
        616,
        607,
        539
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-044",
      "qty_packs": 906,
      "reorder_level": 100,
      "trend_7d": [
        903,
        1002,
        813,
        1056,
        812,
        1064,
        906
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 714,
      "reorder_level": 100,
      "trend_7d": [
        743,
        840,
        772,
        790,
        676,
        705,
        714
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 1161,
      "reorder_level": 100,
      "trend_7d": [
        1156,
        1059,
        1020,
        1220,
        1313,
        1146,
        1161
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 1520,
      "reorder_level": 150,
      "trend_7d": [
        1436,
        1648,
        1350,
        1755,
        1562,
        1466,
        1520
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 47,
      "reorder_level": 150,
      "trend_7d": [
        45,
        44,
        49,
        41,
        46,
        51,
        47
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 675,
      "reorder_level": 150,
      "trend_7d": [
        792,
        793,
        742,
        672,
        723,
        578,
        675
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 1028,
      "reorder_level": 150,
      "trend_7d": [
        1100,
        886,
        977,
        888,
        1095,
        928,
        1028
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
      "qty_packs": 32,
      "reorder_level": 80,
      "trend_7d": [
        33,
        35,
        31,
        33,
        30,
        32,
        32
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-003",
      "qty_packs": 0,
      "reorder_level": 60,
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
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-004",
      "qty_packs": 399,
      "reorder_level": 60,
      "trend_7d": [
        382,
        399,
        386,
        445,
        402,
        369,
        399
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
      "qty_packs": 418,
      "reorder_level": 80,
      "trend_7d": [
        419,
        383,
        429,
        451,
        474,
        381,
        418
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
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        5,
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
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-009",
      "qty_packs": 121,
      "reorder_level": 60,
      "trend_7d": [
        127,
        116,
        120,
        119,
        123,
        125,
        121
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-010",
      "qty_packs": 229,
      "reorder_level": 60,
      "trend_7d": [
        203,
        219,
        235,
        208,
        217,
        261,
        229
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-011",
      "qty_packs": 163,
      "reorder_level": 60,
      "trend_7d": [
        147,
        147,
        147,
        159,
        187,
        183,
        163
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-012",
      "qty_packs": 41,
      "reorder_level": 60,
      "trend_7d": [
        39,
        45,
        39,
        43,
        47,
        43,
        41
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-013",
      "qty_packs": 188,
      "reorder_level": 60,
      "trend_7d": [
        169,
        181,
        209,
        206,
        166,
        206,
        188
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-014",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        4,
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
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-015",
      "qty_packs": 452,
      "reorder_level": 60,
      "trend_7d": [
        466,
        422,
        519,
        521,
        445,
        479,
        452
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-016",
      "qty_packs": 555,
      "reorder_level": 80,
      "trend_7d": [
        543,
        549,
        605,
        619,
        647,
        582,
        555
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-017",
      "qty_packs": 264,
      "reorder_level": 60,
      "trend_7d": [
        302,
        263,
        225,
        258,
        268,
        307,
        264
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-018",
      "qty_packs": 213,
      "reorder_level": 60,
      "trend_7d": [
        226,
        201,
        200,
        229,
        214,
        209,
        213
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-019",
      "qty_packs": 472,
      "reorder_level": 60,
      "trend_7d": [
        518,
        416,
        458,
        466,
        496,
        492,
        472
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-020",
      "qty_packs": 161,
      "reorder_level": 60,
      "trend_7d": [
        138,
        168,
        139,
        138,
        183,
        160,
        161
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-021",
      "qty_packs": 200,
      "reorder_level": 60,
      "trend_7d": [
        218,
        214,
        214,
        216,
        210,
        171,
        200
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-022",
      "qty_packs": 232,
      "reorder_level": 60,
      "trend_7d": [
        204,
        244,
        238,
        225,
        212,
        251,
        232
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-023",
      "qty_packs": 162,
      "reorder_level": 60,
      "trend_7d": [
        157,
        159,
        165,
        160,
        154,
        187,
        162
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-024",
      "qty_packs": 351,
      "reorder_level": 60,
      "trend_7d": [
        395,
        351,
        339,
        306,
        311,
        316,
        351
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-025",
      "qty_packs": 442,
      "reorder_level": 80,
      "trend_7d": [
        486,
        453,
        501,
        474,
        406,
        492,
        442
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-026",
      "qty_packs": 416,
      "reorder_level": 60,
      "trend_7d": [
        446,
        388,
        467,
        404,
        382,
        442,
        416
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-027",
      "qty_packs": 192,
      "reorder_level": 60,
      "trend_7d": [
        176,
        221,
        212,
        200,
        215,
        211,
        192
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-028",
      "qty_packs": 473,
      "reorder_level": 80,
      "trend_7d": [
        420,
        479,
        527,
        535,
        531,
        492,
        473
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-029",
      "qty_packs": 266,
      "reorder_level": 80,
      "trend_7d": [
        250,
        230,
        227,
        311,
        251,
        239,
        266
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-030",
      "qty_packs": 586,
      "reorder_level": 80,
      "trend_7d": [
        549,
        600,
        578,
        511,
        629,
        629,
        586
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-031",
      "qty_packs": 540,
      "reorder_level": 80,
      "trend_7d": [
        500,
        510,
        520,
        525,
        530,
        535,
        540
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-032",
      "qty_packs": 13,
      "reorder_level": 80,
      "trend_7d": [
        13,
        11,
        13,
        11,
        13,
        12,
        13
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-033",
      "qty_packs": 49,
      "reorder_level": 60,
      "trend_7d": [
        46,
        56,
        50,
        49,
        55,
        46,
        49
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-034",
      "qty_packs": 216,
      "reorder_level": 60,
      "trend_7d": [
        254,
        250,
        243,
        224,
        229,
        245,
        216
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-035",
      "qty_packs": 270,
      "reorder_level": 60,
      "trend_7d": [
        273,
        255,
        313,
        258,
        247,
        230,
        270
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-036",
      "qty_packs": 423,
      "reorder_level": 60,
      "trend_7d": [
        458,
        442,
        408,
        461,
        461,
        365,
        423
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-037",
      "qty_packs": 384,
      "reorder_level": 60,
      "trend_7d": [
        366,
        343,
        408,
        401,
        364,
        399,
        384
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-038",
      "qty_packs": 43,
      "reorder_level": 60,
      "trend_7d": [
        46,
        39,
        45,
        40,
        39,
        41,
        43
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-039",
      "qty_packs": 456,
      "reorder_level": 60,
      "trend_7d": [
        436,
        476,
        483,
        466,
        496,
        512,
        456
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-040",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        4,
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
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-041",
      "qty_packs": 468,
      "reorder_level": 60,
      "trend_7d": [
        428,
        541,
        525,
        478,
        465,
        397,
        468
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-042",
      "qty_packs": 464,
      "reorder_level": 60,
      "trend_7d": [
        532,
        538,
        527,
        540,
        457,
        412,
        464
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-043",
      "qty_packs": 393,
      "reorder_level": 60,
      "trend_7d": [
        364,
        414,
        436,
        365,
        406,
        348,
        393
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-044",
      "qty_packs": 245,
      "reorder_level": 60,
      "trend_7d": [
        282,
        261,
        211,
        238,
        270,
        221,
        245
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-045",
      "qty_packs": 124,
      "reorder_level": 60,
      "trend_7d": [
        132,
        122,
        107,
        114,
        111,
        141,
        124
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-046",
      "qty_packs": 372,
      "reorder_level": 60,
      "trend_7d": [
        403,
        407,
        407,
        386,
        431,
        388,
        372
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-047",
      "qty_packs": 451,
      "reorder_level": 80,
      "trend_7d": [
        445,
        529,
        465,
        486,
        393,
        473,
        451
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-048",
      "qty_packs": 27,
      "reorder_level": 80,
      "trend_7d": [
        30,
        30,
        24,
        31,
        30,
        31,
        27
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-049",
      "qty_packs": 578,
      "reorder_level": 80,
      "trend_7d": [
        651,
        494,
        497,
        517,
        613,
        530,
        578
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DH-01",
      "edl_code": "EDL-050",
      "qty_packs": 404,
      "reorder_level": 80,
      "trend_7d": [
        364,
        409,
        472,
        425,
        374,
        375,
        404
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-001",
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
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 16,
      "reorder_level": 40,
      "trend_7d": [
        17,
        15,
        18,
        16,
        17,
        16,
        16
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 123,
      "reorder_level": 30,
      "trend_7d": [
        107,
        134,
        119,
        119,
        118,
        109,
        123
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-004",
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
      "qty_packs": 65,
      "reorder_level": 40,
      "trend_7d": [
        75,
        64,
        58,
        74,
        63,
        63,
        65
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 110,
      "reorder_level": 30,
      "trend_7d": [
        124,
        120,
        111,
        124,
        127,
        115,
        110
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 140,
      "reorder_level": 30,
      "trend_7d": [
        122,
        163,
        128,
        135,
        148,
        162,
        140
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 14,
      "reorder_level": 30,
      "trend_7d": [
        11,
        15,
        16,
        14,
        14,
        12,
        14
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 122,
      "reorder_level": 30,
      "trend_7d": [
        140,
        126,
        136,
        124,
        118,
        115,
        122
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 11,
      "reorder_level": 30,
      "trend_7d": [
        9,
        12,
        12,
        9,
        11,
        11,
        11
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 8,
      "reorder_level": 30,
      "trend_7d": [
        7,
        7,
        7,
        7,
        7,
        7,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 90,
      "reorder_level": 30,
      "trend_7d": [
        95,
        87,
        82,
        92,
        80,
        92,
        90
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 144,
      "reorder_level": 30,
      "trend_7d": [
        165,
        128,
        157,
        126,
        138,
        124,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 86,
      "reorder_level": 40,
      "trend_7d": [
        93,
        89,
        90,
        86,
        78,
        75,
        86
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        4,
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
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 49,
      "reorder_level": 30,
      "trend_7d": [
        56,
        54,
        48,
        50,
        44,
        51,
        49
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 131,
      "reorder_level": 30,
      "trend_7d": [
        144,
        147,
        120,
        111,
        139,
        131,
        131
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 27,
      "reorder_level": 30,
      "trend_7d": [
        28,
        25,
        26,
        25,
        29,
        25,
        27
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 11,
      "reorder_level": 30,
      "trend_7d": [
        9,
        11,
        9,
        11,
        11,
        12,
        11
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 91,
      "reorder_level": 30,
      "trend_7d": [
        100,
        98,
        101,
        105,
        89,
        93,
        91
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 114,
      "reorder_level": 30,
      "trend_7d": [
        118,
        124,
        107,
        121,
        116,
        98,
        114
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 56,
      "reorder_level": 30,
      "trend_7d": [
        48,
        65,
        64,
        64,
        55,
        58,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 187,
      "reorder_level": 40,
      "trend_7d": [
        179,
        170,
        168,
        161,
        210,
        203,
        187
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 47,
      "reorder_level": 30,
      "trend_7d": [
        42,
        53,
        44,
        51,
        51,
        45,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 146,
      "reorder_level": 30,
      "trend_7d": [
        150,
        158,
        167,
        168,
        171,
        148,
        146
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 104,
      "reorder_level": 40,
      "trend_7d": [
        111,
        110,
        102,
        120,
        111,
        118,
        104
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 51,
      "reorder_level": 40,
      "trend_7d": [
        50,
        56,
        58,
        47,
        44,
        50,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 172,
      "reorder_level": 40,
      "trend_7d": [
        185,
        195,
        200,
        193,
        160,
        165,
        172
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 63,
      "reorder_level": 30,
      "trend_7d": [
        65,
        73,
        71,
        59,
        72,
        63,
        63
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 91,
      "reorder_level": 40,
      "trend_7d": [
        81,
        77,
        88,
        90,
        105,
        81,
        91
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 88,
      "reorder_level": 30,
      "trend_7d": [
        76,
        94,
        100,
        90,
        102,
        81,
        88
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 42,
      "reorder_level": 30,
      "trend_7d": [
        48,
        47,
        46,
        40,
        39,
        40,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-035",
      "qty_packs": 149,
      "reorder_level": 30,
      "trend_7d": [
        128,
        136,
        165,
        136,
        130,
        163,
        149
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 120,
      "reorder_level": 30,
      "trend_7d": [
        120,
        111,
        124,
        124,
        106,
        136,
        120
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 9,
      "reorder_level": 30,
      "trend_7d": [
        8,
        7,
        10,
        8,
        9,
        9,
        9
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 117,
      "reorder_level": 30,
      "trend_7d": [
        130,
        120,
        107,
        111,
        105,
        124,
        117
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 89,
      "reorder_level": 30,
      "trend_7d": [
        94,
        79,
        79,
        93,
        102,
        81,
        89
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-040",
      "qty_packs": 19,
      "reorder_level": 30,
      "trend_7d": [
        20,
        19,
        18,
        20,
        19,
        17,
        19
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 40,
      "reorder_level": 30,
      "trend_7d": [
        35,
        44,
        46,
        43,
        44,
        39,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 9,
      "reorder_level": 30,
      "trend_7d": [
        8,
        9,
        8,
        9,
        9,
        9,
        9
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 50,
      "reorder_level": 30,
      "trend_7d": [
        45,
        56,
        45,
        46,
        50,
        48,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 54,
      "reorder_level": 30,
      "trend_7d": [
        54,
        57,
        55,
        46,
        60,
        58,
        54
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-045",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        4,
        4,
        4,
        5,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 48,
      "reorder_level": 30,
      "trend_7d": [
        52,
        48,
        51,
        51,
        53,
        50,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 173,
      "reorder_level": 40,
      "trend_7d": [
        177,
        173,
        176,
        168,
        190,
        170,
        173
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 102,
      "reorder_level": 40,
      "trend_7d": [
        106,
        112,
        117,
        103,
        100,
        112,
        102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-01",
      "edl_code": "EDL-050",
      "qty_packs": 11,
      "reorder_level": 40,
      "trend_7d": [
        10,
        12,
        9,
        12,
        10,
        10,
        11
      ],
      "status": "LOW_STOCK"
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
      "qty_packs": 83,
      "reorder_level": 30,
      "trend_7d": [
        77,
        72,
        84,
        89,
        71,
        97,
        83
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-004",
      "qty_packs": 98,
      "reorder_level": 30,
      "trend_7d": [
        85,
        101,
        90,
        105,
        107,
        95,
        98
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-005",
      "qty_packs": 144,
      "reorder_level": 30,
      "trend_7d": [
        141,
        155,
        166,
        143,
        126,
        126,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-006",
      "qty_packs": 142,
      "reorder_level": 40,
      "trend_7d": [
        123,
        166,
        137,
        152,
        128,
        135,
        142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-007",
      "qty_packs": 87,
      "reorder_level": 30,
      "trend_7d": [
        75,
        96,
        86,
        88,
        101,
        74,
        87
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-008",
      "qty_packs": 138,
      "reorder_level": 30,
      "trend_7d": [
        128,
        141,
        142,
        145,
        155,
        153,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-009",
      "qty_packs": 142,
      "reorder_level": 30,
      "trend_7d": [
        132,
        133,
        124,
        151,
        166,
        124,
        142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-010",
      "qty_packs": 88,
      "reorder_level": 30,
      "trend_7d": [
        93,
        96,
        99,
        91,
        96,
        81,
        88
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-011",
      "qty_packs": 126,
      "reorder_level": 30,
      "trend_7d": [
        119,
        138,
        141,
        109,
        145,
        118,
        126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-012",
      "qty_packs": 132,
      "reorder_level": 30,
      "trend_7d": [
        136,
        153,
        150,
        152,
        154,
        121,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-013",
      "qty_packs": 66,
      "reorder_level": 30,
      "trend_7d": [
        58,
        58,
        68,
        58,
        67,
        56,
        66
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-014",
      "qty_packs": 140,
      "reorder_level": 30,
      "trend_7d": [
        130,
        138,
        135,
        155,
        126,
        125,
        140
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-015",
      "qty_packs": 86,
      "reorder_level": 30,
      "trend_7d": [
        97,
        85,
        98,
        98,
        91,
        75,
        86
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-016",
      "qty_packs": 7,
      "reorder_level": 40,
      "trend_7d": [
        7,
        6,
        7,
        7,
        6,
        7,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-017",
      "qty_packs": 125,
      "reorder_level": 30,
      "trend_7d": [
        129,
        145,
        145,
        143,
        118,
        147,
        125
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-018",
      "qty_packs": 49,
      "reorder_level": 30,
      "trend_7d": [
        51,
        56,
        52,
        50,
        51,
        52,
        49
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-019",
      "qty_packs": 98,
      "reorder_level": 30,
      "trend_7d": [
        94,
        115,
        105,
        103,
        95,
        109,
        98
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-020",
      "qty_packs": 40,
      "reorder_level": 30,
      "trend_7d": [
        46,
        37,
        40,
        34,
        34,
        38,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-021",
      "qty_packs": 48,
      "reorder_level": 30,
      "trend_7d": [
        50,
        48,
        54,
        41,
        49,
        42,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-022",
      "qty_packs": 5,
      "reorder_level": 30,
      "trend_7d": [
        5,
        5,
        4,
        4,
        5,
        4,
        5
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-023",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-024",
      "qty_packs": 55,
      "reorder_level": 30,
      "trend_7d": [
        56,
        47,
        49,
        53,
        49,
        63,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-025",
      "qty_packs": 65,
      "reorder_level": 40,
      "trend_7d": [
        55,
        58,
        66,
        61,
        56,
        75,
        65
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-026",
      "qty_packs": 138,
      "reorder_level": 30,
      "trend_7d": [
        134,
        119,
        151,
        127,
        144,
        155,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-027",
      "qty_packs": 25,
      "reorder_level": 30,
      "trend_7d": [
        26,
        26,
        23,
        24,
        25,
        27,
        25
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-028",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-029",
      "qty_packs": 198,
      "reorder_level": 40,
      "trend_7d": [
        229,
        201,
        186,
        222,
        173,
        170,
        198
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-030",
      "qty_packs": 0,
      "reorder_level": 40,
      "trend_7d": [
        4,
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
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-031",
      "qty_packs": 142,
      "reorder_level": 30,
      "trend_7d": [
        142,
        130,
        162,
        138,
        146,
        134,
        142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-032",
      "qty_packs": 80,
      "reorder_level": 40,
      "trend_7d": [
        69,
        85,
        69,
        68,
        91,
        76,
        80
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-033",
      "qty_packs": 68,
      "reorder_level": 30,
      "trend_7d": [
        69,
        75,
        65,
        69,
        67,
        70,
        68
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-034",
      "qty_packs": 65,
      "reorder_level": 30,
      "trend_7d": [
        60,
        73,
        66,
        66,
        67,
        58,
        65
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-035",
      "qty_packs": 57,
      "reorder_level": 30,
      "trend_7d": [
        61,
        62,
        53,
        64,
        57,
        54,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-036",
      "qty_packs": 144,
      "reorder_level": 30,
      "trend_7d": [
        166,
        131,
        128,
        156,
        129,
        148,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-037",
      "qty_packs": 108,
      "reorder_level": 30,
      "trend_7d": [
        125,
        97,
        93,
        116,
        98,
        92,
        108
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-038",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
        5,
        5,
        4,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-039",
      "qty_packs": 121,
      "reorder_level": 30,
      "trend_7d": [
        117,
        136,
        137,
        134,
        127,
        114,
        121
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-040",
      "qty_packs": 81,
      "reorder_level": 30,
      "trend_7d": [
        75,
        80,
        82,
        69,
        88,
        80,
        81
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-041",
      "qty_packs": 103,
      "reorder_level": 30,
      "trend_7d": [
        92,
        104,
        94,
        98,
        102,
        107,
        103
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-042",
      "qty_packs": 126,
      "reorder_level": 30,
      "trend_7d": [
        129,
        110,
        124,
        121,
        141,
        140,
        126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-043",
      "qty_packs": 137,
      "reorder_level": 30,
      "trend_7d": [
        139,
        135,
        121,
        138,
        151,
        132,
        137
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-044",
      "qty_packs": 127,
      "reorder_level": 30,
      "trend_7d": [
        129,
        115,
        132,
        130,
        132,
        145,
        127
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-045",
      "qty_packs": 13,
      "reorder_level": 30,
      "trend_7d": [
        14,
        13,
        14,
        14,
        14,
        11,
        13
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-046",
      "qty_packs": 72,
      "reorder_level": 30,
      "trend_7d": [
        83,
        77,
        76,
        74,
        71,
        77,
        72
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-047",
      "qty_packs": 88,
      "reorder_level": 40,
      "trend_7d": [
        90,
        87,
        98,
        83,
        88,
        79,
        88
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-048",
      "qty_packs": 61,
      "reorder_level": 40,
      "trend_7d": [
        55,
        70,
        61,
        64,
        53,
        51,
        61
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-049",
      "qty_packs": 30,
      "reorder_level": 40,
      "trend_7d": [
        31,
        33,
        25,
        31,
        28,
        32,
        30
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-02",
      "edl_code": "EDL-050",
      "qty_packs": 134,
      "reorder_level": 40,
      "trend_7d": [
        121,
        148,
        145,
        140,
        115,
        144,
        134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        5,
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
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 36,
      "reorder_level": 20,
      "trend_7d": [
        38,
        37,
        31,
        31,
        32,
        35,
        36
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 45,
      "reorder_level": 15,
      "trend_7d": [
        50,
        51,
        50,
        47,
        48,
        49,
        45
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 4,
      "reorder_level": 15,
      "trend_7d": [
        4,
        5,
        4,
        5,
        5,
        5,
        4
      ],
      "status": "LOW_STOCK"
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
      "qty_packs": 43,
      "reorder_level": 15,
      "trend_7d": [
        49,
        43,
        44,
        41,
        45,
        45,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 29,
      "reorder_level": 15,
      "trend_7d": [
        32,
        32,
        30,
        24,
        25,
        30,
        29
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 41,
      "reorder_level": 15,
      "trend_7d": [
        41,
        45,
        43,
        39,
        45,
        35,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 46,
      "reorder_level": 15,
      "trend_7d": [
        45,
        41,
        46,
        52,
        50,
        47,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        4,
        4,
        4,
        5,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 22,
      "reorder_level": 15,
      "trend_7d": [
        21,
        21,
        20,
        19,
        24,
        25,
        22
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 41,
      "reorder_level": 20,
      "trend_7d": [
        39,
        46,
        45,
        44,
        36,
        47,
        41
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
      "qty_packs": 52,
      "reorder_level": 15,
      "trend_7d": [
        49,
        49,
        46,
        57,
        44,
        54,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 57,
      "reorder_level": 15,
      "trend_7d": [
        63,
        55,
        50,
        50,
        49,
        51,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        4,
        5,
        4,
        5,
        5,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 49,
      "reorder_level": 15,
      "trend_7d": [
        44,
        49,
        45,
        56,
        54,
        50,
        49
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 60,
      "reorder_level": 15,
      "trend_7d": [
        69,
        54,
        56,
        57,
        58,
        58,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 55,
      "reorder_level": 15,
      "trend_7d": [
        47,
        61,
        58,
        55,
        50,
        60,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 51,
      "reorder_level": 15,
      "trend_7d": [
        52,
        59,
        47,
        55,
        48,
        59,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 51,
      "reorder_level": 20,
      "trend_7d": [
        55,
        57,
        46,
        52,
        58,
        55,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 68,
      "reorder_level": 20,
      "trend_7d": [
        60,
        59,
        61,
        62,
        70,
        67,
        68
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 95,
      "reorder_level": 20,
      "trend_7d": [
        80,
        84,
        88,
        90,
        92,
        94,
        95
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 69,
      "reorder_level": 20,
      "trend_7d": [
        78,
        69,
        61,
        77,
        58,
        69,
        69
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 25,
      "reorder_level": 15,
      "trend_7d": [
        22,
        23,
        28,
        28,
        22,
        27,
        25
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 55,
      "reorder_level": 15,
      "trend_7d": [
        46,
        57,
        49,
        47,
        63,
        59,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 49,
      "reorder_level": 15,
      "trend_7d": [
        55,
        45,
        57,
        57,
        43,
        56,
        49
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 25,
      "reorder_level": 15,
      "trend_7d": [
        26,
        29,
        24,
        21,
        27,
        26,
        25
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 60,
      "reorder_level": 15,
      "trend_7d": [
        65,
        67,
        58,
        70,
        63,
        58,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 39,
      "reorder_level": 15,
      "trend_7d": [
        35,
        38,
        40,
        38,
        38,
        35,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 47,
      "reorder_level": 15,
      "trend_7d": [
        47,
        54,
        43,
        48,
        50,
        51,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-042",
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
      "edl_code": "EDL-043",
      "qty_packs": 51,
      "reorder_level": 15,
      "trend_7d": [
        45,
        46,
        58,
        47,
        59,
        50,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 47,
      "reorder_level": 15,
      "trend_7d": [
        50,
        41,
        41,
        40,
        47,
        43,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 47,
      "reorder_level": 15,
      "trend_7d": [
        40,
        53,
        49,
        43,
        47,
        50,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 0,
      "reorder_level": 20,
      "trend_7d": [
        4,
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
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 7,
      "reorder_level": 20,
      "trend_7d": [
        7,
        6,
        6,
        8,
        7,
        7,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 32,
      "reorder_level": 20,
      "trend_7d": [
        34,
        29,
        33,
        29,
        32,
        36,
        32
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-001",
      "qty_packs": 35,
      "reorder_level": 15,
      "trend_7d": [
        31,
        33,
        35,
        35,
        40,
        30,
        35
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-002",
      "qty_packs": 39,
      "reorder_level": 20,
      "trend_7d": [
        39,
        36,
        33,
        37,
        34,
        35,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-003",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        39,
        38,
        40,
        41,
        32,
        43,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-004",
      "qty_packs": 53,
      "reorder_level": 15,
      "trend_7d": [
        49,
        59,
        55,
        45,
        47,
        48,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-006",
      "qty_packs": 67,
      "reorder_level": 20,
      "trend_7d": [
        63,
        71,
        59,
        62,
        59,
        57,
        67
      ],
      "status": "IN_STOCK"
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
      "qty_packs": 55,
      "reorder_level": 15,
      "trend_7d": [
        60,
        51,
        62,
        47,
        58,
        58,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-011",
      "qty_packs": 25,
      "reorder_level": 15,
      "trend_7d": [
        26,
        25,
        25,
        22,
        27,
        27,
        25
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-012",
      "qty_packs": 55,
      "reorder_level": 15,
      "trend_7d": [
        48,
        56,
        47,
        51,
        58,
        63,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-013",
      "qty_packs": 8,
      "reorder_level": 15,
      "trend_7d": [
        8,
        7,
        8,
        8,
        7,
        7,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-014",
      "qty_packs": 27,
      "reorder_level": 15,
      "trend_7d": [
        25,
        23,
        31,
        28,
        27,
        25,
        27
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-016",
      "qty_packs": 48,
      "reorder_level": 20,
      "trend_7d": [
        49,
        43,
        43,
        47,
        47,
        46,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-017",
      "qty_packs": 55,
      "reorder_level": 15,
      "trend_7d": [
        58,
        51,
        58,
        49,
        49,
        50,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-018",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-019",
      "qty_packs": 9,
      "reorder_level": 15,
      "trend_7d": [
        8,
        7,
        8,
        9,
        8,
        8,
        9
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-021",
      "qty_packs": 57,
      "reorder_level": 15,
      "trend_7d": [
        53,
        63,
        57,
        57,
        62,
        51,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-022",
      "qty_packs": 13,
      "reorder_level": 15,
      "trend_7d": [
        11,
        14,
        13,
        11,
        13,
        13,
        13
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-023",
      "qty_packs": 60,
      "reorder_level": 15,
      "trend_7d": [
        52,
        53,
        58,
        65,
        54,
        54,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-024",
      "qty_packs": 48,
      "reorder_level": 15,
      "trend_7d": [
        50,
        50,
        52,
        48,
        43,
        55,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-026",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-027",
      "qty_packs": 8,
      "reorder_level": 15,
      "trend_7d": [
        7,
        8,
        8,
        9,
        6,
        7,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-028",
      "qty_packs": 45,
      "reorder_level": 20,
      "trend_7d": [
        38,
        49,
        49,
        44,
        38,
        38,
        45
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-029",
      "qty_packs": 0,
      "reorder_level": 20,
      "trend_7d": [
        4,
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
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-031",
      "qty_packs": 47,
      "reorder_level": 15,
      "trend_7d": [
        50,
        44,
        42,
        53,
        43,
        47,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-032",
      "qty_packs": 38,
      "reorder_level": 20,
      "trend_7d": [
        39,
        35,
        40,
        37,
        37,
        40,
        38
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-033",
      "qty_packs": 25,
      "reorder_level": 15,
      "trend_7d": [
        23,
        23,
        24,
        23,
        26,
        29,
        25
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-034",
      "qty_packs": 48,
      "reorder_level": 15,
      "trend_7d": [
        46,
        50,
        54,
        48,
        46,
        52,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-036",
      "qty_packs": 4,
      "reorder_level": 15,
      "trend_7d": [
        5,
        5,
        5,
        5,
        4,
        4,
        4
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-037",
      "qty_packs": 45,
      "reorder_level": 15,
      "trend_7d": [
        38,
        47,
        38,
        40,
        43,
        42,
        45
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-038",
      "qty_packs": 55,
      "reorder_level": 15,
      "trend_7d": [
        57,
        52,
        53,
        53,
        49,
        63,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-039",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        35,
        39,
        41,
        36,
        36,
        36,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-041",
      "qty_packs": 7,
      "reorder_level": 15,
      "trend_7d": [
        7,
        8,
        6,
        8,
        8,
        7,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-042",
      "qty_packs": 5,
      "reorder_level": 15,
      "trend_7d": [
        4,
        5,
        4,
        5,
        5,
        4,
        5
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-043",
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
      "edl_code": "EDL-044",
      "qty_packs": 29,
      "reorder_level": 15,
      "trend_7d": [
        31,
        32,
        24,
        25,
        32,
        28,
        29
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-046",
      "qty_packs": 58,
      "reorder_level": 15,
      "trend_7d": [
        60,
        62,
        59,
        67,
        63,
        52,
        58
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-047",
      "qty_packs": 73,
      "reorder_level": 20,
      "trend_7d": [
        67,
        79,
        66,
        70,
        77,
        84,
        73
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-048",
      "qty_packs": 56,
      "reorder_level": 20,
      "trend_7d": [
        57,
        52,
        64,
        53,
        49,
        53,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-049",
      "qty_packs": 57,
      "reorder_level": 20,
      "trend_7d": [
        58,
        53,
        62,
        66,
        63,
        51,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 569,
      "reorder_level": 100,
      "trend_7d": [
        500,
        530,
        657,
        661,
        607,
        594,
        569
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 696,
      "reorder_level": 150,
      "trend_7d": [
        691,
        767,
        746,
        677,
        592,
        820,
        696
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 715,
      "reorder_level": 100,
      "trend_7d": [
        676,
        650,
        700,
        621,
        608,
        680,
        715
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 701,
      "reorder_level": 100,
      "trend_7d": [
        721,
        734,
        823,
        747,
        716,
        651,
        701
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 771,
      "reorder_level": 100,
      "trend_7d": [
        735,
        811,
        810,
        720,
        748,
        819,
        771
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 685,
      "reorder_level": 150,
      "trend_7d": [
        599,
        708,
        611,
        776,
        761,
        805,
        685
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 436,
      "reorder_level": 100,
      "trend_7d": [
        484,
        505,
        478,
        408,
        510,
        413,
        436
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 86,
      "reorder_level": 100,
      "trend_7d": [
        97,
        83,
        79,
        101,
        82,
        74,
        86
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 332,
      "reorder_level": 100,
      "trend_7d": [
        313,
        307,
        284,
        331,
        342,
        338,
        332
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 972,
      "reorder_level": 100,
      "trend_7d": [
        925,
        1043,
        846,
        1027,
        1066,
        960,
        972
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 615,
      "reorder_level": 100,
      "trend_7d": [
        684,
        577,
        552,
        589,
        540,
        580,
        615
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 534,
      "reorder_level": 100,
      "trend_7d": [
        496,
        489,
        518,
        522,
        489,
        467,
        534
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 746,
      "reorder_level": 100,
      "trend_7d": [
        828,
        867,
        866,
        745,
        760,
        641,
        746
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 929,
      "reorder_level": 100,
      "trend_7d": [
        877,
        840,
        847,
        1072,
        886,
        846,
        929
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 600,
      "reorder_level": 100,
      "trend_7d": [
        636,
        678,
        662,
        603,
        630,
        549,
        600
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 1796,
      "reorder_level": 150,
      "trend_7d": [
        1629,
        2038,
        1936,
        1841,
        1874,
        1618,
        1796
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 816,
      "reorder_level": 100,
      "trend_7d": [
        853,
        731,
        915,
        746,
        745,
        789,
        816
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 447,
      "reorder_level": 100,
      "trend_7d": [
        516,
        381,
        520,
        396,
        460,
        509,
        447
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 753,
      "reorder_level": 100,
      "trend_7d": [
        825,
        640,
        662,
        676,
        640,
        824,
        753
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 356,
      "reorder_level": 100,
      "trend_7d": [
        335,
        390,
        412,
        371,
        373,
        319,
        356
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 656,
      "reorder_level": 100,
      "trend_7d": [
        769,
        657,
        690,
        602,
        561,
        731,
        656
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 1051,
      "reorder_level": 100,
      "trend_7d": [
        1225,
        1052,
        953,
        1057,
        1158,
        1017,
        1051
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 706,
      "reorder_level": 100,
      "trend_7d": [
        760,
        663,
        604,
        716,
        751,
        705,
        706
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        5,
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
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 458,
      "reorder_level": 150,
      "trend_7d": [
        539,
        465,
        468,
        408,
        526,
        392,
        458
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 993,
      "reorder_level": 100,
      "trend_7d": [
        1110,
        858,
        958,
        1115,
        1064,
        1158,
        993
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 1177,
      "reorder_level": 100,
      "trend_7d": [
        1046,
        1001,
        1103,
        1110,
        1162,
        1363,
        1177
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 623,
      "reorder_level": 150,
      "trend_7d": [
        680,
        589,
        707,
        733,
        624,
        587,
        623
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 1023,
      "reorder_level": 150,
      "trend_7d": [
        935,
        881,
        907,
        1162,
        1164,
        876,
        1023
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 109,
      "reorder_level": 150,
      "trend_7d": [
        104,
        112,
        114,
        125,
        113,
        112,
        109
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 1006,
      "reorder_level": 100,
      "trend_7d": [
        1038,
        1014,
        1067,
        975,
        958,
        1137,
        1006
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 899,
      "reorder_level": 150,
      "trend_7d": [
        877,
        951,
        767,
        979,
        797,
        981,
        899
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 505,
      "reorder_level": 100,
      "trend_7d": [
        498,
        499,
        504,
        444,
        575,
        509,
        505
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 868,
      "reorder_level": 100,
      "trend_7d": [
        905,
        777,
        820,
        1015,
        1012,
        943,
        868
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 28,
      "reorder_level": 100,
      "trend_7d": [
        31,
        25,
        27,
        27,
        32,
        24,
        28
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 894,
      "reorder_level": 100,
      "trend_7d": [
        806,
        840,
        981,
        953,
        801,
        910,
        894
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 756,
      "reorder_level": 100,
      "trend_7d": [
        781,
        658,
        697,
        881,
        799,
        843,
        756
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 409,
      "reorder_level": 100,
      "trend_7d": [
        456,
        350,
        378,
        472,
        418,
        365,
        409
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 1102,
      "reorder_level": 100,
      "trend_7d": [
        1114,
        967,
        1011,
        1033,
        1029,
        1123,
        1102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 798,
      "reorder_level": 100,
      "trend_7d": [
        918,
        775,
        857,
        922,
        822,
        750,
        798
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 1174,
      "reorder_level": 100,
      "trend_7d": [
        1044,
        1040,
        1356,
        1353,
        1143,
        1292,
        1174
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 601,
      "reorder_level": 100,
      "trend_7d": [
        529,
        709,
        583,
        676,
        694,
        542,
        601
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-043",
      "qty_packs": 823,
      "reorder_level": 100,
      "trend_7d": [
        859,
        883,
        876,
        929,
        867,
        784,
        823
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-044",
      "qty_packs": 60,
      "reorder_level": 100,
      "trend_7d": [
        52,
        63,
        51,
        53,
        56,
        65,
        60
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 1164,
      "reorder_level": 100,
      "trend_7d": [
        1212,
        1203,
        1026,
        1034,
        1170,
        1147,
        1164
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 762,
      "reorder_level": 100,
      "trend_7d": [
        836,
        857,
        860,
        857,
        871,
        832,
        762
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 934,
      "reorder_level": 150,
      "trend_7d": [
        1097,
        931,
        917,
        908,
        926,
        981,
        934
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 1213,
      "reorder_level": 150,
      "trend_7d": [
        1122,
        1334,
        1173,
        1425,
        1281,
        1064,
        1213
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 1031,
      "reorder_level": 150,
      "trend_7d": [
        969,
        1107,
        1021,
        966,
        1199,
        944,
        1031
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 1009,
      "reorder_level": 150,
      "trend_7d": [
        1098,
        1140,
        973,
        885,
        1150,
        1170,
        1009
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 216,
      "reorder_level": 60,
      "trend_7d": [
        222,
        194,
        216,
        253,
        186,
        225,
        216
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 345,
      "reorder_level": 80,
      "trend_7d": [
        373,
        310,
        351,
        301,
        342,
        337,
        345
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 337,
      "reorder_level": 60,
      "trend_7d": [
        390,
        365,
        318,
        337,
        335,
        334,
        337
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 425,
      "reorder_level": 60,
      "trend_7d": [
        492,
        486,
        386,
        365,
        377,
        392,
        425
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 53,
      "reorder_level": 60,
      "trend_7d": [
        47,
        58,
        50,
        45,
        53,
        60,
        53
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 473,
      "reorder_level": 80,
      "trend_7d": [
        548,
        402,
        509,
        474,
        454,
        404,
        473
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 352,
      "reorder_level": 60,
      "trend_7d": [
        341,
        350,
        380,
        398,
        411,
        335,
        352
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 359,
      "reorder_level": 60,
      "trend_7d": [
        355,
        382,
        331,
        347,
        420,
        367,
        359
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 42,
      "reorder_level": 60,
      "trend_7d": [
        42,
        44,
        38,
        39,
        43,
        35,
        42
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 265,
      "reorder_level": 60,
      "trend_7d": [
        227,
        258,
        301,
        238,
        228,
        277,
        265
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 294,
      "reorder_level": 60,
      "trend_7d": [
        278,
        329,
        311,
        343,
        294,
        288,
        294
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 200,
      "reorder_level": 60,
      "trend_7d": [
        234,
        211,
        182,
        231,
        203,
        196,
        200
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 352,
      "reorder_level": 60,
      "trend_7d": [
        346,
        319,
        361,
        304,
        310,
        407,
        352
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 138,
      "reorder_level": 60,
      "trend_7d": [
        156,
        136,
        141,
        148,
        144,
        123,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 46,
      "reorder_level": 60,
      "trend_7d": [
        49,
        49,
        51,
        46,
        46,
        50,
        46
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 163,
      "reorder_level": 80,
      "trend_7d": [
        165,
        160,
        188,
        175,
        154,
        173,
        163
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 469,
      "reorder_level": 60,
      "trend_7d": [
        510,
        447,
        514,
        402,
        420,
        450,
        469
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 404,
      "reorder_level": 60,
      "trend_7d": [
        424,
        464,
        464,
        428,
        426,
        375,
        404
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 23,
      "reorder_level": 60,
      "trend_7d": [
        23,
        21,
        21,
        24,
        24,
        22,
        23
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 176,
      "reorder_level": 60,
      "trend_7d": [
        165,
        153,
        151,
        174,
        155,
        186,
        176
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 412,
      "reorder_level": 60,
      "trend_7d": [
        463,
        391,
        402,
        393,
        381,
        428,
        412
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 46,
      "reorder_level": 60,
      "trend_7d": [
        46,
        49,
        49,
        46,
        48,
        54,
        46
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 250,
      "reorder_level": 60,
      "trend_7d": [
        272,
        275,
        291,
        252,
        280,
        271,
        250
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 0,
      "reorder_level": 60,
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
      "edl_code": "EDL-025",
      "qty_packs": 71,
      "reorder_level": 80,
      "trend_7d": [
        81,
        63,
        71,
        64,
        75,
        82,
        71
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 123,
      "reorder_level": 60,
      "trend_7d": [
        126,
        110,
        136,
        134,
        139,
        144,
        123
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 316,
      "reorder_level": 60,
      "trend_7d": [
        336,
        276,
        304,
        332,
        297,
        347,
        316
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 345,
      "reorder_level": 80,
      "trend_7d": [
        388,
        312,
        298,
        379,
        298,
        344,
        345
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 43,
      "reorder_level": 80,
      "trend_7d": [
        46,
        46,
        38,
        47,
        44,
        45,
        43
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 332,
      "reorder_level": 80,
      "trend_7d": [
        353,
        370,
        363,
        385,
        388,
        314,
        332
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-031",
      "qty_packs": 0,
      "reorder_level": 60,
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-032",
      "qty_packs": 550,
      "reorder_level": 80,
      "trend_7d": [
        557,
        556,
        538,
        639,
        538,
        615,
        550
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-033",
      "qty_packs": 295,
      "reorder_level": 60,
      "trend_7d": [
        323,
        277,
        251,
        314,
        340,
        281,
        295
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-034",
      "qty_packs": 469,
      "reorder_level": 60,
      "trend_7d": [
        442,
        412,
        423,
        489,
        434,
        550,
        469
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-035",
      "qty_packs": 229,
      "reorder_level": 60,
      "trend_7d": [
        199,
        229,
        232,
        212,
        250,
        211,
        229
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-036",
      "qty_packs": 214,
      "reorder_level": 60,
      "trend_7d": [
        219,
        248,
        206,
        232,
        229,
        214,
        214
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-037",
      "qty_packs": 19,
      "reorder_level": 60,
      "trend_7d": [
        20,
        18,
        17,
        21,
        16,
        21,
        19
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-038",
      "qty_packs": 352,
      "reorder_level": 60,
      "trend_7d": [
        343,
        328,
        401,
        374,
        389,
        404,
        352
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-039",
      "qty_packs": 338,
      "reorder_level": 60,
      "trend_7d": [
        344,
        297,
        396,
        319,
        298,
        334,
        338
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-040",
      "qty_packs": 309,
      "reorder_level": 60,
      "trend_7d": [
        333,
        268,
        326,
        351,
        309,
        314,
        309
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-041",
      "qty_packs": 176,
      "reorder_level": 60,
      "trend_7d": [
        159,
        176,
        201,
        205,
        206,
        163,
        176
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-042",
      "qty_packs": 457,
      "reorder_level": 60,
      "trend_7d": [
        429,
        419,
        499,
        434,
        487,
        420,
        457
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-043",
      "qty_packs": 29,
      "reorder_level": 60,
      "trend_7d": [
        32,
        29,
        32,
        24,
        31,
        32,
        29
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-044",
      "qty_packs": 364,
      "reorder_level": 60,
      "trend_7d": [
        394,
        386,
        325,
        310,
        392,
        365,
        364
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-045",
      "qty_packs": 242,
      "reorder_level": 60,
      "trend_7d": [
        268,
        207,
        262,
        220,
        236,
        267,
        242
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-046",
      "qty_packs": 219,
      "reorder_level": 60,
      "trend_7d": [
        207,
        258,
        189,
        238,
        256,
        189,
        219
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-047",
      "qty_packs": 509,
      "reorder_level": 80,
      "trend_7d": [
        475,
        477,
        555,
        478,
        503,
        481,
        509
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-048",
      "qty_packs": 320,
      "reorder_level": 80,
      "trend_7d": [
        300,
        293,
        316,
        365,
        279,
        272,
        320
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-049",
      "qty_packs": 16,
      "reorder_level": 80,
      "trend_7d": [
        13,
        17,
        17,
        16,
        15,
        18,
        16
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-050",
      "qty_packs": 26,
      "reorder_level": 80,
      "trend_7d": [
        23,
        23,
        30,
        28,
        25,
        29,
        26
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 94,
      "reorder_level": 30,
      "trend_7d": [
        100,
        99,
        80,
        100,
        94,
        107,
        94
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 8,
      "reorder_level": 40,
      "trend_7d": [
        7,
        7,
        8,
        8,
        8,
        7,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 109,
      "reorder_level": 30,
      "trend_7d": [
        119,
        128,
        103,
        118,
        113,
        109,
        109
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 82,
      "reorder_level": 30,
      "trend_7d": [
        81,
        75,
        72,
        70,
        92,
        76,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 51,
      "reorder_level": 30,
      "trend_7d": [
        59,
        58,
        43,
        59,
        43,
        59,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 67,
      "reorder_level": 40,
      "trend_7d": [
        58,
        64,
        71,
        77,
        76,
        61,
        67
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 7,
      "reorder_level": 30,
      "trend_7d": [
        7,
        6,
        8,
        6,
        7,
        8,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 103,
      "reorder_level": 30,
      "trend_7d": [
        110,
        114,
        110,
        90,
        115,
        101,
        103
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 135,
      "reorder_level": 30,
      "trend_7d": [
        120,
        125,
        155,
        145,
        135,
        123,
        135
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 97,
      "reorder_level": 30,
      "trend_7d": [
        114,
        93,
        96,
        86,
        104,
        95,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 117,
      "reorder_level": 30,
      "trend_7d": [
        126,
        112,
        121,
        104,
        135,
        116,
        117
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 74,
      "reorder_level": 30,
      "trend_7d": [
        85,
        84,
        73,
        70,
        69,
        83,
        74
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 121,
      "reorder_level": 30,
      "trend_7d": [
        107,
        106,
        105,
        126,
        117,
        103,
        121
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 193,
      "reorder_level": 40,
      "trend_7d": [
        182,
        197,
        212,
        180,
        184,
        168,
        193
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 119,
      "reorder_level": 30,
      "trend_7d": [
        124,
        102,
        117,
        125,
        112,
        134,
        119
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 96,
      "reorder_level": 30,
      "trend_7d": [
        85,
        91,
        108,
        84,
        98,
        89,
        96
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 119,
      "reorder_level": 30,
      "trend_7d": [
        116,
        106,
        130,
        127,
        107,
        134,
        119
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 22,
      "reorder_level": 30,
      "trend_7d": [
        19,
        25,
        21,
        25,
        25,
        25,
        22
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 107,
      "reorder_level": 30,
      "trend_7d": [
        93,
        116,
        120,
        94,
        120,
        105,
        107
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 97,
      "reorder_level": 30,
      "trend_7d": [
        111,
        85,
        86,
        97,
        114,
        107,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 123,
      "reorder_level": 30,
      "trend_7d": [
        127,
        105,
        142,
        122,
        119,
        142,
        123
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 116,
      "reorder_level": 30,
      "trend_7d": [
        124,
        108,
        107,
        135,
        119,
        114,
        116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 24,
      "reorder_level": 40,
      "trend_7d": [
        23,
        20,
        21,
        22,
        27,
        23,
        24
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 134,
      "reorder_level": 30,
      "trend_7d": [
        134,
        151,
        143,
        156,
        117,
        155,
        134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 26,
      "reorder_level": 30,
      "trend_7d": [
        28,
        27,
        30,
        22,
        27,
        25,
        26
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 94,
      "reorder_level": 40,
      "trend_7d": [
        108,
        85,
        83,
        104,
        101,
        80,
        94
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 87,
      "reorder_level": 30,
      "trend_7d": [
        95,
        92,
        101,
        86,
        100,
        76,
        87
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 86,
      "reorder_level": 30,
      "trend_7d": [
        95,
        85,
        86,
        74,
        77,
        92,
        86
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 12,
      "reorder_level": 30,
      "trend_7d": [
        13,
        13,
        13,
        12,
        13,
        11,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-035",
      "qty_packs": 133,
      "reorder_level": 30,
      "trend_7d": [
        129,
        136,
        156,
        155,
        124,
        114,
        133
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 25,
      "reorder_level": 30,
      "trend_7d": [
        26,
        26,
        29,
        27,
        23,
        23,
        25
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 41,
      "reorder_level": 30,
      "trend_7d": [
        43,
        36,
        46,
        34,
        39,
        44,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 137,
      "reorder_level": 30,
      "trend_7d": [
        157,
        138,
        135,
        161,
        135,
        159,
        137
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 72,
      "reorder_level": 30,
      "trend_7d": [
        83,
        74,
        69,
        77,
        72,
        80,
        72
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-040",
      "qty_packs": 7,
      "reorder_level": 30,
      "trend_7d": [
        7,
        6,
        6,
        7,
        7,
        6,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 70,
      "reorder_level": 30,
      "trend_7d": [
        74,
        65,
        76,
        80,
        68,
        71,
        70
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 23,
      "reorder_level": 30,
      "trend_7d": [
        24,
        20,
        22,
        24,
        24,
        23,
        23
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 137,
      "reorder_level": 30,
      "trend_7d": [
        137,
        145,
        119,
        126,
        125,
        118,
        137
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 96,
      "reorder_level": 30,
      "trend_7d": [
        107,
        105,
        82,
        102,
        81,
        85,
        96
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-045",
      "qty_packs": 116,
      "reorder_level": 30,
      "trend_7d": [
        115,
        111,
        135,
        115,
        123,
        120,
        116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 7,
      "reorder_level": 30,
      "trend_7d": [
        6,
        6,
        7,
        6,
        6,
        6,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 137,
      "reorder_level": 40,
      "trend_7d": [
        123,
        121,
        146,
        138,
        143,
        130,
        137
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 130,
      "reorder_level": 40,
      "trend_7d": [
        129,
        146,
        149,
        115,
        125,
        153,
        130
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 190,
      "reorder_level": 40,
      "trend_7d": [
        213,
        211,
        208,
        197,
        222,
        200,
        190
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-050",
      "qty_packs": 159,
      "reorder_level": 40,
      "trend_7d": [
        183,
        182,
        186,
        168,
        141,
        140,
        159
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        4,
        4,
        5,
        4,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 45,
      "reorder_level": 20,
      "trend_7d": [
        41,
        40,
        48,
        41,
        41,
        45,
        45
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 34,
      "reorder_level": 15,
      "trend_7d": [
        35,
        31,
        31,
        39,
        32,
        32,
        34
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 21,
      "reorder_level": 15,
      "trend_7d": [
        20,
        18,
        19,
        18,
        23,
        17,
        21
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 35,
      "reorder_level": 20,
      "trend_7d": [
        41,
        32,
        31,
        36,
        37,
        38,
        35
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 40,
      "reorder_level": 15,
      "trend_7d": [
        40,
        37,
        36,
        44,
        46,
        38,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 4,
      "reorder_level": 15,
      "trend_7d": [
        5,
        5,
        4,
        5,
        5,
        5,
        4
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 50,
      "reorder_level": 15,
      "trend_7d": [
        57,
        50,
        42,
        57,
        45,
        47,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 41,
      "reorder_level": 15,
      "trend_7d": [
        39,
        35,
        45,
        44,
        36,
        48,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 7,
      "reorder_level": 15,
      "trend_7d": [
        7,
        7,
        5,
        7,
        7,
        6,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 47,
      "reorder_level": 20,
      "trend_7d": [
        46,
        46,
        44,
        40,
        50,
        44,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 31,
      "reorder_level": 15,
      "trend_7d": [
        27,
        30,
        34,
        27,
        36,
        32,
        31
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 39,
      "reorder_level": 15,
      "trend_7d": [
        44,
        37,
        37,
        36,
        38,
        33,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        5,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 8,
      "reorder_level": 15,
      "trend_7d": [
        8,
        9,
        8,
        9,
        6,
        8,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 55,
      "reorder_level": 15,
      "trend_7d": [
        56,
        53,
        47,
        48,
        60,
        48,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 23,
      "reorder_level": 15,
      "trend_7d": [
        24,
        23,
        20,
        25,
        21,
        23,
        23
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
      "qty_packs": 49,
      "reorder_level": 15,
      "trend_7d": [
        44,
        44,
        49,
        46,
        47,
        52,
        49
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 10,
      "reorder_level": 20,
      "trend_7d": [
        10,
        9,
        10,
        8,
        9,
        9,
        10
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 40,
      "reorder_level": 20,
      "trend_7d": [
        43,
        45,
        39,
        36,
        42,
        45,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 48,
      "reorder_level": 15,
      "trend_7d": [
        53,
        52,
        46,
        48,
        44,
        56,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 49,
      "reorder_level": 20,
      "trend_7d": [
        51,
        57,
        43,
        54,
        42,
        53,
        49
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 50,
      "reorder_level": 15,
      "trend_7d": [
        43,
        55,
        55,
        54,
        52,
        53,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 25,
      "reorder_level": 15,
      "trend_7d": [
        27,
        28,
        22,
        21,
        24,
        24,
        25
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 40,
      "reorder_level": 15,
      "trend_7d": [
        41,
        44,
        37,
        43,
        44,
        35,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 41,
      "reorder_level": 15,
      "trend_7d": [
        41,
        37,
        39,
        45,
        39,
        38,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 57,
      "reorder_level": 15,
      "trend_7d": [
        61,
        65,
        50,
        53,
        55,
        55,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 20,
      "reorder_level": 15,
      "trend_7d": [
        17,
        19,
        18,
        20,
        19,
        18,
        20
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 28,
      "reorder_level": 15,
      "trend_7d": [
        32,
        24,
        29,
        28,
        29,
        25,
        28
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        5,
        4,
        5,
        4,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 59,
      "reorder_level": 15,
      "trend_7d": [
        52,
        55,
        50,
        69,
        59,
        68,
        59
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 8,
      "reorder_level": 20,
      "trend_7d": [
        8,
        8,
        7,
        8,
        8,
        7,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 63,
      "reorder_level": 20,
      "trend_7d": [
        66,
        73,
        69,
        66,
        69,
        65,
        63
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 43,
      "reorder_level": 20,
      "trend_7d": [
        41,
        49,
        42,
        45,
        48,
        44,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 752,
      "reorder_level": 100,
      "trend_7d": [
        658,
        819,
        841,
        845,
        839,
        716,
        752
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 1557,
      "reorder_level": 150,
      "trend_7d": [
        1639,
        1835,
        1640,
        1528,
        1658,
        1835,
        1557
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 52,
      "reorder_level": 100,
      "trend_7d": [
        53,
        46,
        48,
        57,
        60,
        54,
        52
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 88,
      "reorder_level": 100,
      "trend_7d": [
        91,
        102,
        77,
        99,
        86,
        101,
        88
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 677,
      "reorder_level": 100,
      "trend_7d": [
        619,
        677,
        581,
        590,
        667,
        644,
        677
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 1367,
      "reorder_level": 150,
      "trend_7d": [
        1590,
        1488,
        1280,
        1434,
        1580,
        1594,
        1367
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 894,
      "reorder_level": 100,
      "trend_7d": [
        925,
        1043,
        947,
        964,
        826,
        847,
        894
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        5,
        5,
        5,
        4,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 0,
      "reorder_level": 100,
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-010",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-011",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 718,
      "reorder_level": 100,
      "trend_7d": [
        716,
        689,
        730,
        669,
        795,
        625,
        718
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-013",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-014",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-015",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 771,
      "reorder_level": 150,
      "trend_7d": [
        799,
        894,
        880,
        670,
        695,
        764,
        771
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-017",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-018",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-019",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-020",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 304,
      "reorder_level": 100,
      "trend_7d": [
        316,
        291,
        299,
        278,
        323,
        309,
        304
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-022",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-023",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 905,
      "reorder_level": 100,
      "trend_7d": [
        888,
        821,
        797,
        775,
        1017,
        1008,
        905
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-025",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 351,
      "reorder_level": 100,
      "trend_7d": [
        351,
        383,
        397,
        395,
        413,
        390,
        351
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 1166,
      "reorder_level": 100,
      "trend_7d": [
        1016,
        1137,
        1248,
        1235,
        1241,
        1014,
        1166
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 1145,
      "reorder_level": 150,
      "trend_7d": [
        974,
        1012,
        985,
        1066,
        1341,
        982,
        1145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 621,
      "reorder_level": 150,
      "trend_7d": [
        635,
        675,
        633,
        614,
        722,
        603,
        621
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 68,
      "reorder_level": 150,
      "trend_7d": [
        63,
        74,
        61,
        73,
        68,
        65,
        68
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 366,
      "reorder_level": 100,
      "trend_7d": [
        346,
        384,
        382,
        401,
        349,
        385,
        366
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 583,
      "reorder_level": 150,
      "trend_7d": [
        636,
        543,
        500,
        639,
        597,
        579,
        583
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 502,
      "reorder_level": 100,
      "trend_7d": [
        468,
        499,
        590,
        571,
        518,
        542,
        502
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 1107,
      "reorder_level": 100,
      "trend_7d": [
        1275,
        987,
        1079,
        1160,
        1036,
        1173,
        1107
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 776,
      "reorder_level": 100,
      "trend_7d": [
        778,
        721,
        713,
        798,
        696,
        906,
        776
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 1022,
      "reorder_level": 100,
      "trend_7d": [
        916,
        1062,
        1141,
        979,
        1079,
        935,
        1022
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 576,
      "reorder_level": 100,
      "trend_7d": [
        495,
        667,
        649,
        607,
        661,
        634,
        576
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 514,
      "reorder_level": 100,
      "trend_7d": [
        440,
        544,
        506,
        601,
        464,
        507,
        514
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 69,
      "reorder_level": 100,
      "trend_7d": [
        63,
        75,
        79,
        59,
        74,
        73,
        69
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        4,
        5,
        5,
        4,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 761,
      "reorder_level": 100,
      "trend_7d": [
        803,
        769,
        811,
        651,
        853,
        807,
        761
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 455,
      "reorder_level": 100,
      "trend_7d": [
        439,
        512,
        395,
        516,
        433,
        535,
        455
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-043",
      "qty_packs": 356,
      "reorder_level": 100,
      "trend_7d": [
        367,
        384,
        340,
        319,
        419,
        402,
        356
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-044",
      "qty_packs": 375,
      "reorder_level": 100,
      "trend_7d": [
        346,
        372,
        332,
        318,
        396,
        333,
        375
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 468,
      "reorder_level": 100,
      "trend_7d": [
        458,
        478,
        520,
        449,
        468,
        522,
        468
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 355,
      "reorder_level": 100,
      "trend_7d": [
        352,
        350,
        372,
        367,
        352,
        324,
        355
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 63,
      "reorder_level": 150,
      "trend_7d": [
        62,
        62,
        56,
        62,
        66,
        59,
        63
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 1298,
      "reorder_level": 150,
      "trend_7d": [
        1164,
        1314,
        1350,
        1487,
        1257,
        1489,
        1298
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 754,
      "reorder_level": 150,
      "trend_7d": [
        739,
        687,
        682,
        790,
        729,
        687,
        754
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 1128,
      "reorder_level": 150,
      "trend_7d": [
        1146,
        966,
        1227,
        979,
        1196,
        1012,
        1128
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 0,
      "reorder_level": 60,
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 283,
      "reorder_level": 80,
      "trend_7d": [
        261,
        251,
        319,
        320,
        243,
        242,
        283
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-003",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 242,
      "reorder_level": 60,
      "trend_7d": [
        215,
        206,
        276,
        221,
        236,
        231,
        242
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 295,
      "reorder_level": 60,
      "trend_7d": [
        347,
        346,
        299,
        261,
        332,
        264,
        295
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 391,
      "reorder_level": 80,
      "trend_7d": [
        395,
        336,
        388,
        439,
        432,
        434,
        391
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 426,
      "reorder_level": 60,
      "trend_7d": [
        374,
        419,
        415,
        484,
        494,
        419,
        426
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-008",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 305,
      "reorder_level": 60,
      "trend_7d": [
        264,
        324,
        307,
        300,
        295,
        309,
        305
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 332,
      "reorder_level": 60,
      "trend_7d": [
        292,
        291,
        304,
        295,
        318,
        380,
        332
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 231,
      "reorder_level": 60,
      "trend_7d": [
        230,
        220,
        246,
        246,
        218,
        271,
        231
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 431,
      "reorder_level": 60,
      "trend_7d": [
        418,
        506,
        382,
        465,
        471,
        505,
        431
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        4,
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 376,
      "reorder_level": 60,
      "trend_7d": [
        352,
        430,
        400,
        438,
        347,
        382,
        376
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 284,
      "reorder_level": 60,
      "trend_7d": [
        245,
        319,
        250,
        313,
        264,
        266,
        284
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 547,
      "reorder_level": 80,
      "trend_7d": [
        495,
        489,
        499,
        573,
        632,
        593,
        547
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 36,
      "reorder_level": 60,
      "trend_7d": [
        31,
        41,
        35,
        36,
        32,
        36,
        36
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 162,
      "reorder_level": 60,
      "trend_7d": [
        174,
        142,
        187,
        184,
        145,
        177,
        162
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 330,
      "reorder_level": 60,
      "trend_7d": [
        338,
        315,
        294,
        363,
        382,
        346,
        330
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 214,
      "reorder_level": 60,
      "trend_7d": [
        239,
        227,
        240,
        192,
        224,
        194,
        214
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 452,
      "reorder_level": 60,
      "trend_7d": [
        489,
        399,
        470,
        461,
        465,
        430,
        452
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 201,
      "reorder_level": 60,
      "trend_7d": [
        200,
        230,
        213,
        193,
        219,
        191,
        201
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 206,
      "reorder_level": 60,
      "trend_7d": [
        196,
        199,
        191,
        197,
        242,
        204,
        206
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 205,
      "reorder_level": 60,
      "trend_7d": [
        230,
        193,
        220,
        193,
        211,
        237,
        205
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 41,
      "reorder_level": 80,
      "trend_7d": [
        45,
        41,
        46,
        36,
        37,
        43,
        41
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 415,
      "reorder_level": 60,
      "trend_7d": [
        357,
        422,
        481,
        410,
        434,
        362,
        415
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        5,
        5,
        5,
        4,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 396,
      "reorder_level": 80,
      "trend_7d": [
        424,
        366,
        428,
        342,
        391,
        446,
        396
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 498,
      "reorder_level": 80,
      "trend_7d": [
        531,
        432,
        569,
        533,
        562,
        557,
        498
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 389,
      "reorder_level": 80,
      "trend_7d": [
        371,
        354,
        393,
        422,
        354,
        410,
        389
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-031",
      "qty_packs": 446,
      "reorder_level": 60,
      "trend_7d": [
        397,
        502,
        438,
        488,
        477,
        476,
        446
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-032",
      "qty_packs": 619,
      "reorder_level": 80,
      "trend_7d": [
        581,
        584,
        587,
        671,
        678,
        682,
        619
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-033",
      "qty_packs": 296,
      "reorder_level": 60,
      "trend_7d": [
        318,
        331,
        274,
        284,
        339,
        287,
        296
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-034",
      "qty_packs": 341,
      "reorder_level": 60,
      "trend_7d": [
        314,
        334,
        388,
        346,
        370,
        297,
        341
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-035",
      "qty_packs": 22,
      "reorder_level": 60,
      "trend_7d": [
        19,
        20,
        18,
        24,
        22,
        20,
        22
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-036",
      "qty_packs": 437,
      "reorder_level": 60,
      "trend_7d": [
        506,
        464,
        502,
        419,
        440,
        393,
        437
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-037",
      "qty_packs": 175,
      "reorder_level": 60,
      "trend_7d": [
        182,
        173,
        195,
        158,
        186,
        196,
        175
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-038",
      "qty_packs": 123,
      "reorder_level": 60,
      "trend_7d": [
        124,
        111,
        134,
        116,
        109,
        126,
        123
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-039",
      "qty_packs": 451,
      "reorder_level": 60,
      "trend_7d": [
        495,
        472,
        419,
        501,
        510,
        422,
        451
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-040",
      "qty_packs": 339,
      "reorder_level": 60,
      "trend_7d": [
        398,
        292,
        389,
        390,
        333,
        398,
        339
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-041",
      "qty_packs": 124,
      "reorder_level": 60,
      "trend_7d": [
        121,
        108,
        127,
        139,
        114,
        139,
        124
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-042",
      "qty_packs": 445,
      "reorder_level": 60,
      "trend_7d": [
        487,
        428,
        386,
        384,
        434,
        418,
        445
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-043",
      "qty_packs": 476,
      "reorder_level": 60,
      "trend_7d": [
        559,
        546,
        503,
        498,
        409,
        478,
        476
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-044",
      "qty_packs": 372,
      "reorder_level": 60,
      "trend_7d": [
        376,
        383,
        377,
        395,
        336,
        338,
        372
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-045",
      "qty_packs": 50,
      "reorder_level": 60,
      "trend_7d": [
        55,
        46,
        42,
        45,
        45,
        55,
        50
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-046",
      "qty_packs": 410,
      "reorder_level": 60,
      "trend_7d": [
        390,
        441,
        408,
        478,
        354,
        462,
        410
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-047",
      "qty_packs": 264,
      "reorder_level": 80,
      "trend_7d": [
        271,
        283,
        262,
        303,
        277,
        236,
        264
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-048",
      "qty_packs": 290,
      "reorder_level": 80,
      "trend_7d": [
        334,
        263,
        340,
        282,
        259,
        256,
        290
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-049",
      "qty_packs": 28,
      "reorder_level": 80,
      "trend_7d": [
        26,
        31,
        24,
        32,
        26,
        32,
        28
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-050",
      "qty_packs": 345,
      "reorder_level": 80,
      "trend_7d": [
        346,
        299,
        393,
        345,
        318,
        397,
        345
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 124,
      "reorder_level": 30,
      "trend_7d": [
        130,
        130,
        139,
        127,
        113,
        115,
        124
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 82,
      "reorder_level": 30,
      "trend_7d": [
        86,
        91,
        83,
        93,
        74,
        91,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 137,
      "reorder_level": 30,
      "trend_7d": [
        158,
        132,
        146,
        144,
        154,
        135,
        137
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 98,
      "reorder_level": 30,
      "trend_7d": [
        101,
        88,
        103,
        86,
        95,
        114,
        98
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 82,
      "reorder_level": 40,
      "trend_7d": [
        76,
        94,
        91,
        82,
        78,
        69,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 107,
      "reorder_level": 30,
      "trend_7d": [
        118,
        117,
        105,
        91,
        118,
        97,
        107
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 139,
      "reorder_level": 30,
      "trend_7d": [
        125,
        132,
        160,
        151,
        145,
        135,
        139
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 132,
      "reorder_level": 30,
      "trend_7d": [
        149,
        135,
        127,
        125,
        141,
        151,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 67,
      "reorder_level": 30,
      "trend_7d": [
        75,
        65,
        61,
        60,
        78,
        69,
        67
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 123,
      "reorder_level": 30,
      "trend_7d": [
        119,
        139,
        124,
        129,
        131,
        112,
        123
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 88,
      "reorder_level": 30,
      "trend_7d": [
        99,
        99,
        98,
        85,
        97,
        81,
        88
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 20,
      "reorder_level": 30,
      "trend_7d": [
        22,
        20,
        18,
        20,
        22,
        20,
        20
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
        5,
        5,
        4,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 128,
      "reorder_level": 30,
      "trend_7d": [
        150,
        149,
        109,
        124,
        116,
        129,
        128
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 170,
      "reorder_level": 40,
      "trend_7d": [
        194,
        190,
        169,
        165,
        176,
        158,
        170
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 83,
      "reorder_level": 30,
      "trend_7d": [
        96,
        79,
        90,
        80,
        82,
        72,
        83
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 52,
      "reorder_level": 30,
      "trend_7d": [
        50,
        47,
        47,
        51,
        47,
        56,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 112,
      "reorder_level": 30,
      "trend_7d": [
        114,
        104,
        101,
        121,
        111,
        114,
        112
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
      "qty_packs": 78,
      "reorder_level": 30,
      "trend_7d": [
        82,
        71,
        74,
        82,
        77,
        81,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 139,
      "reorder_level": 30,
      "trend_7d": [
        153,
        132,
        134,
        162,
        124,
        136,
        139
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
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 14,
      "reorder_level": 30,
      "trend_7d": [
        13,
        14,
        12,
        16,
        12,
        16,
        14
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 122,
      "reorder_level": 40,
      "trend_7d": [
        135,
        109,
        142,
        133,
        140,
        116,
        122
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 117,
      "reorder_level": 30,
      "trend_7d": [
        101,
        114,
        121,
        112,
        124,
        117,
        117
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 116,
      "reorder_level": 30,
      "trend_7d": [
        102,
        119,
        110,
        107,
        106,
        117,
        116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 145,
      "reorder_level": 40,
      "trend_7d": [
        151,
        150,
        164,
        134,
        154,
        137,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 152,
      "reorder_level": 40,
      "trend_7d": [
        173,
        139,
        163,
        165,
        133,
        146,
        152
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 171,
      "reorder_level": 40,
      "trend_7d": [
        152,
        173,
        195,
        172,
        168,
        164,
        171
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 136,
      "reorder_level": 30,
      "trend_7d": [
        139,
        141,
        159,
        155,
        125,
        136,
        136
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 132,
      "reorder_level": 40,
      "trend_7d": [
        127,
        131,
        112,
        139,
        148,
        143,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 43,
      "reorder_level": 30,
      "trend_7d": [
        36,
        44,
        48,
        38,
        48,
        38,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 113,
      "reorder_level": 30,
      "trend_7d": [
        125,
        100,
        114,
        117,
        99,
        130,
        113
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-035",
      "qty_packs": 22,
      "reorder_level": 30,
      "trend_7d": [
        23,
        22,
        21,
        19,
        20,
        25,
        22
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 10,
      "reorder_level": 30,
      "trend_7d": [
        9,
        11,
        9,
        10,
        10,
        9,
        10
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 76,
      "reorder_level": 30,
      "trend_7d": [
        82,
        66,
        65,
        77,
        83,
        82,
        76
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 51,
      "reorder_level": 30,
      "trend_7d": [
        59,
        46,
        49,
        48,
        53,
        56,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 75,
      "reorder_level": 30,
      "trend_7d": [
        74,
        75,
        78,
        83,
        84,
        64,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-040",
      "qty_packs": 22,
      "reorder_level": 30,
      "trend_7d": [
        23,
        19,
        22,
        21,
        21,
        21,
        22
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 145,
      "reorder_level": 30,
      "trend_7d": [
        127,
        140,
        132,
        139,
        152,
        125,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        4,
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
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 78,
      "reorder_level": 30,
      "trend_7d": [
        74,
        88,
        88,
        90,
        86,
        78,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 138,
      "reorder_level": 30,
      "trend_7d": [
        146,
        119,
        159,
        159,
        160,
        140,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-045",
      "qty_packs": 121,
      "reorder_level": 30,
      "trend_7d": [
        134,
        116,
        106,
        106,
        120,
        139,
        121
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 89,
      "reorder_level": 30,
      "trend_7d": [
        89,
        95,
        104,
        80,
        79,
        75,
        89
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 146,
      "reorder_level": 40,
      "trend_7d": [
        128,
        140,
        158,
        144,
        170,
        132,
        146
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 95,
      "reorder_level": 40,
      "trend_7d": [
        81,
        97,
        98,
        111,
        99,
        109,
        95
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 50,
      "reorder_level": 40,
      "trend_7d": [
        42,
        53,
        50,
        46,
        56,
        58,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-050",
      "qty_packs": 165,
      "reorder_level": 40,
      "trend_7d": [
        182,
        190,
        184,
        162,
        180,
        150,
        165
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 541,
      "reorder_level": 100,
      "trend_7d": [
        525,
        633,
        475,
        480,
        491,
        475,
        541
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 1740,
      "reorder_level": 150,
      "trend_7d": [
        1670,
        1579,
        2040,
        1539,
        2034,
        1766,
        1740
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 1132,
      "reorder_level": 100,
      "trend_7d": [
        1216,
        1129,
        1296,
        1101,
        1220,
        1301,
        1132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 316,
      "reorder_level": 100,
      "trend_7d": [
        344,
        290,
        338,
        360,
        333,
        321,
        316
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 440,
      "reorder_level": 100,
      "trend_7d": [
        386,
        388,
        455,
        467,
        434,
        473,
        440
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 1300,
      "reorder_level": 150,
      "trend_7d": [
        1325,
        1132,
        1445,
        1504,
        1164,
        1363,
        1300
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 954,
      "reorder_level": 100,
      "trend_7d": [
        1101,
        932,
        1048,
        861,
        827,
        846,
        954
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 718,
      "reorder_level": 100,
      "trend_7d": [
        653,
        789,
        748,
        813,
        799,
        696,
        718
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 510,
      "reorder_level": 100,
      "trend_7d": [
        499,
        553,
        573,
        488,
        462,
        532,
        510
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 754,
      "reorder_level": 100,
      "trend_7d": [
        797,
        846,
        793,
        662,
        818,
        774,
        754
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 1090,
      "reorder_level": 100,
      "trend_7d": [
        1203,
        1154,
        1222,
        1257,
        1068,
        1025,
        1090
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 300,
      "reorder_level": 100,
      "trend_7d": [
        333,
        310,
        321,
        334,
        273,
        312,
        300
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 373,
      "reorder_level": 100,
      "trend_7d": [
        356,
        409,
        371,
        326,
        358,
        378,
        373
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 702,
      "reorder_level": 100,
      "trend_7d": [
        818,
        782,
        783,
        761,
        735,
        717,
        702
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 468,
      "reorder_level": 100,
      "trend_7d": [
        438,
        542,
        510,
        501,
        470,
        400,
        468
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 931,
      "reorder_level": 150,
      "trend_7d": [
        911,
        1004,
        1038,
        799,
        1025,
        869,
        931
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 675,
      "reorder_level": 100,
      "trend_7d": [
        613,
        690,
        637,
        666,
        582,
        796,
        675
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 509,
      "reorder_level": 100,
      "trend_7d": [
        476,
        594,
        523,
        446,
        463,
        447,
        509
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 988,
      "reorder_level": 100,
      "trend_7d": [
        1001,
        922,
        1146,
        943,
        1011,
        1049,
        988
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 1127,
      "reorder_level": 100,
      "trend_7d": [
        984,
        1007,
        1128,
        974,
        1084,
        1148,
        1127
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 938,
      "reorder_level": 100,
      "trend_7d": [
        1074,
        868,
        1062,
        897,
        807,
        1071,
        938
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 1034,
      "reorder_level": 100,
      "trend_7d": [
        1086,
        1120,
        1191,
        1024,
        1100,
        1121,
        1034
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 672,
      "reorder_level": 100,
      "trend_7d": [
        705,
        777,
        725,
        639,
        632,
        722,
        672
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 958,
      "reorder_level": 100,
      "trend_7d": [
        1104,
        989,
        1026,
        1035,
        1089,
        856,
        958
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 1538,
      "reorder_level": 150,
      "trend_7d": [
        1329,
        1472,
        1588,
        1743,
        1740,
        1360,
        1538
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 1185,
      "reorder_level": 100,
      "trend_7d": [
        1374,
        1118,
        1215,
        1196,
        1337,
        1306,
        1185
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 741,
      "reorder_level": 100,
      "trend_7d": [
        830,
        780,
        793,
        812,
        763,
        834,
        741
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 611,
      "reorder_level": 150,
      "trend_7d": [
        619,
        689,
        672,
        531,
        572,
        653,
        611
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 545,
      "reorder_level": 150,
      "trend_7d": [
        635,
        510,
        627,
        519,
        526,
        580,
        545
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 1321,
      "reorder_level": 150,
      "trend_7d": [
        1425,
        1472,
        1408,
        1394,
        1309,
        1524,
        1321
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 56,
      "reorder_level": 100,
      "trend_7d": [
        62,
        63,
        58,
        64,
        52,
        63,
        56
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 567,
      "reorder_level": 150,
      "trend_7d": [
        606,
        578,
        547,
        554,
        552,
        600,
        567
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 566,
      "reorder_level": 100,
      "trend_7d": [
        500,
        481,
        497,
        607,
        541,
        640,
        566
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 1087,
      "reorder_level": 100,
      "trend_7d": [
        1050,
        1202,
        1214,
        1240,
        1216,
        1264,
        1087
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 615,
      "reorder_level": 100,
      "trend_7d": [
        654,
        709,
        659,
        678,
        681,
        602,
        615
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 0,
      "reorder_level": 100,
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
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 720,
      "reorder_level": 100,
      "trend_7d": [
        623,
        833,
        693,
        746,
        800,
        692,
        720
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 1063,
      "reorder_level": 100,
      "trend_7d": [
        945,
        1036,
        1226,
        1010,
        917,
        973,
        1063
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 407,
      "reorder_level": 100,
      "trend_7d": [
        467,
        372,
        419,
        477,
        387,
        396,
        407
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 415,
      "reorder_level": 100,
      "trend_7d": [
        441,
        373,
        423,
        415,
        414,
        420,
        415
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 910,
      "reorder_level": 100,
      "trend_7d": [
        939,
        846,
        957,
        852,
        916,
        913,
        910
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 417,
      "reorder_level": 100,
      "trend_7d": [
        414,
        427,
        403,
        470,
        421,
        405,
        417
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-043",
      "qty_packs": 68,
      "reorder_level": 100,
      "trend_7d": [
        66,
        80,
        68,
        61,
        75,
        60,
        68
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-044",
      "qty_packs": 327,
      "reorder_level": 100,
      "trend_7d": [
        331,
        302,
        371,
        330,
        359,
        302,
        327
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 32,
      "reorder_level": 100,
      "trend_7d": [
        35,
        28,
        30,
        35,
        27,
        28,
        32
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 895,
      "reorder_level": 100,
      "trend_7d": [
        851,
        877,
        913,
        888,
        919,
        967,
        895
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 0,
      "reorder_level": 150,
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
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 1150,
      "reorder_level": 150,
      "trend_7d": [
        1136,
        1042,
        1225,
        1265,
        1170,
        1081,
        1150
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 1624,
      "reorder_level": 150,
      "trend_7d": [
        1677,
        1871,
        1602,
        1542,
        1896,
        1648,
        1624
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 1405,
      "reorder_level": 150,
      "trend_7d": [
        1243,
        1257,
        1596,
        1612,
        1641,
        1557,
        1405
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-001",
      "qty_packs": 213,
      "reorder_level": 60,
      "trend_7d": [
        204,
        232,
        250,
        213,
        234,
        190,
        213
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-002",
      "qty_packs": 226,
      "reorder_level": 80,
      "trend_7d": [
        217,
        241,
        213,
        235,
        195,
        242,
        226
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-003",
      "qty_packs": 163,
      "reorder_level": 60,
      "trend_7d": [
        183,
        150,
        159,
        182,
        172,
        153,
        163
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-004",
      "qty_packs": 478,
      "reorder_level": 60,
      "trend_7d": [
        504,
        534,
        426,
        413,
        481,
        449,
        478
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-005",
      "qty_packs": 388,
      "reorder_level": 60,
      "trend_7d": [
        331,
        386,
        451,
        399,
        402,
        423,
        388
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-006",
      "qty_packs": 478,
      "reorder_level": 80,
      "trend_7d": [
        484,
        484,
        493,
        505,
        477,
        552,
        478
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-007",
      "qty_packs": 300,
      "reorder_level": 60,
      "trend_7d": [
        261,
        275,
        278,
        309,
        315,
        330,
        300
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-008",
      "qty_packs": 289,
      "reorder_level": 60,
      "trend_7d": [
        251,
        333,
        277,
        333,
        261,
        324,
        289
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-009",
      "qty_packs": 414,
      "reorder_level": 60,
      "trend_7d": [
        424,
        352,
        466,
        404,
        369,
        405,
        414
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-010",
      "qty_packs": 0,
      "reorder_level": 60,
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
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-011",
      "qty_packs": 142,
      "reorder_level": 60,
      "trend_7d": [
        144,
        143,
        161,
        155,
        165,
        126,
        142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-012",
      "qty_packs": 281,
      "reorder_level": 60,
      "trend_7d": [
        329,
        295,
        299,
        250,
        262,
        305,
        281
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-013",
      "qty_packs": 196,
      "reorder_level": 60,
      "trend_7d": [
        221,
        182,
        218,
        213,
        206,
        172,
        196
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-014",
      "qty_packs": 15,
      "reorder_level": 60,
      "trend_7d": [
        14,
        16,
        15,
        17,
        17,
        14,
        15
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-015",
      "qty_packs": 420,
      "reorder_level": 60,
      "trend_7d": [
        457,
        489,
        357,
        470,
        384,
        464,
        420
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-016",
      "qty_packs": 459,
      "reorder_level": 80,
      "trend_7d": [
        406,
        452,
        504,
        436,
        409,
        502,
        459
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-017",
      "qty_packs": 201,
      "reorder_level": 60,
      "trend_7d": [
        189,
        200,
        234,
        221,
        187,
        195,
        201
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-018",
      "qty_packs": 380,
      "reorder_level": 60,
      "trend_7d": [
        367,
        365,
        364,
        439,
        384,
        363,
        380
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-019",
      "qty_packs": 368,
      "reorder_level": 60,
      "trend_7d": [
        363,
        377,
        380,
        361,
        372,
        363,
        368
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-020",
      "qty_packs": 225,
      "reorder_level": 60,
      "trend_7d": [
        232,
        236,
        249,
        263,
        238,
        209,
        225
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-021",
      "qty_packs": 309,
      "reorder_level": 60,
      "trend_7d": [
        337,
        348,
        356,
        362,
        326,
        287,
        309
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-022",
      "qty_packs": 133,
      "reorder_level": 60,
      "trend_7d": [
        132,
        122,
        115,
        145,
        156,
        149,
        133
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-023",
      "qty_packs": 334,
      "reorder_level": 60,
      "trend_7d": [
        320,
        313,
        328,
        376,
        347,
        294,
        334
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-024",
      "qty_packs": 345,
      "reorder_level": 60,
      "trend_7d": [
        352,
        361,
        310,
        371,
        326,
        405,
        345
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-025",
      "qty_packs": 71,
      "reorder_level": 80,
      "trend_7d": [
        74,
        80,
        60,
        61,
        76,
        75,
        71
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-026",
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
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-027",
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
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-028",
      "qty_packs": 226,
      "reorder_level": 80,
      "trend_7d": [
        260,
        204,
        203,
        256,
        206,
        192,
        226
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-029",
      "qty_packs": 402,
      "reorder_level": 80,
      "trend_7d": [
        358,
        362,
        445,
        359,
        425,
        472,
        402
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-030",
      "qty_packs": 528,
      "reorder_level": 80,
      "trend_7d": [
        467,
        606,
        579,
        579,
        581,
        474,
        528
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-031",
      "qty_packs": 206,
      "reorder_level": 60,
      "trend_7d": [
        185,
        203,
        242,
        189,
        196,
        222,
        206
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-032",
      "qty_packs": 236,
      "reorder_level": 80,
      "trend_7d": [
        271,
        257,
        270,
        209,
        260,
        205,
        236
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-033",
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
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-034",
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
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-035",
      "qty_packs": 239,
      "reorder_level": 60,
      "trend_7d": [
        281,
        217,
        226,
        253,
        204,
        211,
        239
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-036",
      "qty_packs": 210,
      "reorder_level": 60,
      "trend_7d": [
        233,
        231,
        178,
        209,
        185,
        228,
        210
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-037",
      "qty_packs": 327,
      "reorder_level": 60,
      "trend_7d": [
        348,
        292,
        354,
        329,
        359,
        364,
        327
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-038",
      "qty_packs": 335,
      "reorder_level": 60,
      "trend_7d": [
        313,
        389,
        374,
        339,
        315,
        310,
        335
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-039",
      "qty_packs": 338,
      "reorder_level": 60,
      "trend_7d": [
        384,
        396,
        373,
        298,
        290,
        287,
        338
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-040",
      "qty_packs": 270,
      "reorder_level": 60,
      "trend_7d": [
        263,
        302,
        311,
        268,
        303,
        303,
        270
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-041",
      "qty_packs": 297,
      "reorder_level": 60,
      "trend_7d": [
        296,
        340,
        339,
        310,
        331,
        276,
        297
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-042",
      "qty_packs": 28,
      "reorder_level": 60,
      "trend_7d": [
        24,
        26,
        24,
        28,
        28,
        24,
        28
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-043",
      "qty_packs": 13,
      "reorder_level": 60,
      "trend_7d": [
        12,
        12,
        15,
        15,
        15,
        14,
        13
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-044",
      "qty_packs": 234,
      "reorder_level": 60,
      "trend_7d": [
        216,
        238,
        199,
        232,
        260,
        208,
        234
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-045",
      "qty_packs": 210,
      "reorder_level": 60,
      "trend_7d": [
        223,
        182,
        205,
        223,
        231,
        195,
        210
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-046",
      "qty_packs": 52,
      "reorder_level": 60,
      "trend_7d": [
        47,
        60,
        54,
        50,
        60,
        55,
        52
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-047",
      "qty_packs": 61,
      "reorder_level": 80,
      "trend_7d": [
        61,
        58,
        57,
        55,
        60,
        58,
        61
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-048",
      "qty_packs": 509,
      "reorder_level": 80,
      "trend_7d": [
        594,
        545,
        492,
        590,
        443,
        455,
        509
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-049",
      "qty_packs": 429,
      "reorder_level": 80,
      "trend_7d": [
        472,
        504,
        442,
        500,
        461,
        465,
        429
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-050",
      "qty_packs": 548,
      "reorder_level": 80,
      "trend_7d": [
        553,
        487,
        603,
        610,
        562,
        515,
        548
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 48,
      "reorder_level": 30,
      "trend_7d": [
        40,
        53,
        43,
        54,
        50,
        45,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 199,
      "reorder_level": 40,
      "trend_7d": [
        172,
        182,
        233,
        187,
        183,
        177,
        199
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 44,
      "reorder_level": 30,
      "trend_7d": [
        49,
        47,
        38,
        43,
        43,
        39,
        44
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 74,
      "reorder_level": 30,
      "trend_7d": [
        79,
        84,
        76,
        80,
        78,
        77,
        74
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
        4,
        4,
        5,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 74,
      "reorder_level": 40,
      "trend_7d": [
        68,
        68,
        82,
        67,
        80,
        75,
        74
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 84,
      "reorder_level": 30,
      "trend_7d": [
        89,
        80,
        81,
        92,
        78,
        78,
        84
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 102,
      "reorder_level": 30,
      "trend_7d": [
        106,
        102,
        100,
        88,
        119,
        89,
        102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 109,
      "reorder_level": 30,
      "trend_7d": [
        112,
        93,
        126,
        122,
        105,
        123,
        109
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 63,
      "reorder_level": 30,
      "trend_7d": [
        54,
        67,
        66,
        61,
        55,
        55,
        63
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 59,
      "reorder_level": 30,
      "trend_7d": [
        59,
        61,
        53,
        66,
        58,
        55,
        59
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
        5,
        5,
        4,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 42,
      "reorder_level": 30,
      "trend_7d": [
        43,
        36,
        37,
        39,
        37,
        47,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 52,
      "reorder_level": 30,
      "trend_7d": [
        45,
        60,
        58,
        48,
        46,
        49,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 98,
      "reorder_level": 30,
      "trend_7d": [
        87,
        100,
        98,
        85,
        87,
        94,
        98
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 104,
      "reorder_level": 40,
      "trend_7d": [
        88,
        90,
        113,
        89,
        97,
        92,
        104
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 13,
      "reorder_level": 30,
      "trend_7d": [
        14,
        13,
        13,
        12,
        15,
        13,
        13
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 47,
      "reorder_level": 30,
      "trend_7d": [
        55,
        54,
        45,
        45,
        54,
        55,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 125,
      "reorder_level": 30,
      "trend_7d": [
        107,
        122,
        121,
        127,
        127,
        110,
        125
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 77,
      "reorder_level": 30,
      "trend_7d": [
        77,
        67,
        74,
        67,
        80,
        85,
        77
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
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
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 125,
      "reorder_level": 30,
      "trend_7d": [
        117,
        129,
        141,
        135,
        128,
        118,
        125
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 142,
      "reorder_level": 30,
      "trend_7d": [
        167,
        145,
        145,
        157,
        166,
        145,
        142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 111,
      "reorder_level": 30,
      "trend_7d": [
        106,
        121,
        116,
        98,
        104,
        125,
        111
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 120,
      "reorder_level": 40,
      "trend_7d": [
        135,
        114,
        120,
        127,
        125,
        134,
        120
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 47,
      "reorder_level": 30,
      "trend_7d": [
        48,
        43,
        54,
        47,
        41,
        54,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 104,
      "reorder_level": 30,
      "trend_7d": [
        109,
        97,
        103,
        111,
        101,
        116,
        104
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 143,
      "reorder_level": 40,
      "trend_7d": [
        125,
        160,
        141,
        145,
        130,
        146,
        143
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 199,
      "reorder_level": 40,
      "trend_7d": [
        193,
        229,
        229,
        222,
        188,
        186,
        199
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 130,
      "reorder_level": 40,
      "trend_7d": [
        149,
        142,
        126,
        119,
        149,
        111,
        130
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 116,
      "reorder_level": 30,
      "trend_7d": [
        109,
        105,
        113,
        99,
        98,
        120,
        116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 126,
      "reorder_level": 40,
      "trend_7d": [
        146,
        145,
        126,
        128,
        148,
        147,
        126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 25,
      "reorder_level": 30,
      "trend_7d": [
        29,
        24,
        21,
        22,
        26,
        27,
        25
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 128,
      "reorder_level": 30,
      "trend_7d": [
        148,
        135,
        147,
        149,
        128,
        140,
        128
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-035",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 40,
      "reorder_level": 30,
      "trend_7d": [
        46,
        40,
        38,
        45,
        37,
        46,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 126,
      "reorder_level": 30,
      "trend_7d": [
        148,
        125,
        132,
        113,
        129,
        126,
        126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 72,
      "reorder_level": 30,
      "trend_7d": [
        72,
        70,
        73,
        61,
        75,
        79,
        72
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 116,
      "reorder_level": 30,
      "trend_7d": [
        135,
        131,
        133,
        126,
        135,
        122,
        116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-040",
      "qty_packs": 139,
      "reorder_level": 30,
      "trend_7d": [
        157,
        163,
        122,
        144,
        121,
        119,
        139
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-041",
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
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 8,
      "reorder_level": 30,
      "trend_7d": [
        6,
        9,
        7,
        9,
        8,
        8,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 126,
      "reorder_level": 30,
      "trend_7d": [
        127,
        145,
        140,
        125,
        135,
        146,
        126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 8,
      "reorder_level": 30,
      "trend_7d": [
        7,
        7,
        8,
        9,
        9,
        7,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-045",
      "qty_packs": 42,
      "reorder_level": 30,
      "trend_7d": [
        37,
        41,
        48,
        46,
        45,
        41,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 138,
      "reorder_level": 30,
      "trend_7d": [
        134,
        129,
        158,
        130,
        133,
        162,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 60,
      "reorder_level": 40,
      "trend_7d": [
        58,
        70,
        65,
        65,
        61,
        56,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 105,
      "reorder_level": 40,
      "trend_7d": [
        123,
        91,
        108,
        107,
        97,
        120,
        105
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 31,
      "reorder_level": 40,
      "trend_7d": [
        36,
        35,
        32,
        31,
        32,
        32,
        31
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-050",
      "qty_packs": 189,
      "reorder_level": 40,
      "trend_7d": [
        170,
        187,
        203,
        173,
        167,
        219,
        189
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 773,
      "reorder_level": 100,
      "trend_7d": [
        705,
        748,
        676,
        746,
        867,
        776,
        773
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 92,
      "reorder_level": 150,
      "trend_7d": [
        87,
        92,
        99,
        96,
        90,
        87,
        92
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 607,
      "reorder_level": 100,
      "trend_7d": [
        553,
        535,
        570,
        613,
        524,
        599,
        607
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 561,
      "reorder_level": 100,
      "trend_7d": [
        645,
        515,
        494,
        620,
        522,
        636,
        561
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 515,
      "reorder_level": 100,
      "trend_7d": [
        457,
        579,
        532,
        451,
        600,
        511,
        515
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 1409,
      "reorder_level": 150,
      "trend_7d": [
        1440,
        1494,
        1251,
        1566,
        1660,
        1252,
        1409
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 518,
      "reorder_level": 100,
      "trend_7d": [
        566,
        592,
        519,
        559,
        474,
        487,
        518
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 457,
      "reorder_level": 100,
      "trend_7d": [
        500,
        499,
        494,
        467,
        441,
        493,
        457
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 501,
      "reorder_level": 100,
      "trend_7d": [
        560,
        581,
        481,
        570,
        579,
        480,
        501
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 623,
      "reorder_level": 100,
      "trend_7d": [
        596,
        712,
        566,
        729,
        703,
        653,
        623
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 875,
      "reorder_level": 100,
      "trend_7d": [
        1007,
        837,
        921,
        865,
        1002,
        822,
        875
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 580,
      "reorder_level": 100,
      "trend_7d": [
        640,
        683,
        562,
        529,
        565,
        538,
        580
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 565,
      "reorder_level": 100,
      "trend_7d": [
        491,
        554,
        491,
        592,
        653,
        615,
        565
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 982,
      "reorder_level": 100,
      "trend_7d": [
        1070,
        936,
        921,
        957,
        991,
        1148,
        982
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
        5,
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
      "qty_packs": 1496,
      "reorder_level": 150,
      "trend_7d": [
        1272,
        1569,
        1443,
        1759,
        1569,
        1710,
        1496
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 730,
      "reorder_level": 100,
      "trend_7d": [
        829,
        713,
        677,
        840,
        660,
        651,
        730
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 664,
      "reorder_level": 100,
      "trend_7d": [
        732,
        755,
        670,
        569,
        722,
        673,
        664
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 650,
      "reorder_level": 100,
      "trend_7d": [
        736,
        703,
        718,
        634,
        696,
        614,
        650
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 840,
      "reorder_level": 100,
      "trend_7d": [
        985,
        804,
        774,
        924,
        976,
        777,
        840
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 33,
      "reorder_level": 100,
      "trend_7d": [
        37,
        34,
        28,
        29,
        31,
        32,
        33
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 725,
      "reorder_level": 100,
      "trend_7d": [
        763,
        680,
        836,
        781,
        637,
        815,
        725
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 1134,
      "reorder_level": 100,
      "trend_7d": [
        1232,
        1329,
        1269,
        1088,
        1090,
        1207,
        1134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 473,
      "reorder_level": 100,
      "trend_7d": [
        553,
        461,
        504,
        445,
        454,
        538,
        473
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 1318,
      "reorder_level": 150,
      "trend_7d": [
        1490,
        1160,
        1250,
        1255,
        1384,
        1420,
        1318
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        5,
        5,
        5,
        4,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 938,
      "reorder_level": 100,
      "trend_7d": [
        886,
        1025,
        1040,
        1031,
        1064,
        880,
        938
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 1778,
      "reorder_level": 150,
      "trend_7d": [
        1707,
        1792,
        2078,
        1957,
        1606,
        1974,
        1778
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        4,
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
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 1432,
      "reorder_level": 150,
      "trend_7d": [
        1541,
        1653,
        1381,
        1488,
        1230,
        1227,
        1432
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 458,
      "reorder_level": 100,
      "trend_7d": [
        526,
        509,
        498,
        441,
        481,
        427,
        458
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 1684,
      "reorder_level": 150,
      "trend_7d": [
        1590,
        1436,
        1644,
        1829,
        1488,
        1660,
        1684
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 898,
      "reorder_level": 100,
      "trend_7d": [
        889,
        806,
        935,
        885,
        1038,
        1055,
        898
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 972,
      "reorder_level": 100,
      "trend_7d": [
        1094,
        1062,
        929,
        984,
        1068,
        1067,
        972
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 789,
      "reorder_level": 100,
      "trend_7d": [
        764,
        746,
        904,
        751,
        754,
        676,
        789
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 335,
      "reorder_level": 100,
      "trend_7d": [
        289,
        319,
        334,
        395,
        317,
        366,
        335
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 352,
      "reorder_level": 100,
      "trend_7d": [
        323,
        373,
        369,
        301,
        395,
        316,
        352
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 637,
      "reorder_level": 100,
      "trend_7d": [
        618,
        590,
        696,
        726,
        698,
        742,
        637
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 60,
      "reorder_level": 100,
      "trend_7d": [
        51,
        61,
        66,
        69,
        70,
        64,
        60
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 860,
      "reorder_level": 100,
      "trend_7d": [
        881,
        984,
        1001,
        952,
        891,
        923,
        860
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 908,
      "reorder_level": 100,
      "trend_7d": [
        1017,
        920,
        900,
        1058,
        1048,
        773,
        908
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 655,
      "reorder_level": 100,
      "trend_7d": [
        582,
        626,
        560,
        634,
        702,
        675,
        655
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-043",
      "qty_packs": 791,
      "reorder_level": 100,
      "trend_7d": [
        859,
        712,
        753,
        797,
        768,
        921,
        791
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-044",
      "qty_packs": 1125,
      "reorder_level": 100,
      "trend_7d": [
        1065,
        1225,
        1040,
        1064,
        1296,
        1249,
        1125
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 860,
      "reorder_level": 100,
      "trend_7d": [
        975,
        909,
        852,
        897,
        759,
        855,
        860
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 429,
      "reorder_level": 100,
      "trend_7d": [
        505,
        504,
        505,
        441,
        438,
        472,
        429
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 1271,
      "reorder_level": 150,
      "trend_7d": [
        1435,
        1333,
        1284,
        1466,
        1129,
        1241,
        1271
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 1553,
      "reorder_level": 150,
      "trend_7d": [
        1613,
        1680,
        1424,
        1585,
        1458,
        1494,
        1553
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 1044,
      "reorder_level": 150,
      "trend_7d": [
        982,
        1205,
        1060,
        1190,
        1135,
        1005,
        1044
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 887,
      "reorder_level": 150,
      "trend_7d": [
        959,
        915,
        840,
        759,
        826,
        830,
        887
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 384,
      "reorder_level": 60,
      "trend_7d": [
        394,
        333,
        437,
        374,
        372,
        389,
        384
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 437,
      "reorder_level": 80,
      "trend_7d": [
        429,
        374,
        442,
        401,
        453,
        461,
        437
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 251,
      "reorder_level": 60,
      "trend_7d": [
        286,
        258,
        281,
        232,
        283,
        251,
        251
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 130,
      "reorder_level": 60,
      "trend_7d": [
        139,
        116,
        135,
        133,
        146,
        150,
        130
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 123,
      "reorder_level": 60,
      "trend_7d": [
        131,
        133,
        120,
        115,
        131,
        131,
        123
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 428,
      "reorder_level": 80,
      "trend_7d": [
        410,
        450,
        462,
        390,
        501,
        445,
        428
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 324,
      "reorder_level": 60,
      "trend_7d": [
        347,
        367,
        285,
        339,
        343,
        334,
        324
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 322,
      "reorder_level": 60,
      "trend_7d": [
        361,
        317,
        323,
        334,
        310,
        282,
        322
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 44,
      "reorder_level": 60,
      "trend_7d": [
        47,
        37,
        44,
        48,
        49,
        51,
        44
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 22,
      "reorder_level": 60,
      "trend_7d": [
        22,
        22,
        23,
        22,
        21,
        24,
        22
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 418,
      "reorder_level": 60,
      "trend_7d": [
        402,
        408,
        387,
        383,
        461,
        379,
        418
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 357,
      "reorder_level": 60,
      "trend_7d": [
        413,
        374,
        333,
        367,
        391,
        416,
        357
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 149,
      "reorder_level": 60,
      "trend_7d": [
        140,
        150,
        129,
        129,
        175,
        175,
        149
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 398,
      "reorder_level": 60,
      "trend_7d": [
        347,
        449,
        344,
        344,
        437,
        431,
        398
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 156,
      "reorder_level": 60,
      "trend_7d": [
        133,
        159,
        178,
        163,
        151,
        168,
        156
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 355,
      "reorder_level": 80,
      "trend_7d": [
        310,
        408,
        374,
        373,
        350,
        378,
        355
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 275,
      "reorder_level": 60,
      "trend_7d": [
        258,
        256,
        276,
        294,
        255,
        306,
        275
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 325,
      "reorder_level": 60,
      "trend_7d": [
        302,
        365,
        323,
        334,
        299,
        357,
        325
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 385,
      "reorder_level": 60,
      "trend_7d": [
        382,
        420,
        367,
        425,
        330,
        451,
        385
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 182,
      "reorder_level": 60,
      "trend_7d": [
        214,
        156,
        188,
        186,
        177,
        198,
        182
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 331,
      "reorder_level": 60,
      "trend_7d": [
        300,
        341,
        348,
        382,
        380,
        372,
        331
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 129,
      "reorder_level": 60,
      "trend_7d": [
        132,
        131,
        135,
        146,
        116,
        132,
        129
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 358,
      "reorder_level": 60,
      "trend_7d": [
        371,
        335,
        380,
        350,
        373,
        398,
        358
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 269,
      "reorder_level": 60,
      "trend_7d": [
        289,
        283,
        276,
        316,
        275,
        274,
        269
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 291,
      "reorder_level": 80,
      "trend_7d": [
        283,
        274,
        295,
        248,
        293,
        285,
        291
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 432,
      "reorder_level": 60,
      "trend_7d": [
        448,
        489,
        505,
        389,
        436,
        473,
        432
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 232,
      "reorder_level": 60,
      "trend_7d": [
        224,
        259,
        235,
        215,
        201,
        269,
        232
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 52,
      "reorder_level": 80,
      "trend_7d": [
        44,
        56,
        52,
        57,
        45,
        49,
        52
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 343,
      "reorder_level": 80,
      "trend_7d": [
        322,
        359,
        394,
        297,
        396,
        379,
        343
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 21,
      "reorder_level": 80,
      "trend_7d": [
        18,
        23,
        20,
        22,
        19,
        20,
        21
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-031",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        5,
        4,
        4,
        5,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-032",
      "qty_packs": 504,
      "reorder_level": 80,
      "trend_7d": [
        442,
        581,
        537,
        516,
        582,
        558,
        504
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-033",
      "qty_packs": 50,
      "reorder_level": 60,
      "trend_7d": [
        54,
        50,
        52,
        51,
        56,
        46,
        50
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-034",
      "qty_packs": 141,
      "reorder_level": 60,
      "trend_7d": [
        140,
        159,
        120,
        127,
        152,
        131,
        141
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-035",
      "qty_packs": 182,
      "reorder_level": 60,
      "trend_7d": [
        157,
        182,
        210,
        197,
        182,
        184,
        182
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-036",
      "qty_packs": 468,
      "reorder_level": 60,
      "trend_7d": [
        402,
        547,
        398,
        463,
        551,
        469,
        468
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-037",
      "qty_packs": 348,
      "reorder_level": 60,
      "trend_7d": [
        357,
        333,
        386,
        386,
        358,
        349,
        348
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-038",
      "qty_packs": 467,
      "reorder_level": 60,
      "trend_7d": [
        529,
        473,
        468,
        548,
        482,
        460,
        467
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-039",
      "qty_packs": 155,
      "reorder_level": 60,
      "trend_7d": [
        139,
        153,
        146,
        151,
        140,
        142,
        155
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-040",
      "qty_packs": 300,
      "reorder_level": 60,
      "trend_7d": [
        347,
        310,
        283,
        263,
        336,
        301,
        300
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-041",
      "qty_packs": 122,
      "reorder_level": 60,
      "trend_7d": [
        128,
        110,
        133,
        137,
        124,
        137,
        122
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-042",
      "qty_packs": 422,
      "reorder_level": 60,
      "trend_7d": [
        422,
        432,
        369,
        446,
        425,
        457,
        422
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-043",
      "qty_packs": 306,
      "reorder_level": 60,
      "trend_7d": [
        328,
        320,
        281,
        281,
        354,
        279,
        306
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-044",
      "qty_packs": 220,
      "reorder_level": 60,
      "trend_7d": [
        206,
        252,
        232,
        229,
        219,
        192,
        220
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-045",
      "qty_packs": 139,
      "reorder_level": 60,
      "trend_7d": [
        147,
        125,
        127,
        148,
        134,
        159,
        139
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-046",
      "qty_packs": 269,
      "reorder_level": 60,
      "trend_7d": [
        264,
        261,
        276,
        263,
        310,
        283,
        269
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-047",
      "qty_packs": 55,
      "reorder_level": 80,
      "trend_7d": [
        46,
        53,
        50,
        51,
        54,
        60,
        55
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-048",
      "qty_packs": 571,
      "reorder_level": 80,
      "trend_7d": [
        650,
        495,
        488,
        500,
        639,
        567,
        571
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-049",
      "qty_packs": 425,
      "reorder_level": 80,
      "trend_7d": [
        408,
        470,
        363,
        424,
        437,
        374,
        425
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-050",
      "qty_packs": 592,
      "reorder_level": 80,
      "trend_7d": [
        601,
        562,
        548,
        585,
        603,
        673,
        592
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 81,
      "reorder_level": 30,
      "trend_7d": [
        80,
        82,
        80,
        81,
        70,
        72,
        81
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 186,
      "reorder_level": 40,
      "trend_7d": [
        170,
        186,
        186,
        206,
        161,
        188,
        186
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 68,
      "reorder_level": 30,
      "trend_7d": [
        69,
        76,
        59,
        74,
        70,
        60,
        68
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 22,
      "reorder_level": 30,
      "trend_7d": [
        24,
        24,
        22,
        25,
        25,
        19,
        22
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 114,
      "reorder_level": 30,
      "trend_7d": [
        103,
        119,
        119,
        116,
        115,
        104,
        114
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 175,
      "reorder_level": 40,
      "trend_7d": [
        197,
        152,
        200,
        205,
        164,
        179,
        175
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 116,
      "reorder_level": 30,
      "trend_7d": [
        101,
        112,
        115,
        136,
        124,
        110,
        116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 12,
      "reorder_level": 30,
      "trend_7d": [
        11,
        14,
        10,
        11,
        12,
        10,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 22,
      "reorder_level": 30,
      "trend_7d": [
        24,
        19,
        20,
        23,
        19,
        23,
        22
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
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
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 90,
      "reorder_level": 30,
      "trend_7d": [
        90,
        104,
        79,
        100,
        79,
        77,
        90
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 149,
      "reorder_level": 30,
      "trend_7d": [
        172,
        152,
        132,
        135,
        128,
        143,
        149
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 106,
      "reorder_level": 30,
      "trend_7d": [
        107,
        92,
        106,
        103,
        123,
        115,
        106
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 65,
      "reorder_level": 30,
      "trend_7d": [
        70,
        70,
        59,
        64,
        64,
        63,
        65
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 94,
      "reorder_level": 40,
      "trend_7d": [
        110,
        100,
        109,
        105,
        88,
        104,
        94
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 129,
      "reorder_level": 30,
      "trend_7d": [
        138,
        129,
        125,
        112,
        149,
        148,
        129
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 58,
      "reorder_level": 30,
      "trend_7d": [
        59,
        62,
        53,
        51,
        67,
        50,
        58
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 52,
      "reorder_level": 30,
      "trend_7d": [
        51,
        59,
        53,
        45,
        53,
        59,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-020",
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
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 132,
      "reorder_level": 30,
      "trend_7d": [
        119,
        113,
        121,
        112,
        137,
        154,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 62,
      "reorder_level": 30,
      "trend_7d": [
        63,
        60,
        68,
        64,
        59,
        60,
        62
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 21,
      "reorder_level": 30,
      "trend_7d": [
        23,
        23,
        19,
        18,
        19,
        18,
        21
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 175,
      "reorder_level": 40,
      "trend_7d": [
        200,
        206,
        167,
        194,
        198,
        204,
        175
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 53,
      "reorder_level": 30,
      "trend_7d": [
        58,
        59,
        52,
        59,
        46,
        61,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 85,
      "reorder_level": 30,
      "trend_7d": [
        87,
        99,
        78,
        85,
        99,
        76,
        85
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 183,
      "reorder_level": 40,
      "trend_7d": [
        198,
        183,
        211,
        210,
        185,
        180,
        183
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 146,
      "reorder_level": 40,
      "trend_7d": [
        167,
        150,
        148,
        134,
        148,
        129,
        146
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 130,
      "reorder_level": 40,
      "trend_7d": [
        125,
        142,
        133,
        112,
        126,
        123,
        130
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 44,
      "reorder_level": 30,
      "trend_7d": [
        48,
        43,
        47,
        39,
        48,
        41,
        44
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 19,
      "reorder_level": 40,
      "trend_7d": [
        16,
        21,
        20,
        16,
        17,
        22,
        19
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 17,
      "reorder_level": 30,
      "trend_7d": [
        19,
        14,
        14,
        15,
        18,
        16,
        17
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 101,
      "reorder_level": 30,
      "trend_7d": [
        94,
        103,
        91,
        96,
        96,
        115,
        101
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-035",
      "qty_packs": 61,
      "reorder_level": 30,
      "trend_7d": [
        59,
        58,
        67,
        57,
        61,
        71,
        61
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 46,
      "reorder_level": 30,
      "trend_7d": [
        51,
        46,
        45,
        40,
        45,
        41,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 103,
      "reorder_level": 30,
      "trend_7d": [
        106,
        101,
        88,
        88,
        88,
        119,
        103
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 46,
      "reorder_level": 30,
      "trend_7d": [
        48,
        49,
        51,
        49,
        42,
        53,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 45,
      "reorder_level": 30,
      "trend_7d": [
        39,
        52,
        50,
        38,
        50,
        52,
        45
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-040",
      "qty_packs": 61,
      "reorder_level": 30,
      "trend_7d": [
        67,
        68,
        64,
        54,
        70,
        59,
        61
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 100,
      "reorder_level": 30,
      "trend_7d": [
        88,
        89,
        112,
        102,
        107,
        85,
        100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 150,
      "reorder_level": 30,
      "trend_7d": [
        154,
        162,
        157,
        175,
        169,
        165,
        150
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 142,
      "reorder_level": 30,
      "trend_7d": [
        134,
        160,
        159,
        144,
        162,
        131,
        142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 150,
      "reorder_level": 30,
      "trend_7d": [
        130,
        164,
        142,
        153,
        151,
        176,
        150
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-045",
      "qty_packs": 73,
      "reorder_level": 30,
      "trend_7d": [
        84,
        71,
        74,
        64,
        77,
        62,
        73
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 150,
      "reorder_level": 30,
      "trend_7d": [
        162,
        139,
        137,
        173,
        151,
        136,
        150
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 144,
      "reorder_level": 40,
      "trend_7d": [
        161,
        165,
        129,
        160,
        147,
        127,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 90,
      "reorder_level": 40,
      "trend_7d": [
        102,
        88,
        94,
        76,
        103,
        86,
        90
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-050",
      "qty_packs": 74,
      "reorder_level": 40,
      "trend_7d": [
        80,
        71,
        76,
        69,
        78,
        68,
        74
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 517,
      "reorder_level": 100,
      "trend_7d": [
        458,
        583,
        549,
        568,
        537,
        492,
        517
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 1022,
      "reorder_level": 150,
      "trend_7d": [
        1150,
        997,
        933,
        918,
        1154,
        1166,
        1022
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 602,
      "reorder_level": 100,
      "trend_7d": [
        651,
        543,
        537,
        653,
        594,
        687,
        602
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 952,
      "reorder_level": 100,
      "trend_7d": [
        867,
        1021,
        907,
        889,
        907,
        1094,
        952
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 780,
      "reorder_level": 100,
      "trend_7d": [
        733,
        873,
        779,
        903,
        719,
        775,
        780
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 993,
      "reorder_level": 150,
      "trend_7d": [
        1046,
        930,
        1090,
        1040,
        1039,
        895,
        993
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 473,
      "reorder_level": 100,
      "trend_7d": [
        403,
        487,
        468,
        511,
        457,
        427,
        473
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 922,
      "reorder_level": 100,
      "trend_7d": [
        917,
        1084,
        816,
        810,
        826,
        877,
        922
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 518,
      "reorder_level": 100,
      "trend_7d": [
        591,
        493,
        516,
        523,
        523,
        446,
        518
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 885,
      "reorder_level": 100,
      "trend_7d": [
        825,
        906,
        987,
        928,
        840,
        911,
        885
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 541,
      "reorder_level": 100,
      "trend_7d": [
        527,
        618,
        574,
        625,
        555,
        561,
        541
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 84,
      "reorder_level": 100,
      "trend_7d": [
        87,
        85,
        75,
        78,
        95,
        92,
        84
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 305,
      "reorder_level": 100,
      "trend_7d": [
        358,
        304,
        283,
        296,
        297,
        274,
        305
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 761,
      "reorder_level": 100,
      "trend_7d": [
        729,
        865,
        811,
        697,
        677,
        837,
        761
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 987,
      "reorder_level": 100,
      "trend_7d": [
        925,
        1062,
        985,
        1137,
        1094,
        1026,
        987
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 615,
      "reorder_level": 150,
      "trend_7d": [
        670,
        543,
        692,
        652,
        537,
        605,
        615
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 764,
      "reorder_level": 100,
      "trend_7d": [
        738,
        721,
        887,
        750,
        795,
        879,
        764
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 658,
      "reorder_level": 100,
      "trend_7d": [
        635,
        672,
        637,
        766,
        614,
        731,
        658
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 762,
      "reorder_level": 100,
      "trend_7d": [
        701,
        728,
        680,
        863,
        791,
        685,
        762
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 771,
      "reorder_level": 100,
      "trend_7d": [
        802,
        806,
        711,
        839,
        762,
        880,
        771
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 1098,
      "reorder_level": 100,
      "trend_7d": [
        1219,
        1136,
        1249,
        1213,
        1062,
        1171,
        1098
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 1052,
      "reorder_level": 100,
      "trend_7d": [
        1018,
        1063,
        907,
        1170,
        996,
        943,
        1052
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 911,
      "reorder_level": 100,
      "trend_7d": [
        852,
        822,
        789,
        987,
        921,
        928,
        911
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 28,
      "reorder_level": 100,
      "trend_7d": [
        24,
        32,
        29,
        26,
        24,
        27,
        28
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 83,
      "reorder_level": 150,
      "trend_7d": [
        93,
        86,
        84,
        80,
        71,
        88,
        83
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 1073,
      "reorder_level": 100,
      "trend_7d": [
        1197,
        972,
        1012,
        949,
        1263,
        1151,
        1073
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 564,
      "reorder_level": 100,
      "trend_7d": [
        520,
        518,
        652,
        586,
        529,
        608,
        564
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 116,
      "reorder_level": 150,
      "trend_7d": [
        113,
        118,
        127,
        114,
        119,
        112,
        116
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 692,
      "reorder_level": 150,
      "trend_7d": [
        624,
        687,
        618,
        790,
        598,
        778,
        692
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 921,
      "reorder_level": 150,
      "trend_7d": [
        970,
        1042,
        1043,
        1010,
        926,
        1066,
        921
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 1122,
      "reorder_level": 100,
      "trend_7d": [
        1055,
        990,
        1104,
        967,
        1096,
        1097,
        1122
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 483,
      "reorder_level": 150,
      "trend_7d": [
        419,
        450,
        511,
        554,
        425,
        533,
        483
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 332,
      "reorder_level": 100,
      "trend_7d": [
        321,
        288,
        339,
        334,
        357,
        310,
        332
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 551,
      "reorder_level": 100,
      "trend_7d": [
        541,
        512,
        626,
        559,
        555,
        638,
        551
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 449,
      "reorder_level": 100,
      "trend_7d": [
        450,
        461,
        396,
        411,
        467,
        424,
        449
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 768,
      "reorder_level": 100,
      "trend_7d": [
        881,
        820,
        688,
        864,
        661,
        867,
        768
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        4,
        5,
        5,
        5,
        4,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 717,
      "reorder_level": 100,
      "trend_7d": [
        753,
        793,
        794,
        738,
        827,
        742,
        717
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 628,
      "reorder_level": 100,
      "trend_7d": [
        652,
        651,
        613,
        604,
        554,
        581,
        628
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 340,
      "reorder_level": 100,
      "trend_7d": [
        354,
        313,
        324,
        398,
        352,
        374,
        340
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 1098,
      "reorder_level": 100,
      "trend_7d": [
        1069,
        1078,
        1179,
        1159,
        1090,
        1169,
        1098
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 663,
      "reorder_level": 100,
      "trend_7d": [
        738,
        593,
        689,
        567,
        603,
        739,
        663
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-043",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        5,
        5,
        5,
        4,
        5,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-044",
      "qty_packs": 1009,
      "reorder_level": 100,
      "trend_7d": [
        1188,
        954,
        953,
        906,
        953,
        913,
        1009
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 77,
      "reorder_level": 100,
      "trend_7d": [
        87,
        73,
        72,
        75,
        72,
        87,
        77
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 646,
      "reorder_level": 100,
      "trend_7d": [
        618,
        556,
        574,
        740,
        641,
        739,
        646
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 558,
      "reorder_level": 150,
      "trend_7d": [
        529,
        574,
        560,
        609,
        585,
        487,
        558
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 1392,
      "reorder_level": 150,
      "trend_7d": [
        1187,
        1559,
        1631,
        1481,
        1509,
        1212,
        1392
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 1418,
      "reorder_level": 150,
      "trend_7d": [
        1310,
        1436,
        1359,
        1396,
        1345,
        1519,
        1418
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 988,
      "reorder_level": 150,
      "trend_7d": [
        841,
        1116,
        1048,
        965,
        1112,
        1061,
        988
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 270,
      "reorder_level": 60,
      "trend_7d": [
        291,
        251,
        282,
        266,
        269,
        262,
        270
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 396,
      "reorder_level": 80,
      "trend_7d": [
        449,
        431,
        386,
        431,
        438,
        447,
        396
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 327,
      "reorder_level": 60,
      "trend_7d": [
        299,
        318,
        354,
        355,
        366,
        307,
        327
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 138,
      "reorder_level": 60,
      "trend_7d": [
        146,
        157,
        146,
        154,
        117,
        126,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 403,
      "reorder_level": 60,
      "trend_7d": [
        466,
        402,
        355,
        385,
        414,
        437,
        403
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 550,
      "reorder_level": 80,
      "trend_7d": [
        517,
        473,
        508,
        495,
        637,
        544,
        550
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 299,
      "reorder_level": 60,
      "trend_7d": [
        339,
        263,
        319,
        350,
        296,
        295,
        299
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 30,
      "reorder_level": 60,
      "trend_7d": [
        35,
        25,
        26,
        30,
        35,
        34,
        30
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 278,
      "reorder_level": 60,
      "trend_7d": [
        310,
        257,
        277,
        305,
        248,
        245,
        278
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 121,
      "reorder_level": 60,
      "trend_7d": [
        106,
        103,
        112,
        129,
        108,
        116,
        121
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 397,
      "reorder_level": 60,
      "trend_7d": [
        468,
        419,
        445,
        387,
        395,
        432,
        397
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 191,
      "reorder_level": 60,
      "trend_7d": [
        218,
        190,
        166,
        212,
        165,
        175,
        191
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 20,
      "reorder_level": 60,
      "trend_7d": [
        21,
        22,
        18,
        21,
        20,
        22,
        20
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 55,
      "reorder_level": 60,
      "trend_7d": [
        48,
        48,
        51,
        56,
        54,
        60,
        55
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 24,
      "reorder_level": 60,
      "trend_7d": [
        23,
        21,
        22,
        25,
        24,
        22,
        24
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 0,
      "reorder_level": 80,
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
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 182,
      "reorder_level": 60,
      "trend_7d": [
        186,
        158,
        177,
        198,
        192,
        164,
        182
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 301,
      "reorder_level": 60,
      "trend_7d": [
        268,
        336,
        256,
        267,
        277,
        339,
        301
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 15,
      "reorder_level": 60,
      "trend_7d": [
        17,
        14,
        17,
        17,
        13,
        12,
        15
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 328,
      "reorder_level": 60,
      "trend_7d": [
        359,
        325,
        374,
        282,
        361,
        288,
        328
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 126,
      "reorder_level": 60,
      "trend_7d": [
        127,
        120,
        136,
        147,
        132,
        127,
        126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 187,
      "reorder_level": 60,
      "trend_7d": [
        187,
        200,
        199,
        192,
        159,
        166,
        187
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 353,
      "reorder_level": 60,
      "trend_7d": [
        302,
        367,
        393,
        404,
        368,
        374,
        353
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 14,
      "reorder_level": 60,
      "trend_7d": [
        16,
        12,
        15,
        16,
        14,
        16,
        14
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 246,
      "reorder_level": 80,
      "trend_7d": [
        287,
        226,
        211,
        215,
        247,
        270,
        246
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 202,
      "reorder_level": 60,
      "trend_7d": [
        216,
        178,
        198,
        211,
        221,
        202,
        202
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 302,
      "reorder_level": 60,
      "trend_7d": [
        292,
        262,
        330,
        298,
        267,
        335,
        302
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 569,
      "reorder_level": 80,
      "trend_7d": [
        505,
        669,
        557,
        545,
        542,
        504,
        569
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 19,
      "reorder_level": 80,
      "trend_7d": [
        20,
        16,
        20,
        16,
        21,
        17,
        19
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 30,
      "reorder_level": 80,
      "trend_7d": [
        33,
        31,
        27,
        32,
        33,
        29,
        30
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-031",
      "qty_packs": 17,
      "reorder_level": 60,
      "trend_7d": [
        15,
        14,
        15,
        17,
        14,
        18,
        17
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-032",
      "qty_packs": 579,
      "reorder_level": 80,
      "trend_7d": [
        513,
        659,
        523,
        560,
        534,
        604,
        579
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-033",
      "qty_packs": 396,
      "reorder_level": 60,
      "trend_7d": [
        367,
        374,
        404,
        357,
        446,
        365,
        396
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-034",
      "qty_packs": 358,
      "reorder_level": 60,
      "trend_7d": [
        364,
        414,
        360,
        343,
        375,
        327,
        358
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-035",
      "qty_packs": 345,
      "reorder_level": 60,
      "trend_7d": [
        356,
        324,
        388,
        372,
        352,
        368,
        345
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-036",
      "qty_packs": 137,
      "reorder_level": 60,
      "trend_7d": [
        134,
        148,
        118,
        151,
        123,
        134,
        137
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-037",
      "qty_packs": 324,
      "reorder_level": 60,
      "trend_7d": [
        320,
        317,
        377,
        323,
        279,
        374,
        324
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-038",
      "qty_packs": 131,
      "reorder_level": 60,
      "trend_7d": [
        115,
        146,
        151,
        143,
        125,
        113,
        131
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-039",
      "qty_packs": 367,
      "reorder_level": 60,
      "trend_7d": [
        327,
        406,
        373,
        380,
        394,
        323,
        367
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-040",
      "qty_packs": 240,
      "reorder_level": 60,
      "trend_7d": [
        264,
        257,
        225,
        236,
        230,
        242,
        240
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-041",
      "qty_packs": 309,
      "reorder_level": 60,
      "trend_7d": [
        321,
        310,
        314,
        297,
        303,
        278,
        309
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-042",
      "qty_packs": 479,
      "reorder_level": 60,
      "trend_7d": [
        473,
        504,
        529,
        497,
        439,
        517,
        479
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-043",
      "qty_packs": 355,
      "reorder_level": 60,
      "trend_7d": [
        330,
        360,
        309,
        322,
        306,
        301,
        355
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-044",
      "qty_packs": 293,
      "reorder_level": 60,
      "trend_7d": [
        324,
        256,
        327,
        310,
        297,
        299,
        293
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-045",
      "qty_packs": 339,
      "reorder_level": 60,
      "trend_7d": [
        315,
        386,
        310,
        305,
        315,
        376,
        339
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-046",
      "qty_packs": 248,
      "reorder_level": 60,
      "trend_7d": [
        231,
        227,
        230,
        283,
        225,
        279,
        248
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-047",
      "qty_packs": 195,
      "reorder_level": 80,
      "trend_7d": [
        211,
        207,
        218,
        202,
        179,
        218,
        195
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-048",
      "qty_packs": 42,
      "reorder_level": 80,
      "trend_7d": [
        40,
        37,
        40,
        45,
        38,
        36,
        42
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-049",
      "qty_packs": 444,
      "reorder_level": 80,
      "trend_7d": [
        412,
        503,
        438,
        423,
        398,
        443,
        444
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-050",
      "qty_packs": 613,
      "reorder_level": 80,
      "trend_7d": [
        658,
        710,
        586,
        566,
        604,
        704,
        613
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 118,
      "reorder_level": 30,
      "trend_7d": [
        101,
        101,
        123,
        133,
        135,
        128,
        118
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 140,
      "reorder_level": 40,
      "trend_7d": [
        150,
        130,
        125,
        155,
        149,
        149,
        140
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 105,
      "reorder_level": 30,
      "trend_7d": [
        94,
        94,
        105,
        101,
        105,
        91,
        105
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 70,
      "reorder_level": 30,
      "trend_7d": [
        77,
        74,
        69,
        70,
        72,
        78,
        70
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 134,
      "reorder_level": 30,
      "trend_7d": [
        150,
        154,
        133,
        146,
        147,
        119,
        134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 0,
      "reorder_level": 40,
      "trend_7d": [
        5,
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
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 20,
      "reorder_level": 30,
      "trend_7d": [
        18,
        22,
        17,
        19,
        19,
        20,
        20
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 7,
      "reorder_level": 30,
      "trend_7d": [
        6,
        7,
        7,
        6,
        6,
        7,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 60,
      "reorder_level": 30,
      "trend_7d": [
        63,
        62,
        60,
        61,
        69,
        53,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 24,
      "reorder_level": 30,
      "trend_7d": [
        27,
        27,
        24,
        21,
        22,
        27,
        24
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 11,
      "reorder_level": 30,
      "trend_7d": [
        12,
        9,
        12,
        11,
        9,
        11,
        11
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 85,
      "reorder_level": 30,
      "trend_7d": [
        75,
        80,
        90,
        81,
        87,
        88,
        85
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 68,
      "reorder_level": 30,
      "trend_7d": [
        71,
        64,
        65,
        68,
        76,
        79,
        68
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 71,
      "reorder_level": 30,
      "trend_7d": [
        66,
        66,
        61,
        64,
        69,
        63,
        71
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 41,
      "reorder_level": 30,
      "trend_7d": [
        41,
        44,
        46,
        41,
        39,
        45,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 12,
      "reorder_level": 40,
      "trend_7d": [
        11,
        11,
        13,
        13,
        12,
        12,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 81,
      "reorder_level": 30,
      "trend_7d": [
        93,
        74,
        93,
        89,
        90,
        82,
        81
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 76,
      "reorder_level": 30,
      "trend_7d": [
        65,
        82,
        65,
        69,
        89,
        85,
        76
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 72,
      "reorder_level": 30,
      "trend_7d": [
        63,
        76,
        82,
        74,
        75,
        66,
        72
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 44,
      "reorder_level": 30,
      "trend_7d": [
        50,
        39,
        45,
        39,
        45,
        50,
        44
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 85,
      "reorder_level": 30,
      "trend_7d": [
        73,
        73,
        89,
        90,
        92,
        76,
        85
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 72,
      "reorder_level": 30,
      "trend_7d": [
        84,
        84,
        81,
        70,
        68,
        80,
        72
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 96,
      "reorder_level": 30,
      "trend_7d": [
        96,
        84,
        82,
        98,
        108,
        94,
        96
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 55,
      "reorder_level": 30,
      "trend_7d": [
        59,
        47,
        50,
        52,
        52,
        58,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 130,
      "reorder_level": 40,
      "trend_7d": [
        119,
        119,
        142,
        126,
        145,
        127,
        130
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 127,
      "reorder_level": 30,
      "trend_7d": [
        125,
        138,
        149,
        149,
        109,
        114,
        127
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
        4,
        5,
        4,
        4,
        5,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 154,
      "reorder_level": 40,
      "trend_7d": [
        176,
        155,
        175,
        136,
        161,
        147,
        154
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 148,
      "reorder_level": 40,
      "trend_7d": [
        152,
        172,
        143,
        153,
        142,
        137,
        148
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 162,
      "reorder_level": 40,
      "trend_7d": [
        170,
        145,
        184,
        170,
        140,
        176,
        162
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 21,
      "reorder_level": 30,
      "trend_7d": [
        23,
        21,
        19,
        23,
        19,
        23,
        21
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 160,
      "reorder_level": 40,
      "trend_7d": [
        168,
        172,
        176,
        187,
        174,
        138,
        160
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 74,
      "reorder_level": 30,
      "trend_7d": [
        68,
        67,
        83,
        74,
        68,
        74,
        74
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 48,
      "reorder_level": 30,
      "trend_7d": [
        54,
        50,
        47,
        45,
        50,
        45,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-035",
      "qty_packs": 84,
      "reorder_level": 30,
      "trend_7d": [
        86,
        73,
        79,
        89,
        86,
        86,
        84
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 41,
      "reorder_level": 30,
      "trend_7d": [
        37,
        47,
        48,
        43,
        45,
        39,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 127,
      "reorder_level": 30,
      "trend_7d": [
        148,
        146,
        112,
        146,
        149,
        128,
        127
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 57,
      "reorder_level": 30,
      "trend_7d": [
        56,
        62,
        56,
        53,
        57,
        57,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 100,
      "reorder_level": 30,
      "trend_7d": [
        86,
        115,
        88,
        87,
        116,
        109,
        100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-040",
      "qty_packs": 115,
      "reorder_level": 30,
      "trend_7d": [
        107,
        101,
        98,
        111,
        125,
        132,
        115
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 72,
      "reorder_level": 30,
      "trend_7d": [
        81,
        76,
        84,
        80,
        73,
        63,
        72
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 6,
      "reorder_level": 30,
      "trend_7d": [
        5,
        5,
        6,
        5,
        6,
        5,
        6
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 103,
      "reorder_level": 30,
      "trend_7d": [
        110,
        93,
        108,
        88,
        106,
        120,
        103
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 109,
      "reorder_level": 30,
      "trend_7d": [
        98,
        116,
        123,
        126,
        126,
        100,
        109
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-045",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 139,
      "reorder_level": 30,
      "trend_7d": [
        140,
        120,
        161,
        156,
        163,
        123,
        139
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 0,
      "reorder_level": 40,
      "trend_7d": [
        5,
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
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 103,
      "reorder_level": 40,
      "trend_7d": [
        107,
        109,
        87,
        120,
        107,
        109,
        103
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 152,
      "reorder_level": 40,
      "trend_7d": [
        137,
        137,
        143,
        150,
        137,
        169,
        152
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-050",
      "qty_packs": 97,
      "reorder_level": 40,
      "trend_7d": [
        93,
        112,
        93,
        92,
        102,
        87,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 514,
      "reorder_level": 100,
      "trend_7d": [
        449,
        597,
        569,
        556,
        553,
        591,
        514
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 641,
      "reorder_level": 150,
      "trend_7d": [
        566,
        730,
        741,
        595,
        693,
        659,
        641
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 506,
      "reorder_level": 100,
      "trend_7d": [
        533,
        433,
        547,
        461,
        577,
        432,
        506
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 963,
      "reorder_level": 100,
      "trend_7d": [
        1079,
        859,
        900,
        937,
        978,
        1072,
        963
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 914,
      "reorder_level": 100,
      "trend_7d": [
        916,
        868,
        955,
        1070,
        1043,
        879,
        914
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 940,
      "reorder_level": 150,
      "trend_7d": [
        904,
        1058,
        1090,
        826,
        893,
        817,
        940
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 858,
      "reorder_level": 100,
      "trend_7d": [
        942,
        734,
        842,
        773,
        915,
        965,
        858
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 29,
      "reorder_level": 100,
      "trend_7d": [
        27,
        27,
        30,
        25,
        26,
        26,
        29
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 959,
      "reorder_level": 100,
      "trend_7d": [
        968,
        1130,
        840,
        994,
        855,
        1017,
        959
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 916,
      "reorder_level": 100,
      "trend_7d": [
        913,
        935,
        968,
        1067,
        1030,
        857,
        916
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 721,
      "reorder_level": 100,
      "trend_7d": [
        645,
        773,
        817,
        830,
        787,
        821,
        721
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 959,
      "reorder_level": 100,
      "trend_7d": [
        926,
        1103,
        1124,
        1024,
        907,
        908,
        959
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 861,
      "reorder_level": 100,
      "trend_7d": [
        794,
        733,
        957,
        948,
        911,
        748,
        861
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 1167,
      "reorder_level": 100,
      "trend_7d": [
        1266,
        1177,
        1156,
        1334,
        1335,
        1233,
        1167
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 73,
      "reorder_level": 100,
      "trend_7d": [
        74,
        63,
        66,
        72,
        77,
        73,
        73
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 534,
      "reorder_level": 150,
      "trend_7d": [
        553,
        607,
        508,
        586,
        570,
        463,
        534
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 576,
      "reorder_level": 100,
      "trend_7d": [
        613,
        521,
        607,
        525,
        542,
        609,
        576
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 823,
      "reorder_level": 100,
      "trend_7d": [
        834,
        869,
        844,
        919,
        898,
        800,
        823
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 974,
      "reorder_level": 100,
      "trend_7d": [
        1129,
        1096,
        1020,
        952,
        1129,
        852,
        974
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 921,
      "reorder_level": 100,
      "trend_7d": [
        1072,
        944,
        960,
        910,
        788,
        1038,
        921
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 41,
      "reorder_level": 100,
      "trend_7d": [
        35,
        46,
        40,
        43,
        44,
        36,
        41
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 42,
      "reorder_level": 100,
      "trend_7d": [
        38,
        39,
        40,
        39,
        42,
        44,
        42
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 54,
      "reorder_level": 100,
      "trend_7d": [
        61,
        51,
        62,
        63,
        46,
        54,
        54
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 484,
      "reorder_level": 100,
      "trend_7d": [
        447,
        561,
        456,
        553,
        495,
        443,
        484
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 846,
      "reorder_level": 150,
      "trend_7d": [
        759,
        747,
        980,
        965,
        834,
        885,
        846
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 315,
      "reorder_level": 100,
      "trend_7d": [
        303,
        328,
        288,
        320,
        274,
        286,
        315
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 906,
      "reorder_level": 100,
      "trend_7d": [
        1041,
        861,
        999,
        926,
        844,
        846,
        906
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 950,
      "reorder_level": 150,
      "trend_7d": [
        1115,
        1031,
        912,
        892,
        1077,
        993,
        950
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 106,
      "reorder_level": 150,
      "trend_7d": [
        94,
        112,
        106,
        92,
        91,
        100,
        106
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 471,
      "reorder_level": 150,
      "trend_7d": [
        506,
        496,
        441,
        545,
        460,
        542,
        471
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 345,
      "reorder_level": 100,
      "trend_7d": [
        294,
        376,
        318,
        305,
        379,
        359,
        345
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 542,
      "reorder_level": 150,
      "trend_7d": [
        565,
        635,
        621,
        633,
        549,
        595,
        542
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 955,
      "reorder_level": 100,
      "trend_7d": [
        981,
        1093,
        832,
        1078,
        941,
        1014,
        955
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 628,
      "reorder_level": 100,
      "trend_7d": [
        699,
        652,
        660,
        556,
        716,
        734,
        628
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 503,
      "reorder_level": 100,
      "trend_7d": [
        447,
        496,
        513,
        506,
        452,
        476,
        503
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 694,
      "reorder_level": 100,
      "trend_7d": [
        676,
        715,
        798,
        602,
        717,
        669,
        694
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 1070,
      "reorder_level": 100,
      "trend_7d": [
        1099,
        1178,
        1177,
        1176,
        915,
        1041,
        1070
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 767,
      "reorder_level": 100,
      "trend_7d": [
        765,
        770,
        677,
        729,
        868,
        677,
        767
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 1133,
      "reorder_level": 100,
      "trend_7d": [
        1192,
        1118,
        1222,
        1135,
        1237,
        1290,
        1133
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 956,
      "reorder_level": 100,
      "trend_7d": [
        840,
        1021,
        892,
        992,
        820,
        880,
        956
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 702,
      "reorder_level": 100,
      "trend_7d": [
        603,
        726,
        814,
        750,
        627,
        771,
        702
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 575,
      "reorder_level": 100,
      "trend_7d": [
        607,
        642,
        540,
        573,
        609,
        627,
        575
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-043",
      "qty_packs": 1090,
      "reorder_level": 100,
      "trend_7d": [
        962,
        968,
        1162,
        976,
        1169,
        1133,
        1090
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-044",
      "qty_packs": 1138,
      "reorder_level": 100,
      "trend_7d": [
        976,
        1146,
        1066,
        1067,
        1289,
        1084,
        1138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 1043,
      "reorder_level": 100,
      "trend_7d": [
        1099,
        1199,
        989,
        1126,
        1165,
        1053,
        1043
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 983,
      "reorder_level": 100,
      "trend_7d": [
        890,
        849,
        1099,
        858,
        989,
        1154,
        983
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 1799,
      "reorder_level": 150,
      "trend_7d": [
        1825,
        1537,
        1740,
        1751,
        2071,
        1533,
        1799
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 1314,
      "reorder_level": 150,
      "trend_7d": [
        1392,
        1181,
        1318,
        1251,
        1228,
        1451,
        1314
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 1791,
      "reorder_level": 150,
      "trend_7d": [
        1862,
        1597,
        1682,
        1853,
        1526,
        1727,
        1791
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 0,
      "reorder_level": 150,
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
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 329,
      "reorder_level": 60,
      "trend_7d": [
        347,
        306,
        309,
        300,
        280,
        375,
        329
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 325,
      "reorder_level": 80,
      "trend_7d": [
        304,
        341,
        314,
        348,
        281,
        308,
        325
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 140,
      "reorder_level": 60,
      "trend_7d": [
        119,
        127,
        121,
        157,
        144,
        155,
        140
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 23,
      "reorder_level": 60,
      "trend_7d": [
        26,
        25,
        23,
        26,
        23,
        24,
        23
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 372,
      "reorder_level": 60,
      "trend_7d": [
        437,
        355,
        353,
        408,
        345,
        409,
        372
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 539,
      "reorder_level": 80,
      "trend_7d": [
        545,
        532,
        549,
        470,
        466,
        554,
        539
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 160,
      "reorder_level": 60,
      "trend_7d": [
        139,
        149,
        188,
        138,
        176,
        154,
        160
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 146,
      "reorder_level": 60,
      "trend_7d": [
        126,
        153,
        146,
        143,
        168,
        137,
        146
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 39,
      "reorder_level": 60,
      "trend_7d": [
        42,
        45,
        35,
        42,
        33,
        44,
        39
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 339,
      "reorder_level": 60,
      "trend_7d": [
        386,
        320,
        304,
        361,
        329,
        321,
        339
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 182,
      "reorder_level": 60,
      "trend_7d": [
        185,
        178,
        195,
        199,
        177,
        207,
        182
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 377,
      "reorder_level": 60,
      "trend_7d": [
        407,
        380,
        372,
        394,
        332,
        411,
        377
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 134,
      "reorder_level": 60,
      "trend_7d": [
        129,
        157,
        135,
        134,
        150,
        129,
        134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 403,
      "reorder_level": 60,
      "trend_7d": [
        408,
        366,
        375,
        394,
        387,
        351,
        403
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        5,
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
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 54,
      "reorder_level": 80,
      "trend_7d": [
        60,
        62,
        53,
        60,
        48,
        59,
        54
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 315,
      "reorder_level": 60,
      "trend_7d": [
        357,
        351,
        318,
        366,
        346,
        344,
        315
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 426,
      "reorder_level": 60,
      "trend_7d": [
        500,
        440,
        369,
        363,
        467,
        363,
        426
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 259,
      "reorder_level": 60,
      "trend_7d": [
        228,
        230,
        262,
        224,
        261,
        240,
        259
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 456,
      "reorder_level": 60,
      "trend_7d": [
        418,
        514,
        407,
        499,
        423,
        398,
        456
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 437,
      "reorder_level": 60,
      "trend_7d": [
        397,
        390,
        378,
        471,
        485,
        501,
        437
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 177,
      "reorder_level": 60,
      "trend_7d": [
        189,
        184,
        203,
        177,
        196,
        187,
        177
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 47,
      "reorder_level": 60,
      "trend_7d": [
        48,
        49,
        50,
        53,
        45,
        44,
        47
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 204,
      "reorder_level": 60,
      "trend_7d": [
        180,
        194,
        220,
        219,
        205,
        214,
        204
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 59,
      "reorder_level": 80,
      "trend_7d": [
        54,
        60,
        61,
        55,
        55,
        63,
        59
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 457,
      "reorder_level": 60,
      "trend_7d": [
        452,
        416,
        491,
        404,
        497,
        502,
        457
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 187,
      "reorder_level": 60,
      "trend_7d": [
        174,
        204,
        215,
        196,
        168,
        215,
        187
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 255,
      "reorder_level": 80,
      "trend_7d": [
        256,
        287,
        272,
        248,
        267,
        225,
        255
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 323,
      "reorder_level": 80,
      "trend_7d": [
        315,
        338,
        329,
        323,
        296,
        375,
        323
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 0,
      "reorder_level": 80,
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
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-031",
      "qty_packs": 412,
      "reorder_level": 60,
      "trend_7d": [
        411,
        473,
        416,
        401,
        454,
        364,
        412
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-032",
      "qty_packs": 239,
      "reorder_level": 80,
      "trend_7d": [
        279,
        276,
        233,
        264,
        205,
        220,
        239
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-033",
      "qty_packs": 154,
      "reorder_level": 60,
      "trend_7d": [
        132,
        140,
        147,
        161,
        171,
        142,
        154
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-034",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        4,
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
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-035",
      "qty_packs": 311,
      "reorder_level": 60,
      "trend_7d": [
        362,
        319,
        281,
        295,
        335,
        360,
        311
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-036",
      "qty_packs": 429,
      "reorder_level": 60,
      "trend_7d": [
        467,
        374,
        422,
        395,
        433,
        481,
        429
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-037",
      "qty_packs": 262,
      "reorder_level": 60,
      "trend_7d": [
        254,
        249,
        239,
        267,
        231,
        273,
        262
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-038",
      "qty_packs": 219,
      "reorder_level": 60,
      "trend_7d": [
        197,
        210,
        219,
        194,
        242,
        197,
        219
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-039",
      "qty_packs": 290,
      "reorder_level": 60,
      "trend_7d": [
        286,
        287,
        311,
        273,
        331,
        314,
        290
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-040",
      "qty_packs": 419,
      "reorder_level": 60,
      "trend_7d": [
        395,
        469,
        477,
        429,
        436,
        414,
        419
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-041",
      "qty_packs": 444,
      "reorder_level": 60,
      "trend_7d": [
        399,
        488,
        426,
        458,
        523,
        399,
        444
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-042",
      "qty_packs": 145,
      "reorder_level": 60,
      "trend_7d": [
        132,
        131,
        164,
        139,
        148,
        142,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-043",
      "qty_packs": 435,
      "reorder_level": 60,
      "trend_7d": [
        402,
        480,
        403,
        428,
        452,
        374,
        435
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-044",
      "qty_packs": 260,
      "reorder_level": 60,
      "trend_7d": [
        260,
        305,
        293,
        228,
        296,
        273,
        260
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-045",
      "qty_packs": 315,
      "reorder_level": 60,
      "trend_7d": [
        371,
        321,
        280,
        275,
        305,
        311,
        315
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-046",
      "qty_packs": 163,
      "reorder_level": 60,
      "trend_7d": [
        172,
        147,
        177,
        150,
        185,
        143,
        163
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-047",
      "qty_packs": 552,
      "reorder_level": 80,
      "trend_7d": [
        609,
        590,
        482,
        529,
        622,
        537,
        552
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-048",
      "qty_packs": 567,
      "reorder_level": 80,
      "trend_7d": [
        593,
        518,
        504,
        597,
        604,
        631,
        567
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-049",
      "qty_packs": 257,
      "reorder_level": 80,
      "trend_7d": [
        293,
        294,
        242,
        268,
        257,
        285,
        257
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-050",
      "qty_packs": 240,
      "reorder_level": 80,
      "trend_7d": [
        252,
        279,
        226,
        219,
        276,
        266,
        240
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

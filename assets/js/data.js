(function (global) {
  "use strict";

  var CGMSC = global.CGMSC = global.CGMSC || {};

  var FALLBACK_DATA = {
  "meta": {
    "app_name": "CGMSC Medicine Finder",
    "source": "CGMSCL / DPDMIS Live JSON API (dpdmis.in)",
    "last_updated": "2026-12-21T22:26:59+05:30",
    "published_at": "2026-12-21T22:26:59+05:30",
    "total_edl": 50,
    "total_facilities": 36,
    "total_records": 1731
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
      "last_updated_at": "2026-12-21T22:26:59+05:30"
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
      "id": "KOR-CHC-03",
      "district_id": "korba",
      "name_en": "CHC Kartala",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, करतला",
      "type": "CHC",
      "block": "Kartala",
      "distance_km_from_hq": 34,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T10:05:00+05:30"
    },
    {
      "id": "KOR-CHC-04",
      "district_id": "korba",
      "name_en": "CHC Podi Uproda",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, पोड़ी उपरोड़ा",
      "type": "CHC",
      "block": "Podi Uproda",
      "distance_km_from_hq": 52,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T09:45:00+05:30"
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
      "id": "KOR-PHC-03",
      "district_id": "korba",
      "name_en": "PHC Hardibazar",
      "name_hi": "प्राथमिक स्वास्थ्य केंद्र, हरदीबाजार",
      "type": "PHC",
      "block": "Pali",
      "distance_km_from_hq": 26,
      "opd_hours": "09:00–14:00",
      "last_updated_at": "2026-12-16T10:20:00+05:30"
    },
    {
      "id": "KOR-PHC-04",
      "district_id": "korba",
      "name_en": "PHC Balco Nagar",
      "name_hi": "प्राथमिक स्वास्थ्य केंद्र, बालको नगर",
      "type": "PHC",
      "block": "Korba",
      "distance_km_from_hq": 11,
      "opd_hours": "09:00–14:00",
      "last_updated_at": "2026-12-16T11:00:00+05:30"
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
      "last_updated_at": "2026-12-21T22:26:59+05:30"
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
      "id": "RPR-CHC-02",
      "district_id": "raipur",
      "name_en": "CHC Arang",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, आरंग",
      "type": "CHC",
      "block": "Arang",
      "distance_km_from_hq": 36,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T10:30:00+05:30"
    },
    {
      "id": "RPR-CHC-03",
      "district_id": "raipur",
      "name_en": "CHC Tilda-Neora",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, तिल्दा-नेवरा",
      "type": "CHC",
      "block": "Tilda",
      "distance_km_from_hq": 46,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T09:50:00+05:30"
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
      "last_updated_at": "2026-12-21T22:26:59+05:30"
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
      "id": "BSP-CHC-02",
      "district_id": "bilaspur",
      "name_en": "CHC Kota",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, कोटा",
      "type": "CHC",
      "block": "Kota",
      "distance_km_from_hq": 32,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T10:12:00+05:30"
    },
    {
      "id": "BSP-PHC-01",
      "district_id": "bilaspur",
      "name_en": "PHC Ratanpur",
      "name_hi": "प्राथमिक स्वास्थ्य केंद्र, रतनपुर",
      "type": "PHC",
      "block": "Kota",
      "distance_km_from_hq": 25,
      "opd_hours": "09:00–14:00",
      "last_updated_at": "2026-12-16T09:40:00+05:30"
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
      "last_updated_at": "2026-12-21T22:26:59+05:30"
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
      "id": "DRG-CHC-02",
      "district_id": "durg",
      "name_en": "CHC Dhamdha",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, धमधा",
      "type": "CHC",
      "block": "Dhamdha",
      "distance_km_from_hq": 34,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T10:18:00+05:30"
    },
    {
      "id": "DRG-PHC-01",
      "district_id": "durg",
      "name_en": "PHC Bhilai-3 (Charoda)",
      "name_hi": "प्राथमिक स्वास्थ्य केंद्र, भिलाई-3 (चरोदा)",
      "type": "PHC",
      "block": "Patan",
      "distance_km_from_hq": 16,
      "opd_hours": "09:00–14:00",
      "last_updated_at": "2026-12-16T10:50:00+05:30"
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
      "last_updated_at": "2026-12-21T22:26:59+05:30"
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
      "id": "RJN-CHC-02",
      "district_id": "rajnandgaon",
      "name_en": "CHC Chhuria",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, छुरिया",
      "type": "CHC",
      "block": "Chhuria",
      "distance_km_from_hq": 42,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T09:35:00+05:30"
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
      "last_updated_at": "2026-12-21T22:26:59+05:30"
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
      "last_updated_at": "2026-12-21T22:26:59+05:30"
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
    },
    {
      "id": "BST-CHC-01",
      "district_id": "bastar",
      "name_en": "CHC Tokapal",
      "name_hi": "सामुदायिक स्वास्थ्य केंद्र, तोकापाल",
      "type": "CHC",
      "block": "Tokapal",
      "distance_km_from_hq": 22,
      "opd_hours": "09:00–14:00 (24x7 Emergency)",
      "last_updated_at": "2026-12-16T09:50:00+05:30"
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
      "qty_packs": 3761,
      "reorder_level": 100,
      "trend_7d": [
        140829,
        140829,
        140829,
        140829,
        140829,
        3761,
        3761
      ],
      "status": "IN_STOCK",
      "issued_fy": 49878,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 11,
      "reorder_level": 150,
      "trend_7d": [
        21,
        21,
        21,
        21,
        11,
        11,
        11
      ],
      "status": "LOW_STOCK",
      "issued_fy": 17595,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 163,
      "reorder_level": 100,
      "trend_7d": [
        163,
        163,
        163,
        163,
        163,
        163,
        163
      ],
      "status": "IN_STOCK",
      "issued_fy": 4146,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 4235,
      "reorder_level": 100,
      "trend_7d": [
        58,
        58,
        58,
        58,
        58,
        4235,
        4235
      ],
      "status": "IN_STOCK",
      "issued_fy": 12489,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        58,
        52,
        52,
        46,
        54,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 1515,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 11038,
      "reorder_level": 150,
      "trend_7d": [
        11038,
        11038,
        11038,
        11038,
        11038,
        11038,
        11038
      ],
      "status": "IN_STOCK",
      "issued_fy": 9755,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 9,
      "reorder_level": 100,
      "trend_7d": [
        5283,
        5283,
        5283,
        5283,
        5283,
        9,
        9
      ],
      "status": "LOW_STOCK",
      "issued_fy": 14885,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 1365,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        1365,
        1365
      ],
      "status": "IN_STOCK",
      "issued_fy": 6686,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 1035,
      "reorder_level": 100,
      "trend_7d": [
        8660,
        8660,
        8660,
        8660,
        8660,
        1035,
        1035
      ],
      "status": "IN_STOCK",
      "issued_fy": 938,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 80,
      "reorder_level": 100,
      "trend_7d": [
        9132,
        9132,
        9132,
        9132,
        9127,
        80,
        80
      ],
      "status": "LOW_STOCK",
      "issued_fy": 7386,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 23,
      "reorder_level": 100,
      "trend_7d": [
        888,
        888,
        888,
        888,
        888,
        23,
        23
      ],
      "status": "LOW_STOCK",
      "issued_fy": 10717,
      "pending_qc": 3788
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 13218,
      "reorder_level": 100,
      "trend_7d": [
        14370,
        14370,
        14370,
        14370,
        14370,
        14370,
        13218
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 750,
      "reorder_level": 100,
      "trend_7d": [
        1550,
        1550,
        1550,
        1550,
        750,
        750,
        750
      ],
      "status": "IN_STOCK",
      "issued_fy": 19700,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 3450,
      "pending_qc": 8148
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        4350,
        4350,
        4350,
        4350,
        4350,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 500,
      "pending_qc": 0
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
      "qty_packs": 16730,
      "reorder_level": 100,
      "trend_7d": [
        32000,
        32000,
        32000,
        32000,
        32000,
        16730,
        16730
      ],
      "status": "IN_STOCK",
      "issued_fy": 25530,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 16730,
      "reorder_level": 100,
      "trend_7d": [
        634,
        624,
        697,
        608,
        621,
        16730,
        16730
      ],
      "status": "IN_STOCK",
      "issued_fy": 25530,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 9280,
      "reorder_level": 100,
      "trend_7d": [
        9280,
        9280,
        9280,
        9280,
        9280,
        9280,
        9280
      ],
      "status": "IN_STOCK",
      "issued_fy": 9352,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 19311,
      "reorder_level": 100,
      "trend_7d": [
        20700,
        20700,
        20700,
        20700,
        20700,
        19311,
        19311
      ],
      "status": "IN_STOCK",
      "issued_fy": 31063,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 6077,
      "reorder_level": 100,
      "trend_7d": [
        102720,
        102720,
        102720,
        102720,
        102720,
        6077,
        6077
      ],
      "status": "IN_STOCK",
      "issued_fy": 10967,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 30,
      "reorder_level": 100,
      "trend_7d": [
        30,
        30,
        30,
        30,
        30,
        30,
        30
      ],
      "status": "LOW_STOCK",
      "issued_fy": 3239,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 25045,
      "reorder_level": 100,
      "trend_7d": [
        35702,
        35702,
        35702,
        35702,
        35702,
        25045,
        25045
      ],
      "status": "IN_STOCK",
      "issued_fy": 26542,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 102,
      "reorder_level": 100,
      "trend_7d": [
        73,
        72,
        74,
        64,
        65,
        102,
        102
      ],
      "status": "IN_STOCK",
      "issued_fy": 9470,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 14200,
      "reorder_level": 150,
      "trend_7d": [
        16200,
        16200,
        16200,
        16200,
        14200,
        14200,
        14200
      ],
      "status": "IN_STOCK",
      "issued_fy": 132435,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 119380,
      "reorder_level": 100,
      "trend_7d": [
        119380,
        119380,
        119380,
        119380,
        119380,
        119380,
        119380
      ],
      "status": "IN_STOCK",
      "issued_fy": 200300,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        343,
        297,
        283,
        273,
        318,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 1520,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 44504,
      "reorder_level": 150,
      "trend_7d": [
        445,
        445,
        445,
        445,
        445,
        44504,
        44504
      ],
      "status": "IN_STOCK",
      "issued_fy": 45994,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 1206,
      "reorder_level": 150,
      "trend_7d": [
        1289,
        1383,
        1390,
        1281,
        1504,
        1206,
        1206
      ],
      "status": "IN_STOCK",
      "issued_fy": 3494,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 77758,
      "reorder_level": 150,
      "trend_7d": [
        270,
        270,
        270,
        270,
        270,
        77758,
        77758
      ],
      "status": "IN_STOCK",
      "issued_fy": 154617,
      "pending_qc": 2860
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 218,
      "reorder_level": 100,
      "trend_7d": [
        318,
        318,
        218,
        218,
        218,
        218,
        218
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        102,
        102,
        102,
        102,
        102,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 44730,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 2981,
      "reorder_level": 100,
      "trend_7d": [
        2981,
        2981,
        2981,
        2981,
        2981,
        2981,
        2981
      ],
      "status": "IN_STOCK",
      "issued_fy": 3450,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 20083,
      "reorder_level": 100,
      "trend_7d": [
        21553,
        21553,
        21553,
        21553,
        20083,
        20083,
        20083
      ],
      "status": "IN_STOCK",
      "issued_fy": 21397,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 3417,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        3417,
        3417
      ],
      "status": "IN_STOCK",
      "issued_fy": 10542,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 6427,
      "reorder_level": 100,
      "trend_7d": [
        6537,
        6537,
        6537,
        6537,
        6427,
        6427,
        6427
      ],
      "status": "IN_STOCK",
      "issued_fy": 16838,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        10145,
        10145,
        10145,
        10145,
        9845,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 2165,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 581,
      "reorder_level": 100,
      "trend_7d": [
        611,
        643,
        558,
        639,
        577,
        581,
        581
      ],
      "status": "IN_STOCK",
      "issued_fy": 12681,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        986,
        898,
        1152,
        1033,
        1002,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 2719,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 1401,
      "reorder_level": 100,
      "trend_7d": [
        6,
        6,
        6,
        6,
        4,
        1401,
        1401
      ],
      "status": "IN_STOCK",
      "issued_fy": 1068,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 21,
      "reorder_level": 100,
      "trend_7d": [
        21,
        21,
        21,
        21,
        21,
        21,
        21
      ],
      "status": "LOW_STOCK",
      "issued_fy": 63,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 134,
      "reorder_level": 100,
      "trend_7d": [
        635,
        635,
        635,
        635,
        635,
        134,
        134
      ],
      "status": "IN_STOCK",
      "issued_fy": 409,
      "pending_qc": 0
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
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        772,
        790,
        676,
        705,
        714,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 70,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 141,
      "reorder_level": 100,
      "trend_7d": [
        400,
        400,
        400,
        400,
        400,
        141,
        141
      ],
      "status": "IN_STOCK",
      "issued_fy": 987,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        1047,
        1047,
        1047,
        1047,
        847,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 0,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 722,
      "reorder_level": 150,
      "trend_7d": [
        10797,
        10797,
        10797,
        10797,
        10797,
        722,
        722
      ],
      "status": "IN_STOCK",
      "issued_fy": 925,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        742,
        672,
        723,
        578,
        675,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 0,
      "pending_qc": 0
    },
    {
      "facility_id": "KOR-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 25,
      "reorder_level": 150,
      "trend_7d": [
        25,
        25,
        25,
        25,
        25,
        25,
        25
      ],
      "status": "LOW_STOCK",
      "issued_fy": 100,
      "pending_qc": 0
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
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-001",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-002",
      "qty_packs": 95,
      "reorder_level": 40,
      "trend_7d": [
        102,
        99,
        82,
        82,
        85,
        93,
        95
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-003",
      "qty_packs": 90,
      "reorder_level": 30,
      "trend_7d": [
        100,
        103,
        100,
        94,
        97,
        98,
        90
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-004",
      "qty_packs": 7,
      "reorder_level": 30,
      "trend_7d": [
        6,
        7,
        6,
        7,
        7,
        7,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-005",
      "qty_packs": 86,
      "reorder_level": 30,
      "trend_7d": [
        99,
        87,
        88,
        82,
        91,
        91,
        86
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-006",
      "qty_packs": 89,
      "reorder_level": 40,
      "trend_7d": [
        98,
        98,
        92,
        75,
        79,
        92,
        89
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-007",
      "qty_packs": 132,
      "reorder_level": 30,
      "trend_7d": [
        126,
        131,
        146,
        118,
        131,
        148,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-008",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-009",
      "qty_packs": 92,
      "reorder_level": 30,
      "trend_7d": [
        90,
        83,
        93,
        105,
        100,
        94,
        92
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-010",
      "qty_packs": 15,
      "reorder_level": 30,
      "trend_7d": [
        17,
        12,
        16,
        13,
        14,
        15,
        15
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-011",
      "qty_packs": 92,
      "reorder_level": 30,
      "trend_7d": [
        104,
        104,
        86,
        81,
        80,
        105,
        92
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-012",
      "qty_packs": 81,
      "reorder_level": 30,
      "trend_7d": [
        72,
        92,
        94,
        89,
        69,
        74,
        81
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-013",
      "qty_packs": 21,
      "reorder_level": 30,
      "trend_7d": [
        20,
        20,
        18,
        23,
        18,
        22,
        21
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-014",
      "qty_packs": 114,
      "reorder_level": 30,
      "trend_7d": [
        127,
        111,
        100,
        101,
        98,
        102,
        114
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-015",
      "qty_packs": 16,
      "reorder_level": 30,
      "trend_7d": [
        14,
        18,
        13,
        15,
        17,
        15,
        16
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-016",
      "qty_packs": 90,
      "reorder_level": 40,
      "trend_7d": [
        94,
        93,
        95,
        81,
        82,
        95,
        90
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-017",
      "qty_packs": 120,
      "reorder_level": 30,
      "trend_7d": [
        108,
        113,
        114,
        116,
        116,
        114,
        120
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-018",
      "qty_packs": 141,
      "reorder_level": 30,
      "trend_7d": [
        158,
        149,
        142,
        129,
        156,
        144,
        141
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-019",
      "qty_packs": 80,
      "reorder_level": 30,
      "trend_7d": [
        92,
        74,
        86,
        75,
        93,
        86,
        80
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-020",
      "qty_packs": 49,
      "reorder_level": 30,
      "trend_7d": [
        55,
        44,
        50,
        56,
        52,
        53,
        49
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-021",
      "qty_packs": 129,
      "reorder_level": 30,
      "trend_7d": [
        111,
        116,
        118,
        134,
        127,
        142,
        129
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-022",
      "qty_packs": 98,
      "reorder_level": 30,
      "trend_7d": [
        99,
        87,
        110,
        83,
        98,
        105,
        98
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-023",
      "qty_packs": 60,
      "reorder_level": 30,
      "trend_7d": [
        52,
        70,
        68,
        62,
        57,
        53,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-024",
      "qty_packs": 5,
      "reorder_level": 30,
      "trend_7d": [
        4,
        5,
        5,
        5,
        5,
        5,
        5
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-025",
      "qty_packs": 118,
      "reorder_level": 40,
      "trend_7d": [
        116,
        116,
        118,
        136,
        137,
        123,
        118
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-026",
      "qty_packs": 127,
      "reorder_level": 30,
      "trend_7d": [
        118,
        118,
        146,
        120,
        117,
        143,
        127
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-027",
      "qty_packs": 121,
      "reorder_level": 30,
      "trend_7d": [
        132,
        135,
        117,
        141,
        128,
        118,
        121
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-028",
      "qty_packs": 128,
      "reorder_level": 40,
      "trend_7d": [
        117,
        125,
        133,
        125,
        126,
        116,
        128
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-029",
      "qty_packs": 160,
      "reorder_level": 40,
      "trend_7d": [
        160,
        185,
        146,
        165,
        170,
        174,
        160
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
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
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-031",
      "qty_packs": 102,
      "reorder_level": 30,
      "trend_7d": [
        90,
        93,
        117,
        94,
        119,
        101,
        102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-032",
      "qty_packs": 160,
      "reorder_level": 40,
      "trend_7d": [
        173,
        142,
        142,
        136,
        160,
        148,
        160
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-033",
      "qty_packs": 147,
      "reorder_level": 30,
      "trend_7d": [
        170,
        126,
        168,
        154,
        135,
        148,
        147
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-034",
      "qty_packs": 53,
      "reorder_level": 30,
      "trend_7d": [
        59,
        47,
        58,
        46,
        54,
        50,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-035",
      "qty_packs": 74,
      "reorder_level": 30,
      "trend_7d": [
        81,
        78,
        75,
        71,
        69,
        84,
        74
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-036",
      "qty_packs": 112,
      "reorder_level": 30,
      "trend_7d": [
        102,
        95,
        119,
        104,
        118,
        103,
        112
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-037",
      "qty_packs": 121,
      "reorder_level": 30,
      "trend_7d": [
        120,
        112,
        110,
        135,
        110,
        135,
        121
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-038",
      "qty_packs": 126,
      "reorder_level": 30,
      "trend_7d": [
        143,
        116,
        140,
        115,
        116,
        125,
        126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-039",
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
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-040",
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
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-041",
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
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-042",
      "qty_packs": 113,
      "reorder_level": 30,
      "trend_7d": [
        96,
        112,
        129,
        124,
        104,
        128,
        113
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-043",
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
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-044",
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
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-045",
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
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-046",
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
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-047",
      "qty_packs": 8,
      "reorder_level": 40,
      "trend_7d": [
        9,
        8,
        8,
        7,
        8,
        7,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-048",
      "qty_packs": 177,
      "reorder_level": 40,
      "trend_7d": [
        159,
        176,
        175,
        173,
        204,
        191,
        177
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-049",
      "qty_packs": 110,
      "reorder_level": 40,
      "trend_7d": [
        95,
        128,
        99,
        96,
        121,
        96,
        110
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-03",
      "edl_code": "EDL-050",
      "qty_packs": 99,
      "reorder_level": 40,
      "trend_7d": [
        111,
        85,
        100,
        88,
        89,
        96,
        99
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-001",
      "qty_packs": 70,
      "reorder_level": 30,
      "trend_7d": [
        67,
        74,
        67,
        67,
        80,
        73,
        70
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-002",
      "qty_packs": 175,
      "reorder_level": 40,
      "trend_7d": [
        164,
        165,
        185,
        200,
        193,
        151,
        175
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-003",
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
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-004",
      "qty_packs": 17,
      "reorder_level": 30,
      "trend_7d": [
        18,
        15,
        15,
        16,
        16,
        16,
        17
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-005",
      "qty_packs": 84,
      "reorder_level": 30,
      "trend_7d": [
        91,
        84,
        76,
        97,
        74,
        73,
        84
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-006",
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
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-007",
      "qty_packs": 59,
      "reorder_level": 30,
      "trend_7d": [
        50,
        51,
        64,
        56,
        64,
        66,
        59
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-008",
      "qty_packs": 120,
      "reorder_level": 30,
      "trend_7d": [
        103,
        102,
        103,
        113,
        119,
        105,
        120
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-009",
      "qty_packs": 21,
      "reorder_level": 30,
      "trend_7d": [
        21,
        18,
        18,
        22,
        19,
        18,
        21
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-010",
      "qty_packs": 67,
      "reorder_level": 30,
      "trend_7d": [
        77,
        72,
        78,
        70,
        62,
        70,
        67
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-011",
      "qty_packs": 88,
      "reorder_level": 30,
      "trend_7d": [
        89,
        84,
        84,
        81,
        84,
        87,
        88
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-012",
      "qty_packs": 123,
      "reorder_level": 30,
      "trend_7d": [
        120,
        142,
        120,
        119,
        129,
        139,
        123
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-013",
      "qty_packs": 87,
      "reorder_level": 30,
      "trend_7d": [
        99,
        97,
        74,
        100,
        98,
        77,
        87
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-014",
      "qty_packs": 140,
      "reorder_level": 30,
      "trend_7d": [
        162,
        144,
        124,
        128,
        135,
        137,
        140
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-015",
      "qty_packs": 17,
      "reorder_level": 30,
      "trend_7d": [
        14,
        15,
        16,
        15,
        18,
        19,
        17
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-016",
      "qty_packs": 133,
      "reorder_level": 40,
      "trend_7d": [
        129,
        140,
        114,
        122,
        137,
        124,
        133
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-017",
      "qty_packs": 124,
      "reorder_level": 30,
      "trend_7d": [
        129,
        123,
        106,
        110,
        125,
        136,
        124
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-018",
      "qty_packs": 61,
      "reorder_level": 30,
      "trend_7d": [
        59,
        56,
        71,
        60,
        64,
        55,
        61
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-019",
      "qty_packs": 78,
      "reorder_level": 30,
      "trend_7d": [
        70,
        71,
        91,
        79,
        81,
        71,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-020",
      "qty_packs": 142,
      "reorder_level": 30,
      "trend_7d": [
        126,
        127,
        128,
        157,
        152,
        154,
        142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-021",
      "qty_packs": 43,
      "reorder_level": 30,
      "trend_7d": [
        43,
        41,
        42,
        44,
        49,
        45,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-022",
      "qty_packs": 132,
      "reorder_level": 30,
      "trend_7d": [
        135,
        153,
        145,
        120,
        145,
        145,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-023",
      "qty_packs": 11,
      "reorder_level": 30,
      "trend_7d": [
        10,
        10,
        11,
        12,
        12,
        11,
        11
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-024",
      "qty_packs": 85,
      "reorder_level": 30,
      "trend_7d": [
        98,
        81,
        75,
        81,
        98,
        86,
        85
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-025",
      "qty_packs": 82,
      "reorder_level": 40,
      "trend_7d": [
        91,
        73,
        89,
        76,
        89,
        76,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-026",
      "qty_packs": 117,
      "reorder_level": 30,
      "trend_7d": [
        124,
        122,
        126,
        136,
        116,
        128,
        117
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-027",
      "qty_packs": 87,
      "reorder_level": 30,
      "trend_7d": [
        94,
        80,
        85,
        75,
        82,
        79,
        87
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-028",
      "qty_packs": 65,
      "reorder_level": 40,
      "trend_7d": [
        69,
        57,
        66,
        57,
        66,
        68,
        65
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-029",
      "qty_packs": 184,
      "reorder_level": 40,
      "trend_7d": [
        169,
        170,
        205,
        175,
        193,
        193,
        184
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-030",
      "qty_packs": 143,
      "reorder_level": 40,
      "trend_7d": [
        151,
        166,
        133,
        163,
        125,
        147,
        143
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-031",
      "qty_packs": 6,
      "reorder_level": 30,
      "trend_7d": [
        7,
        6,
        5,
        5,
        6,
        6,
        6
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-032",
      "qty_packs": 183,
      "reorder_level": 40,
      "trend_7d": [
        173,
        163,
        184,
        162,
        204,
        196,
        183
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-033",
      "qty_packs": 142,
      "reorder_level": 30,
      "trend_7d": [
        122,
        137,
        122,
        145,
        156,
        140,
        142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-034",
      "qty_packs": 102,
      "reorder_level": 30,
      "trend_7d": [
        104,
        108,
        108,
        108,
        100,
        87,
        102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-035",
      "qty_packs": 85,
      "reorder_level": 30,
      "trend_7d": [
        84,
        89,
        80,
        92,
        86,
        73,
        85
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-036",
      "qty_packs": 55,
      "reorder_level": 30,
      "trend_7d": [
        51,
        51,
        50,
        46,
        50,
        54,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-037",
      "qty_packs": 41,
      "reorder_level": 30,
      "trend_7d": [
        35,
        40,
        40,
        36,
        34,
        45,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-038",
      "qty_packs": 80,
      "reorder_level": 30,
      "trend_7d": [
        68,
        84,
        84,
        81,
        70,
        88,
        80
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-039",
      "qty_packs": 10,
      "reorder_level": 30,
      "trend_7d": [
        10,
        8,
        10,
        11,
        11,
        10,
        10
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-040",
      "qty_packs": 65,
      "reorder_level": 30,
      "trend_7d": [
        64,
        70,
        69,
        59,
        74,
        65,
        65
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-041",
      "qty_packs": 9,
      "reorder_level": 30,
      "trend_7d": [
        8,
        10,
        9,
        10,
        7,
        10,
        9
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-042",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        4,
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
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-043",
      "qty_packs": 98,
      "reorder_level": 30,
      "trend_7d": [
        100,
        111,
        104,
        97,
        83,
        106,
        98
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-044",
      "qty_packs": 48,
      "reorder_level": 30,
      "trend_7d": [
        40,
        52,
        52,
        41,
        49,
        47,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-045",
      "qty_packs": 60,
      "reorder_level": 30,
      "trend_7d": [
        62,
        53,
        57,
        57,
        57,
        62,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-046",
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
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-047",
      "qty_packs": 35,
      "reorder_level": 40,
      "trend_7d": [
        40,
        30,
        35,
        35,
        37,
        32,
        35
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-048",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-049",
      "qty_packs": 30,
      "reorder_level": 40,
      "trend_7d": [
        26,
        28,
        26,
        29,
        35,
        30,
        30
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-CHC-04",
      "edl_code": "EDL-050",
      "qty_packs": 82,
      "reorder_level": 40,
      "trend_7d": [
        75,
        71,
        81,
        96,
        91,
        70,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 31,
      "reorder_level": 15,
      "trend_7d": [
        33,
        36,
        34,
        35,
        30,
        29,
        31
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 77,
      "reorder_level": 20,
      "trend_7d": [
        76,
        89,
        88,
        84,
        84,
        72,
        77
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 42,
      "reorder_level": 15,
      "trend_7d": [
        42,
        39,
        42,
        39,
        47,
        49,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 49,
      "reorder_level": 15,
      "trend_7d": [
        55,
        41,
        42,
        52,
        48,
        52,
        49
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
      "qty_packs": 8,
      "reorder_level": 15,
      "trend_7d": [
        8,
        8,
        8,
        8,
        7,
        7,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 21,
      "reorder_level": 15,
      "trend_7d": [
        19,
        23,
        19,
        19,
        22,
        19,
        21
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 27,
      "reorder_level": 15,
      "trend_7d": [
        27,
        26,
        26,
        24,
        28,
        25,
        27
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 26,
      "reorder_level": 15,
      "trend_7d": [
        29,
        26,
        28,
        26,
        28,
        29,
        26
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-012",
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
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 46,
      "reorder_level": 15,
      "trend_7d": [
        42,
        40,
        41,
        52,
        41,
        43,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 52,
      "reorder_level": 15,
      "trend_7d": [
        46,
        52,
        60,
        51,
        48,
        49,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 40,
      "reorder_level": 20,
      "trend_7d": [
        42,
        44,
        43,
        35,
        43,
        36,
        40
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
      "qty_packs": 48,
      "reorder_level": 15,
      "trend_7d": [
        49,
        42,
        48,
        53,
        48,
        44,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 7,
      "reorder_level": 15,
      "trend_7d": [
        6,
        6,
        6,
        8,
        6,
        7,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 55,
      "reorder_level": 15,
      "trend_7d": [
        62,
        60,
        51,
        48,
        48,
        63,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 44,
      "reorder_level": 15,
      "trend_7d": [
        39,
        47,
        42,
        38,
        51,
        42,
        44
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 30,
      "reorder_level": 15,
      "trend_7d": [
        28,
        31,
        31,
        32,
        31,
        33,
        30
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 39,
      "reorder_level": 15,
      "trend_7d": [
        37,
        33,
        34,
        41,
        33,
        34,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 8,
      "reorder_level": 15,
      "trend_7d": [
        9,
        9,
        7,
        7,
        7,
        6,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 7,
      "reorder_level": 20,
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
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 40,
      "reorder_level": 20,
      "trend_7d": [
        47,
        39,
        39,
        38,
        39,
        42,
        40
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
      "qty_packs": 70,
      "reorder_level": 20,
      "trend_7d": [
        68,
        63,
        72,
        65,
        61,
        69,
        70
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 35,
      "reorder_level": 15,
      "trend_7d": [
        33,
        32,
        30,
        30,
        32,
        34,
        35
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        40,
        41,
        35,
        32,
        42,
        42,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 32,
      "reorder_level": 15,
      "trend_7d": [
        32,
        28,
        32,
        37,
        27,
        33,
        32
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 8,
      "reorder_level": 15,
      "trend_7d": [
        8,
        7,
        8,
        6,
        7,
        7,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 47,
      "reorder_level": 15,
      "trend_7d": [
        54,
        50,
        44,
        47,
        46,
        46,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 58,
      "reorder_level": 15,
      "trend_7d": [
        67,
        66,
        52,
        49,
        51,
        53,
        58
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 13,
      "reorder_level": 15,
      "trend_7d": [
        11,
        14,
        12,
        11,
        13,
        14,
        13
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 59,
      "reorder_level": 15,
      "trend_7d": [
        68,
        50,
        63,
        59,
        56,
        50,
        59
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 49,
      "reorder_level": 15,
      "trend_7d": [
        47,
        48,
        52,
        55,
        57,
        46,
        49
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 49,
      "reorder_level": 15,
      "trend_7d": [
        48,
        52,
        45,
        47,
        57,
        50,
        49
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-046",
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
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 0,
      "reorder_level": 20,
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
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 44,
      "reorder_level": 20,
      "trend_7d": [
        45,
        42,
        38,
        37,
        39,
        41,
        44
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 72,
      "reorder_level": 20,
      "trend_7d": [
        67,
        64,
        75,
        67,
        74,
        62,
        72
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-001",
      "qty_packs": 60,
      "reorder_level": 15,
      "trend_7d": [
        63,
        59,
        69,
        51,
        58,
        65,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-002",
      "qty_packs": 0,
      "reorder_level": 20,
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
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-003",
      "qty_packs": 28,
      "reorder_level": 15,
      "trend_7d": [
        26,
        29,
        31,
        28,
        29,
        24,
        28
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-004",
      "qty_packs": 54,
      "reorder_level": 15,
      "trend_7d": [
        54,
        59,
        55,
        46,
        60,
        58,
        54
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-006",
      "qty_packs": 0,
      "reorder_level": 20,
      "trend_7d": [
        5,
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
      "qty_packs": 21,
      "reorder_level": 15,
      "trend_7d": [
        18,
        24,
        19,
        23,
        21,
        22,
        21
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-011",
      "qty_packs": 23,
      "reorder_level": 15,
      "trend_7d": [
        24,
        24,
        21,
        20,
        20,
        24,
        23
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-012",
      "qty_packs": 40,
      "reorder_level": 15,
      "trend_7d": [
        39,
        37,
        46,
        37,
        34,
        34,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-013",
      "qty_packs": 26,
      "reorder_level": 15,
      "trend_7d": [
        29,
        22,
        29,
        29,
        24,
        25,
        26
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-014",
      "qty_packs": 34,
      "reorder_level": 15,
      "trend_7d": [
        29,
        33,
        33,
        34,
        36,
        36,
        34
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-016",
      "qty_packs": 66,
      "reorder_level": 20,
      "trend_7d": [
        63,
        63,
        66,
        71,
        72,
        76,
        66
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-017",
      "qty_packs": 41,
      "reorder_level": 15,
      "trend_7d": [
        44,
        35,
        45,
        39,
        38,
        41,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-018",
      "qty_packs": 53,
      "reorder_level": 15,
      "trend_7d": [
        46,
        56,
        60,
        47,
        53,
        48,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-019",
      "qty_packs": 20,
      "reorder_level": 15,
      "trend_7d": [
        20,
        17,
        22,
        21,
        22,
        23,
        20
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-021",
      "qty_packs": 9,
      "reorder_level": 15,
      "trend_7d": [
        9,
        7,
        8,
        9,
        8,
        9,
        9
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-022",
      "qty_packs": 43,
      "reorder_level": 15,
      "trend_7d": [
        48,
        38,
        37,
        47,
        37,
        42,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-023",
      "qty_packs": 6,
      "reorder_level": 15,
      "trend_7d": [
        6,
        6,
        5,
        6,
        6,
        6,
        6
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-024",
      "qty_packs": 41,
      "reorder_level": 15,
      "trend_7d": [
        43,
        45,
        44,
        47,
        47,
        38,
        41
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
      "qty_packs": 51,
      "reorder_level": 15,
      "trend_7d": [
        56,
        55,
        43,
        50,
        53,
        53,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-028",
      "qty_packs": 72,
      "reorder_level": 20,
      "trend_7d": [
        69,
        62,
        81,
        83,
        75,
        69,
        72
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-029",
      "qty_packs": 43,
      "reorder_level": 20,
      "trend_7d": [
        47,
        39,
        39,
        43,
        43,
        49,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-031",
      "qty_packs": 24,
      "reorder_level": 15,
      "trend_7d": [
        21,
        26,
        26,
        23,
        25,
        22,
        24
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-032",
      "qty_packs": 59,
      "reorder_level": 20,
      "trend_7d": [
        68,
        56,
        51,
        50,
        61,
        62,
        59
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-033",
      "qty_packs": 48,
      "reorder_level": 15,
      "trend_7d": [
        47,
        50,
        54,
        53,
        54,
        44,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-034",
      "qty_packs": 36,
      "reorder_level": 15,
      "trend_7d": [
        36,
        30,
        35,
        41,
        41,
        36,
        36
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-036",
      "qty_packs": 52,
      "reorder_level": 15,
      "trend_7d": [
        54,
        55,
        48,
        54,
        47,
        46,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-037",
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
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-038",
      "qty_packs": 27,
      "reorder_level": 15,
      "trend_7d": [
        24,
        27,
        30,
        31,
        31,
        25,
        27
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-039",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        43,
        32,
        42,
        42,
        39,
        40,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-041",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        42,
        37,
        40,
        31,
        40,
        41,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-042",
      "qty_packs": 10,
      "reorder_level": 15,
      "trend_7d": [
        10,
        10,
        8,
        8,
        10,
        10,
        10
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-043",
      "qty_packs": 35,
      "reorder_level": 15,
      "trend_7d": [
        38,
        29,
        37,
        31,
        34,
        38,
        35
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-044",
      "qty_packs": 32,
      "reorder_level": 15,
      "trend_7d": [
        30,
        37,
        27,
        34,
        37,
        27,
        32
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-046",
      "qty_packs": 36,
      "reorder_level": 15,
      "trend_7d": [
        33,
        37,
        39,
        32,
        33,
        38,
        36
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-047",
      "qty_packs": 0,
      "reorder_level": 20,
      "trend_7d": [
        4,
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
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-048",
      "qty_packs": 0,
      "reorder_level": 20,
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
      "facility_id": "KOR-PHC-02",
      "edl_code": "EDL-049",
      "qty_packs": 72,
      "reorder_level": 20,
      "trend_7d": [
        62,
        63,
        76,
        69,
        71,
        61,
        72
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-001",
      "qty_packs": 30,
      "reorder_level": 15,
      "trend_7d": [
        33,
        29,
        31,
        31,
        33,
        31,
        30
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-002",
      "qty_packs": 55,
      "reorder_level": 20,
      "trend_7d": [
        51,
        47,
        64,
        51,
        59,
        48,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-003",
      "qty_packs": 46,
      "reorder_level": 15,
      "trend_7d": [
        52,
        47,
        41,
        46,
        49,
        48,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-004",
      "qty_packs": 11,
      "reorder_level": 15,
      "trend_7d": [
        11,
        10,
        10,
        9,
        9,
        12,
        11
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-006",
      "qty_packs": 5,
      "reorder_level": 20,
      "trend_7d": [
        5,
        5,
        4,
        5,
        4,
        5,
        5
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-007",
      "qty_packs": 4,
      "reorder_level": 15,
      "trend_7d": [
        4,
        4,
        5,
        5,
        5,
        4,
        4
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-008",
      "qty_packs": 4,
      "reorder_level": 15,
      "trend_7d": [
        5,
        4,
        5,
        4,
        5,
        5,
        4
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-009",
      "qty_packs": 51,
      "reorder_level": 15,
      "trend_7d": [
        54,
        56,
        54,
        44,
        57,
        50,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-011",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-012",
      "qty_packs": 28,
      "reorder_level": 15,
      "trend_7d": [
        26,
        29,
        27,
        32,
        32,
        26,
        28
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-013",
      "qty_packs": 8,
      "reorder_level": 15,
      "trend_7d": [
        8,
        8,
        7,
        8,
        7,
        8,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-014",
      "qty_packs": 42,
      "reorder_level": 15,
      "trend_7d": [
        43,
        39,
        37,
        46,
        36,
        41,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-016",
      "qty_packs": 75,
      "reorder_level": 20,
      "trend_7d": [
        74,
        71,
        70,
        84,
        64,
        76,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-017",
      "qty_packs": 58,
      "reorder_level": 15,
      "trend_7d": [
        50,
        64,
        50,
        56,
        64,
        51,
        58
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-018",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-019",
      "qty_packs": 39,
      "reorder_level": 15,
      "trend_7d": [
        43,
        36,
        37,
        34,
        39,
        41,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-021",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-022",
      "qty_packs": 55,
      "reorder_level": 15,
      "trend_7d": [
        52,
        62,
        48,
        56,
        51,
        51,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-023",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        33,
        40,
        39,
        33,
        41,
        33,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-024",
      "qty_packs": 55,
      "reorder_level": 15,
      "trend_7d": [
        48,
        64,
        53,
        63,
        64,
        63,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-026",
      "qty_packs": 53,
      "reorder_level": 15,
      "trend_7d": [
        46,
        57,
        59,
        46,
        59,
        52,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-027",
      "qty_packs": 48,
      "reorder_level": 15,
      "trend_7d": [
        55,
        42,
        42,
        48,
        56,
        53,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-028",
      "qty_packs": 66,
      "reorder_level": 20,
      "trend_7d": [
        68,
        56,
        76,
        65,
        64,
        76,
        66
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-029",
      "qty_packs": 63,
      "reorder_level": 20,
      "trend_7d": [
        67,
        58,
        58,
        73,
        65,
        62,
        63
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-031",
      "qty_packs": 7,
      "reorder_level": 15,
      "trend_7d": [
        6,
        5,
        6,
        6,
        8,
        6,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-032",
      "qty_packs": 72,
      "reorder_level": 20,
      "trend_7d": [
        72,
        81,
        77,
        84,
        63,
        83,
        72
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-033",
      "qty_packs": 13,
      "reorder_level": 15,
      "trend_7d": [
        14,
        13,
        15,
        11,
        13,
        12,
        13
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-034",
      "qty_packs": 59,
      "reorder_level": 15,
      "trend_7d": [
        53,
        63,
        69,
        66,
        66,
        65,
        59
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-036",
      "qty_packs": 33,
      "reorder_level": 15,
      "trend_7d": [
        36,
        33,
        28,
        35,
        31,
        32,
        33
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-037",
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
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-038",
      "qty_packs": 8,
      "reorder_level": 15,
      "trend_7d": [
        8,
        8,
        9,
        7,
        9,
        7,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-039",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-041",
      "qty_packs": 43,
      "reorder_level": 15,
      "trend_7d": [
        47,
        42,
        43,
        37,
        38,
        46,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-042",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-043",
      "qty_packs": 40,
      "reorder_level": 15,
      "trend_7d": [
        37,
        43,
        45,
        34,
        45,
        42,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-044",
      "qty_packs": 53,
      "reorder_level": 15,
      "trend_7d": [
        49,
        59,
        56,
        56,
        62,
        57,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-046",
      "qty_packs": 6,
      "reorder_level": 15,
      "trend_7d": [
        6,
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
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-047",
      "qty_packs": 72,
      "reorder_level": 20,
      "trend_7d": [
        62,
        84,
        82,
        72,
        71,
        84,
        72
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-048",
      "qty_packs": 39,
      "reorder_level": 20,
      "trend_7d": [
        45,
        36,
        44,
        37,
        37,
        44,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-03",
      "edl_code": "EDL-049",
      "qty_packs": 42,
      "reorder_level": 20,
      "trend_7d": [
        38,
        48,
        42,
        39,
        37,
        42,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-001",
      "qty_packs": 34,
      "reorder_level": 15,
      "trend_7d": [
        34,
        38,
        36,
        31,
        37,
        39,
        34
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-002",
      "qty_packs": 58,
      "reorder_level": 20,
      "trend_7d": [
        62,
        57,
        62,
        52,
        57,
        62,
        58
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-003",
      "qty_packs": 50,
      "reorder_level": 15,
      "trend_7d": [
        55,
        56,
        50,
        53,
        43,
        46,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-004",
      "qty_packs": 3,
      "reorder_level": 15,
      "trend_7d": [
        4,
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
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-006",
      "qty_packs": 0,
      "reorder_level": 20,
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
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-007",
      "qty_packs": 12,
      "reorder_level": 15,
      "trend_7d": [
        12,
        11,
        10,
        10,
        12,
        11,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-008",
      "qty_packs": 28,
      "reorder_level": 15,
      "trend_7d": [
        29,
        30,
        26,
        26,
        30,
        32,
        28
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-009",
      "qty_packs": 3,
      "reorder_level": 15,
      "trend_7d": [
        4,
        5,
        5,
        4,
        5,
        5,
        3
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-011",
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
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-012",
      "qty_packs": 56,
      "reorder_level": 15,
      "trend_7d": [
        50,
        51,
        52,
        62,
        64,
        64,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-013",
      "qty_packs": 27,
      "reorder_level": 15,
      "trend_7d": [
        29,
        31,
        31,
        23,
        31,
        26,
        27
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-014",
      "qty_packs": 6,
      "reorder_level": 15,
      "trend_7d": [
        6,
        5,
        5,
        5,
        6,
        5,
        6
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-016",
      "qty_packs": 0,
      "reorder_level": 20,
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
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-017",
      "qty_packs": 39,
      "reorder_level": 15,
      "trend_7d": [
        35,
        33,
        45,
        38,
        34,
        36,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-018",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        5,
        4,
        4,
        4,
        4,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-019",
      "qty_packs": 36,
      "reorder_level": 15,
      "trend_7d": [
        38,
        39,
        36,
        41,
        36,
        33,
        36
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-021",
      "qty_packs": 12,
      "reorder_level": 15,
      "trend_7d": [
        13,
        11,
        11,
        10,
        10,
        12,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-022",
      "qty_packs": 44,
      "reorder_level": 15,
      "trend_7d": [
        49,
        47,
        45,
        44,
        45,
        44,
        44
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-023",
      "qty_packs": 31,
      "reorder_level": 15,
      "trend_7d": [
        35,
        36,
        26,
        31,
        27,
        36,
        31
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-024",
      "qty_packs": 50,
      "reorder_level": 15,
      "trend_7d": [
        56,
        43,
        51,
        44,
        50,
        56,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-026",
      "qty_packs": 39,
      "reorder_level": 15,
      "trend_7d": [
        44,
        44,
        37,
        33,
        43,
        42,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-027",
      "qty_packs": 12,
      "reorder_level": 15,
      "trend_7d": [
        10,
        13,
        11,
        11,
        14,
        13,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-028",
      "qty_packs": 37,
      "reorder_level": 20,
      "trend_7d": [
        36,
        37,
        43,
        36,
        36,
        35,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-029",
      "qty_packs": 0,
      "reorder_level": 20,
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
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-031",
      "qty_packs": 25,
      "reorder_level": 15,
      "trend_7d": [
        26,
        27,
        28,
        28,
        28,
        23,
        25
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-032",
      "qty_packs": 42,
      "reorder_level": 20,
      "trend_7d": [
        40,
        41,
        48,
        40,
        38,
        42,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-033",
      "qty_packs": 40,
      "reorder_level": 15,
      "trend_7d": [
        36,
        37,
        34,
        42,
        37,
        40,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-034",
      "qty_packs": 36,
      "reorder_level": 15,
      "trend_7d": [
        39,
        33,
        41,
        34,
        37,
        31,
        36
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-036",
      "qty_packs": 40,
      "reorder_level": 15,
      "trend_7d": [
        34,
        41,
        44,
        45,
        41,
        43,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-037",
      "qty_packs": 6,
      "reorder_level": 15,
      "trend_7d": [
        5,
        6,
        5,
        6,
        5,
        5,
        6
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-038",
      "qty_packs": 60,
      "reorder_level": 15,
      "trend_7d": [
        66,
        57,
        61,
        70,
        60,
        54,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-039",
      "qty_packs": 50,
      "reorder_level": 15,
      "trend_7d": [
        47,
        48,
        53,
        46,
        46,
        55,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-041",
      "qty_packs": 25,
      "reorder_level": 15,
      "trend_7d": [
        22,
        23,
        23,
        28,
        23,
        22,
        25
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-042",
      "qty_packs": 29,
      "reorder_level": 15,
      "trend_7d": [
        27,
        29,
        30,
        31,
        32,
        31,
        29
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-043",
      "qty_packs": 51,
      "reorder_level": 15,
      "trend_7d": [
        58,
        46,
        57,
        57,
        49,
        54,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-044",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-046",
      "qty_packs": 48,
      "reorder_level": 15,
      "trend_7d": [
        48,
        41,
        40,
        51,
        50,
        40,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-047",
      "qty_packs": 26,
      "reorder_level": 20,
      "trend_7d": [
        30,
        28,
        26,
        22,
        25,
        29,
        26
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-048",
      "qty_packs": 78,
      "reorder_level": 20,
      "trend_7d": [
        83,
        86,
        68,
        82,
        76,
        76,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "KOR-PHC-04",
      "edl_code": "EDL-049",
      "qty_packs": 16,
      "reorder_level": 20,
      "trend_7d": [
        14,
        16,
        16,
        17,
        15,
        17,
        16
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 40388,
      "reorder_level": 100,
      "trend_7d": [
        248570,
        248570,
        248570,
        248570,
        248570,
        40388,
        40388
      ],
      "status": "IN_STOCK",
      "issued_fy": 107088,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 1868,
      "reorder_level": 150,
      "trend_7d": [
        2352,
        2252,
        2252,
        2252,
        1868,
        1868,
        1868
      ],
      "status": "IN_STOCK",
      "issued_fy": 83848,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 704,
      "reorder_level": 100,
      "trend_7d": [
        704,
        704,
        704,
        704,
        704,
        704,
        704
      ],
      "status": "IN_STOCK",
      "issued_fy": 15354,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 2094,
      "reorder_level": 100,
      "trend_7d": [
        27244,
        24184,
        24184,
        24184,
        20974,
        2094,
        2094
      ],
      "status": "IN_STOCK",
      "issued_fy": 53904,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        546,
        588,
        628,
        592,
        533,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 3757,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 22081,
      "reorder_level": 150,
      "trend_7d": [
        1858,
        1858,
        1858,
        1858,
        1858,
        22081,
        22081
      ],
      "status": "IN_STOCK",
      "issued_fy": 19219,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 2799,
      "reorder_level": 100,
      "trend_7d": [
        2272,
        2272,
        2272,
        2272,
        2272,
        2799,
        2799
      ],
      "status": "IN_STOCK",
      "issued_fy": 27789,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 2044,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        2044,
        2044
      ],
      "status": "IN_STOCK",
      "issued_fy": 5819,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 1255,
      "reorder_level": 100,
      "trend_7d": [
        15175,
        15175,
        15175,
        15175,
        15175,
        1255,
        1255
      ],
      "status": "IN_STOCK",
      "issued_fy": 1997,
      "pending_qc": 1160
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 2802,
      "reorder_level": 100,
      "trend_7d": [
        28302,
        28202,
        28202,
        28202,
        28202,
        2802,
        2802
      ],
      "status": "IN_STOCK",
      "issued_fy": 17086,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 7830,
      "reorder_level": 100,
      "trend_7d": [
        68315,
        68315,
        68315,
        68315,
        68315,
        7830,
        7830
      ],
      "status": "IN_STOCK",
      "issued_fy": 20756,
      "pending_qc": 2999
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 34149,
      "reorder_level": 100,
      "trend_7d": [
        34641,
        34641,
        34641,
        34149,
        34149,
        34149,
        34149
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        1197,
        1092,
        1226,
        932,
        1056,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 250500,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        667,
        636,
        696,
        598,
        696,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 16034,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 4752,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        4752,
        4752
      ],
      "status": "IN_STOCK",
      "issued_fy": 898,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 1038,
      "reorder_level": 150,
      "trend_7d": [
        1211,
        1164,
        1081,
        1165,
        1173,
        1152,
        1038
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 41309,
      "reorder_level": 100,
      "trend_7d": [
        9400,
        9400,
        9400,
        9400,
        9400,
        41309,
        41309
      ],
      "status": "IN_STOCK",
      "issued_fy": 108804,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 41309,
      "reorder_level": 100,
      "trend_7d": [
        329,
        321,
        303,
        278,
        318,
        41309,
        41309
      ],
      "status": "IN_STOCK",
      "issued_fy": 108804,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 17677,
      "reorder_level": 100,
      "trend_7d": [
        17827,
        17677,
        17677,
        17677,
        17677,
        17677,
        17677
      ],
      "status": "IN_STOCK",
      "issued_fy": 39988,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 760,
      "reorder_level": 100,
      "trend_7d": [
        5470,
        5470,
        5470,
        5470,
        5470,
        760,
        760
      ],
      "status": "IN_STOCK",
      "issued_fy": 157665,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 19182,
      "reorder_level": 100,
      "trend_7d": [
        300,
        300,
        300,
        300,
        300,
        19182,
        19182
      ],
      "status": "IN_STOCK",
      "issued_fy": 21049,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 9935,
      "reorder_level": 100,
      "trend_7d": [
        9935,
        9935,
        9935,
        9935,
        9935,
        9935,
        9935
      ],
      "status": "IN_STOCK",
      "issued_fy": 4131,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 79241,
      "reorder_level": 100,
      "trend_7d": [
        105617,
        105617,
        105617,
        105617,
        105617,
        79241,
        79241
      ],
      "status": "IN_STOCK",
      "issued_fy": 61485,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        464,
        437,
        363,
        491,
        418,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 24,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 93070,
      "reorder_level": 150,
      "trend_7d": [
        5531,
        5531,
        5531,
        5531,
        5531,
        93070,
        93070
      ],
      "status": "IN_STOCK",
      "issued_fy": 156480,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 601200,
      "reorder_level": 100,
      "trend_7d": [
        601200,
        601200,
        601200,
        601200,
        601200,
        601200,
        601200
      ],
      "status": "IN_STOCK",
      "issued_fy": 1026350,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 4667,
      "reorder_level": 100,
      "trend_7d": [
        4677,
        4667,
        4667,
        4667,
        4667,
        4667,
        4667
      ],
      "status": "IN_STOCK",
      "issued_fy": 1929,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 67289,
      "reorder_level": 150,
      "trend_7d": [
        451,
        451,
        451,
        451,
        451,
        67289,
        67289
      ],
      "status": "IN_STOCK",
      "issued_fy": 98811,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 8,
      "reorder_level": 150,
      "trend_7d": [
        1803,
        1773,
        1429,
        1632,
        1647,
        8,
        8
      ],
      "status": "LOW_STOCK",
      "issued_fy": 3034,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 155249,
      "reorder_level": 150,
      "trend_7d": [
        155249,
        155249,
        155249,
        155249,
        155249,
        155249,
        155249
      ],
      "status": "IN_STOCK",
      "issued_fy": 312656,
      "pending_qc": 11100
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-031",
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
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        138463,
        138463,
        138463,
        138463,
        138463,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 98048,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 1870,
      "reorder_level": 100,
      "trend_7d": [
        2020,
        1870,
        1870,
        1870,
        1870,
        1870,
        1870
      ],
      "status": "IN_STOCK",
      "issued_fy": 13391,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 122469,
      "reorder_level": 100,
      "trend_7d": [
        122489,
        122469,
        122469,
        122469,
        122469,
        122469,
        122469
      ],
      "status": "IN_STOCK",
      "issued_fy": 26347,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 20273,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        20273,
        20273
      ],
      "status": "IN_STOCK",
      "issued_fy": 20863,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 14527,
      "reorder_level": 100,
      "trend_7d": [
        15007,
        15007,
        15007,
        15007,
        14527,
        14527,
        14527
      ],
      "status": "IN_STOCK",
      "issued_fy": 43360,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 4308,
      "reorder_level": 100,
      "trend_7d": [
        4308,
        4308,
        4308,
        4308,
        4308,
        4308,
        4308
      ],
      "status": "IN_STOCK",
      "issued_fy": 7016,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 10356,
      "reorder_level": 100,
      "trend_7d": [
        392,
        381,
        447,
        374,
        385,
        10356,
        10356
      ],
      "status": "IN_STOCK",
      "issued_fy": 33096,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 3079,
      "reorder_level": 100,
      "trend_7d": [
        3079,
        3079,
        3079,
        3079,
        3079,
        3079,
        3079
      ],
      "status": "IN_STOCK",
      "issued_fy": 4916,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 3850,
      "reorder_level": 100,
      "trend_7d": [
        89,
        89,
        89,
        89,
        87,
        3850,
        3850
      ],
      "status": "IN_STOCK",
      "issued_fy": 2930,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 1336,
      "reorder_level": 100,
      "trend_7d": [
        1336,
        1336,
        1336,
        1336,
        1336,
        1336,
        1336
      ],
      "status": "IN_STOCK",
      "issued_fy": 693,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 3997,
      "reorder_level": 100,
      "trend_7d": [
        728,
        728,
        728,
        728,
        728,
        3997,
        3997
      ],
      "status": "IN_STOCK",
      "issued_fy": 2972,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-043",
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
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-044",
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
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        1141,
        979,
        1079,
        935,
        1022,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 108,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        452,
        452,
        452,
        452,
        452,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 1279,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        545,
        545,
        545,
        545,
        545,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 0,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 3813,
      "reorder_level": 150,
      "trend_7d": [
        2150,
        2150,
        2150,
        2150,
        2150,
        3813,
        3813
      ],
      "status": "IN_STOCK",
      "issued_fy": 6511,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        271,
        271,
        271,
        271,
        271,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 250,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        21811,
        21811,
        21811,
        21811,
        21811,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 516,
      "pending_qc": 0
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 197,
      "reorder_level": 60,
      "trend_7d": [
        190,
        222,
        171,
        223,
        187,
        231,
        197
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 188,
      "reorder_level": 80,
      "trend_7d": [
        194,
        202,
        179,
        168,
        221,
        212,
        188
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-003",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-004",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-005",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 50,
      "reorder_level": 80,
      "trend_7d": [
        49,
        49,
        45,
        49,
        52,
        46,
        50
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-007",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-008",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-009",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-010",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-011",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-012",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-013",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-014",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 351,
      "reorder_level": 60,
      "trend_7d": [
        355,
        301,
        348,
        394,
        388,
        389,
        351
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 466,
      "reorder_level": 80,
      "trend_7d": [
        409,
        458,
        454,
        529,
        540,
        459,
        466
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-017",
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
      "edl_code": "EDL-018",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-019",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-020",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-021",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-022",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-023",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-024",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-025",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-026",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-027",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 370,
      "reorder_level": 80,
      "trend_7d": [
        380,
        354,
        330,
        407,
        429,
        388,
        370
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 254,
      "reorder_level": 80,
      "trend_7d": [
        283,
        270,
        285,
        228,
        266,
        231,
        254
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 492,
      "reorder_level": 80,
      "trend_7d": [
        532,
        434,
        511,
        502,
        506,
        468,
        492
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-031",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-032",
      "qty_packs": 246,
      "reorder_level": 80,
      "trend_7d": [
        234,
        238,
        228,
        235,
        289,
        244,
        246
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-033",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-034",
      "qty_packs": 26,
      "reorder_level": 60,
      "trend_7d": [
        28,
        26,
        29,
        23,
        23,
        27,
        26
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-035",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-036",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-037",
      "qty_packs": 356,
      "reorder_level": 60,
      "trend_7d": [
        381,
        329,
        385,
        308,
        351,
        401,
        356
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-038",
      "qty_packs": 458,
      "reorder_level": 60,
      "trend_7d": [
        488,
        397,
        523,
        490,
        517,
        513,
        458
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-039",
      "qty_packs": 349,
      "reorder_level": 60,
      "trend_7d": [
        333,
        318,
        352,
        379,
        318,
        368,
        349
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-040",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-041",
      "qty_packs": 258,
      "reorder_level": 60,
      "trend_7d": [
        271,
        249,
        301,
        261,
        275,
        221,
        258
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-042",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-043",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-044",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-045",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-046",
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
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-047",
      "qty_packs": 163,
      "reorder_level": 80,
      "trend_7d": [
        164,
        147,
        178,
        154,
        145,
        167,
        163
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-048",
      "qty_packs": 491,
      "reorder_level": 80,
      "trend_7d": [
        539,
        514,
        457,
        545,
        555,
        460,
        491
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-049",
      "qty_packs": 379,
      "reorder_level": 80,
      "trend_7d": [
        445,
        326,
        435,
        436,
        373,
        445,
        379
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-MC-01",
      "edl_code": "EDL-050",
      "qty_packs": 609,
      "reorder_level": 80,
      "trend_7d": [
        519,
        666,
        533,
        598,
        717,
        632,
        609
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 121,
      "reorder_level": 30,
      "trend_7d": [
        128,
        106,
        104,
        107,
        142,
        109,
        121
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-002",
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
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 104,
      "reorder_level": 30,
      "trend_7d": [
        101,
        105,
        100,
        106,
        107,
        100,
        104
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 91,
      "reorder_level": 30,
      "trend_7d": [
        80,
        95,
        92,
        81,
        84,
        105,
        91
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-005",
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
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-006",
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
      "edl_code": "EDL-007",
      "qty_packs": 57,
      "reorder_level": 30,
      "trend_7d": [
        62,
        66,
        65,
        51,
        66,
        55,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 8,
      "reorder_level": 30,
      "trend_7d": [
        7,
        7,
        8,
        7,
        8,
        9,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 56,
      "reorder_level": 30,
      "trend_7d": [
        53,
        64,
        62,
        54,
        54,
        60,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 147,
      "reorder_level": 30,
      "trend_7d": [
        135,
        169,
        168,
        156,
        146,
        135,
        147
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 84,
      "reorder_level": 30,
      "trend_7d": [
        76,
        77,
        73,
        87,
        95,
        80,
        84
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 97,
      "reorder_level": 30,
      "trend_7d": [
        86,
        112,
        102,
        102,
        108,
        98,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 63,
      "reorder_level": 30,
      "trend_7d": [
        54,
        63,
        68,
        73,
        60,
        67,
        63
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 146,
      "reorder_level": 30,
      "trend_7d": [
        163,
        135,
        142,
        151,
        132,
        154,
        146
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 163,
      "reorder_level": 40,
      "trend_7d": [
        156,
        138,
        185,
        166,
        171,
        180,
        163
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 96,
      "reorder_level": 30,
      "trend_7d": [
        106,
        87,
        98,
        106,
        106,
        98,
        96
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 75,
      "reorder_level": 30,
      "trend_7d": [
        78,
        73,
        84,
        81,
        81,
        87,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 43,
      "reorder_level": 30,
      "trend_7d": [
        46,
        49,
        47,
        50,
        48,
        41,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 9,
      "reorder_level": 30,
      "trend_7d": [
        9,
        7,
        7,
        9,
        8,
        10,
        9
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 117,
      "reorder_level": 30,
      "trend_7d": [
        108,
        121,
        105,
        102,
        132,
        132,
        117
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 87,
      "reorder_level": 30,
      "trend_7d": [
        86,
        87,
        87,
        88,
        97,
        89,
        87
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 23,
      "reorder_level": 30,
      "trend_7d": [
        24,
        21,
        22,
        27,
        23,
        22,
        23
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 112,
      "reorder_level": 30,
      "trend_7d": [
        113,
        127,
        117,
        128,
        120,
        108,
        112
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 138,
      "reorder_level": 40,
      "trend_7d": [
        134,
        125,
        140,
        138,
        161,
        138,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 144,
      "reorder_level": 30,
      "trend_7d": [
        143,
        140,
        149,
        133,
        141,
        138,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 146,
      "reorder_level": 30,
      "trend_7d": [
        159,
        142,
        145,
        126,
        138,
        128,
        146
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 138,
      "reorder_level": 40,
      "trend_7d": [
        127,
        136,
        127,
        149,
        141,
        143,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 187,
      "reorder_level": 40,
      "trend_7d": [
        169,
        203,
        186,
        190,
        220,
        177,
        187
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "edl_code": "EDL-031",
      "qty_packs": 79,
      "reorder_level": 30,
      "trend_7d": [
        75,
        69,
        91,
        78,
        72,
        88,
        79
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 69,
      "reorder_level": 40,
      "trend_7d": [
        79,
        66,
        81,
        72,
        81,
        65,
        69
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 12,
      "reorder_level": 30,
      "trend_7d": [
        14,
        13,
        13,
        13,
        12,
        11,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 112,
      "reorder_level": 30,
      "trend_7d": [
        122,
        129,
        107,
        129,
        117,
        101,
        112
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-035",
      "qty_packs": 81,
      "reorder_level": 30,
      "trend_7d": [
        77,
        86,
        81,
        84,
        84,
        71,
        81
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-036",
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
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 111,
      "reorder_level": 30,
      "trend_7d": [
        98,
        123,
        119,
        130,
        96,
        117,
        111
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 65,
      "reorder_level": 30,
      "trend_7d": [
        76,
        66,
        63,
        71,
        59,
        58,
        65
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 21,
      "reorder_level": 30,
      "trend_7d": [
        20,
        22,
        20,
        21,
        22,
        21,
        21
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-040",
      "qty_packs": 113,
      "reorder_level": 30,
      "trend_7d": [
        107,
        104,
        111,
        105,
        118,
        102,
        113
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 96,
      "reorder_level": 30,
      "trend_7d": [
        106,
        85,
        96,
        96,
        93,
        110,
        96
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-042",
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
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 14,
      "reorder_level": 30,
      "trend_7d": [
        12,
        14,
        14,
        12,
        16,
        12,
        14
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 120,
      "reorder_level": 30,
      "trend_7d": [
        121,
        115,
        106,
        113,
        136,
        108,
        120
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-045",
      "qty_packs": 12,
      "reorder_level": 30,
      "trend_7d": [
        11,
        13,
        12,
        11,
        12,
        11,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 100,
      "reorder_level": 30,
      "trend_7d": [
        85,
        101,
        110,
        108,
        97,
        117,
        100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 99,
      "reorder_level": 40,
      "trend_7d": [
        104,
        88,
        112,
        116,
        101,
        93,
        99
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 172,
      "reorder_level": 40,
      "trend_7d": [
        192,
        156,
        185,
        163,
        179,
        194,
        172
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 75,
      "reorder_level": 40,
      "trend_7d": [
        65,
        71,
        64,
        86,
        80,
        69,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-01",
      "edl_code": "EDL-050",
      "qty_packs": 0,
      "reorder_level": 40,
      "trend_7d": [
        4,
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
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-001",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-002",
      "qty_packs": 195,
      "reorder_level": 40,
      "trend_7d": [
        225,
        215,
        196,
        222,
        215,
        186,
        195
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-003",
      "qty_packs": 119,
      "reorder_level": 30,
      "trend_7d": [
        137,
        138,
        121,
        131,
        126,
        122,
        119
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-004",
      "qty_packs": 130,
      "reorder_level": 30,
      "trend_7d": [
        114,
        129,
        149,
        122,
        127,
        118,
        130
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-005",
      "qty_packs": 118,
      "reorder_level": 30,
      "trend_7d": [
        106,
        104,
        100,
        116,
        114,
        104,
        118
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-006",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-007",
      "qty_packs": 112,
      "reorder_level": 30,
      "trend_7d": [
        99,
        120,
        103,
        99,
        115,
        119,
        112
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-008",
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
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-009",
      "qty_packs": 129,
      "reorder_level": 30,
      "trend_7d": [
        150,
        136,
        141,
        142,
        148,
        144,
        129
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-010",
      "qty_packs": 135,
      "reorder_level": 30,
      "trend_7d": [
        141,
        124,
        135,
        131,
        158,
        118,
        135
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-011",
      "qty_packs": 10,
      "reorder_level": 30,
      "trend_7d": [
        10,
        10,
        9,
        9,
        9,
        11,
        10
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-012",
      "qty_packs": 21,
      "reorder_level": 30,
      "trend_7d": [
        18,
        24,
        22,
        20,
        24,
        20,
        21
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-013",
      "qty_packs": 82,
      "reorder_level": 30,
      "trend_7d": [
        93,
        70,
        96,
        79,
        82,
        86,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-014",
      "qty_packs": 18,
      "reorder_level": 30,
      "trend_7d": [
        17,
        16,
        16,
        20,
        15,
        18,
        18
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-015",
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
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-016",
      "qty_packs": 8,
      "reorder_level": 40,
      "trend_7d": [
        8,
        8,
        9,
        7,
        8,
        8,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-017",
      "qty_packs": 141,
      "reorder_level": 30,
      "trend_7d": [
        139,
        138,
        144,
        124,
        125,
        160,
        141
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-018",
      "qty_packs": 60,
      "reorder_level": 30,
      "trend_7d": [
        55,
        55,
        64,
        70,
        57,
        64,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-019",
      "qty_packs": 16,
      "reorder_level": 30,
      "trend_7d": [
        18,
        15,
        16,
        14,
        13,
        14,
        16
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-020",
      "qty_packs": 150,
      "reorder_level": 30,
      "trend_7d": [
        152,
        165,
        132,
        174,
        168,
        176,
        150
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-021",
      "qty_packs": 99,
      "reorder_level": 30,
      "trend_7d": [
        86,
        110,
        102,
        106,
        110,
        90,
        99
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-022",
      "qty_packs": 123,
      "reorder_level": 30,
      "trend_7d": [
        121,
        117,
        135,
        122,
        107,
        118,
        123
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-023",
      "qty_packs": 68,
      "reorder_level": 30,
      "trend_7d": [
        60,
        79,
        75,
        75,
        73,
        71,
        68
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-024",
      "qty_packs": 104,
      "reorder_level": 30,
      "trend_7d": [
        113,
        94,
        101,
        115,
        109,
        92,
        104
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-025",
      "qty_packs": 110,
      "reorder_level": 40,
      "trend_7d": [
        107,
        118,
        122,
        94,
        121,
        102,
        110
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-026",
      "qty_packs": 86,
      "reorder_level": 30,
      "trend_7d": [
        78,
        87,
        81,
        84,
        74,
        101,
        86
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-027",
      "qty_packs": 66,
      "reorder_level": 30,
      "trend_7d": [
        61,
        77,
        67,
        57,
        60,
        57,
        66
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-028",
      "qty_packs": 176,
      "reorder_level": 40,
      "trend_7d": [
        153,
        192,
        190,
        169,
        204,
        205,
        176
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-029",
      "qty_packs": 68,
      "reorder_level": 40,
      "trend_7d": [
        66,
        65,
        59,
        76,
        71,
        77,
        68
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-030",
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
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-031",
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
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-032",
      "qty_packs": 195,
      "reorder_level": 40,
      "trend_7d": [
        225,
        210,
        185,
        183,
        209,
        207,
        195
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-033",
      "qty_packs": 52,
      "reorder_level": 30,
      "trend_7d": [
        53,
        55,
        56,
        59,
        46,
        53,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-034",
      "qty_packs": 45,
      "reorder_level": 30,
      "trend_7d": [
        52,
        44,
        49,
        43,
        52,
        42,
        45
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-035",
      "qty_packs": 13,
      "reorder_level": 30,
      "trend_7d": [
        12,
        13,
        13,
        14,
        14,
        14,
        13
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-036",
      "qty_packs": 118,
      "reorder_level": 30,
      "trend_7d": [
        116,
        112,
        109,
        105,
        110,
        113,
        118
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-037",
      "qty_packs": 148,
      "reorder_level": 30,
      "trend_7d": [
        143,
        151,
        171,
        172,
        131,
        170,
        148
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-038",
      "qty_packs": 73,
      "reorder_level": 30,
      "trend_7d": [
        70,
        84,
        72,
        72,
        64,
        83,
        73
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-039",
      "qty_packs": 142,
      "reorder_level": 30,
      "trend_7d": [
        158,
        159,
        163,
        154,
        141,
        162,
        142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-040",
      "qty_packs": 125,
      "reorder_level": 30,
      "trend_7d": [
        130,
        143,
        116,
        141,
        120,
        138,
        125
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-041",
      "qty_packs": 105,
      "reorder_level": 30,
      "trend_7d": [
        116,
        98,
        94,
        117,
        103,
        103,
        105
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-042",
      "qty_packs": 5,
      "reorder_level": 30,
      "trend_7d": [
        4,
        4,
        4,
        5,
        5,
        5,
        5
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-043",
      "qty_packs": 139,
      "reorder_level": 30,
      "trend_7d": [
        162,
        159,
        156,
        148,
        139,
        155,
        139
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-044",
      "qty_packs": 69,
      "reorder_level": 30,
      "trend_7d": [
        73,
        76,
        76,
        67,
        59,
        73,
        69
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-045",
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
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-046",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-047",
      "qty_packs": 80,
      "reorder_level": 40,
      "trend_7d": [
        83,
        76,
        86,
        75,
        81,
        82,
        80
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-048",
      "qty_packs": 101,
      "reorder_level": 40,
      "trend_7d": [
        98,
        116,
        92,
        115,
        94,
        95,
        101
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-049",
      "qty_packs": 88,
      "reorder_level": 40,
      "trend_7d": [
        77,
        103,
        81,
        100,
        87,
        80,
        88
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-02",
      "edl_code": "EDL-050",
      "qty_packs": 112,
      "reorder_level": 40,
      "trend_7d": [
        111,
        96,
        132,
        121,
        103,
        130,
        112
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-001",
      "qty_packs": 107,
      "reorder_level": 30,
      "trend_7d": [
        110,
        105,
        110,
        113,
        107,
        109,
        107
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-002",
      "qty_packs": 94,
      "reorder_level": 40,
      "trend_7d": [
        95,
        84,
        104,
        83,
        91,
        80,
        94
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-003",
      "qty_packs": 70,
      "reorder_level": 30,
      "trend_7d": [
        79,
        70,
        76,
        64,
        62,
        81,
        70
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-004",
      "qty_packs": 51,
      "reorder_level": 30,
      "trend_7d": [
        46,
        53,
        49,
        49,
        49,
        45,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-005",
      "qty_packs": 90,
      "reorder_level": 30,
      "trend_7d": [
        77,
        90,
        76,
        96,
        97,
        93,
        90
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-006",
      "qty_packs": 82,
      "reorder_level": 40,
      "trend_7d": [
        86,
        77,
        86,
        79,
        86,
        78,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-007",
      "qty_packs": 72,
      "reorder_level": 30,
      "trend_7d": [
        76,
        79,
        73,
        67,
        79,
        74,
        72
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-008",
      "qty_packs": 84,
      "reorder_level": 30,
      "trend_7d": [
        82,
        79,
        98,
        85,
        98,
        84,
        84
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-009",
      "qty_packs": 55,
      "reorder_level": 30,
      "trend_7d": [
        62,
        63,
        64,
        60,
        56,
        50,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-010",
      "qty_packs": 95,
      "reorder_level": 30,
      "trend_7d": [
        111,
        95,
        104,
        84,
        89,
        84,
        95
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-011",
      "qty_packs": 56,
      "reorder_level": 30,
      "trend_7d": [
        52,
        58,
        48,
        60,
        58,
        49,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-012",
      "qty_packs": 40,
      "reorder_level": 30,
      "trend_7d": [
        39,
        44,
        42,
        37,
        45,
        43,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-013",
      "qty_packs": 144,
      "reorder_level": 30,
      "trend_7d": [
        136,
        139,
        136,
        165,
        140,
        125,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-014",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-015",
      "qty_packs": 107,
      "reorder_level": 30,
      "trend_7d": [
        108,
        110,
        113,
        106,
        123,
        121,
        107
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-016",
      "qty_packs": 144,
      "reorder_level": 40,
      "trend_7d": [
        132,
        133,
        148,
        151,
        158,
        140,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-017",
      "qty_packs": 81,
      "reorder_level": 30,
      "trend_7d": [
        93,
        77,
        93,
        73,
        91,
        81,
        81
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-018",
      "qty_packs": 77,
      "reorder_level": 30,
      "trend_7d": [
        65,
        86,
        75,
        68,
        75,
        66,
        77
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-019",
      "qty_packs": 115,
      "reorder_level": 30,
      "trend_7d": [
        102,
        133,
        126,
        103,
        102,
        103,
        115
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-020",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-021",
      "qty_packs": 24,
      "reorder_level": 30,
      "trend_7d": [
        21,
        27,
        21,
        28,
        27,
        24,
        24
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-022",
      "qty_packs": 71,
      "reorder_level": 30,
      "trend_7d": [
        80,
        78,
        83,
        82,
        83,
        80,
        71
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-023",
      "qty_packs": 97,
      "reorder_level": 30,
      "trend_7d": [
        108,
        90,
        110,
        96,
        101,
        112,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-024",
      "qty_packs": 132,
      "reorder_level": 30,
      "trend_7d": [
        133,
        136,
        127,
        125,
        123,
        112,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-025",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-026",
      "qty_packs": 60,
      "reorder_level": 30,
      "trend_7d": [
        56,
        59,
        70,
        66,
        56,
        58,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-027",
      "qty_packs": 105,
      "reorder_level": 30,
      "trend_7d": [
        101,
        101,
        100,
        121,
        106,
        100,
        105
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-028",
      "qty_packs": 174,
      "reorder_level": 40,
      "trend_7d": [
        171,
        178,
        179,
        171,
        176,
        171,
        174
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-029",
      "qty_packs": 102,
      "reorder_level": 40,
      "trend_7d": [
        105,
        107,
        113,
        119,
        108,
        94,
        102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-030",
      "qty_packs": 144,
      "reorder_level": 40,
      "trend_7d": [
        157,
        162,
        166,
        169,
        151,
        134,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-031",
      "qty_packs": 148,
      "reorder_level": 30,
      "trend_7d": [
        173,
        147,
        136,
        128,
        162,
        174,
        148
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-032",
      "qty_packs": 112,
      "reorder_level": 40,
      "trend_7d": [
        110,
        102,
        113,
        128,
        108,
        115,
        112
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-033",
      "qty_packs": 92,
      "reorder_level": 30,
      "trend_7d": [
        91,
        95,
        84,
        101,
        83,
        98,
        92
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-034",
      "qty_packs": 19,
      "reorder_level": 30,
      "trend_7d": [
        19,
        21,
        16,
        16,
        20,
        20,
        19
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-035",
      "qty_packs": 112,
      "reorder_level": 30,
      "trend_7d": [
        118,
        96,
        109,
        125,
        112,
        115,
        112
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-036",
      "qty_packs": 17,
      "reorder_level": 30,
      "trend_7d": [
        14,
        19,
        18,
        14,
        15,
        18,
        17
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-037",
      "qty_packs": 56,
      "reorder_level": 30,
      "trend_7d": [
        64,
        50,
        50,
        63,
        51,
        47,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-038",
      "qty_packs": 100,
      "reorder_level": 30,
      "trend_7d": [
        89,
        90,
        110,
        89,
        105,
        117,
        100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-039",
      "qty_packs": 132,
      "reorder_level": 30,
      "trend_7d": [
        116,
        151,
        144,
        144,
        145,
        118,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-040",
      "qty_packs": 61,
      "reorder_level": 30,
      "trend_7d": [
        54,
        60,
        71,
        56,
        58,
        65,
        61
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-041",
      "qty_packs": 59,
      "reorder_level": 30,
      "trend_7d": [
        67,
        64,
        67,
        52,
        65,
        51,
        59
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-042",
      "qty_packs": 141,
      "reorder_level": 30,
      "trend_7d": [
        160,
        128,
        156,
        161,
        124,
        126,
        141
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-043",
      "qty_packs": 15,
      "reorder_level": 30,
      "trend_7d": [
        14,
        16,
        14,
        17,
        13,
        13,
        15
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-044",
      "qty_packs": 54,
      "reorder_level": 30,
      "trend_7d": [
        61,
        60,
        63,
        49,
        51,
        57,
        54
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-045",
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
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-046",
      "qty_packs": 119,
      "reorder_level": 30,
      "trend_7d": [
        129,
        127,
        117,
        116,
        129,
        103,
        119
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-047",
      "qty_packs": 17,
      "reorder_level": 40,
      "trend_7d": [
        16,
        16,
        15,
        17,
        17,
        15,
        17
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-048",
      "qty_packs": 92,
      "reorder_level": 40,
      "trend_7d": [
        106,
        91,
        106,
        89,
        79,
        93,
        92
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-049",
      "qty_packs": 125,
      "reorder_level": 40,
      "trend_7d": [
        121,
        140,
        144,
        124,
        140,
        140,
        125
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-CHC-03",
      "edl_code": "EDL-050",
      "qty_packs": 138,
      "reorder_level": 40,
      "trend_7d": [
        137,
        158,
        157,
        144,
        154,
        128,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 0,
      "reorder_level": 20,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 36,
      "reorder_level": 15,
      "trend_7d": [
        41,
        33,
        36,
        30,
        35,
        40,
        36
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 40,
      "reorder_level": 20,
      "trend_7d": [
        43,
        34,
        36,
        46,
        42,
        39,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 21,
      "reorder_level": 15,
      "trend_7d": [
        19,
        21,
        21,
        20,
        19,
        19,
        21
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 40,
      "reorder_level": 15,
      "trend_7d": [
        36,
        40,
        46,
        42,
        38,
        46,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 0,
      "reorder_level": 15,
      "trend_7d": [
        4,
        5,
        5,
        4,
        4,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 23,
      "reorder_level": 15,
      "trend_7d": [
        24,
        23,
        25,
        26,
        25,
        20,
        23
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        42,
        42,
        31,
        41,
        33,
        41,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        39,
        42,
        32,
        33,
        43,
        34,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 4,
      "reorder_level": 15,
      "trend_7d": [
        4,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 36,
      "reorder_level": 20,
      "trend_7d": [
        35,
        39,
        38,
        41,
        37,
        39,
        36
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 57,
      "reorder_level": 15,
      "trend_7d": [
        61,
        61,
        56,
        62,
        63,
        60,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 28,
      "reorder_level": 15,
      "trend_7d": [
        28,
        24,
        27,
        25,
        25,
        28,
        28
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 6,
      "reorder_level": 15,
      "trend_7d": [
        6,
        6,
        6,
        6,
        6,
        6,
        6
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 25,
      "reorder_level": 15,
      "trend_7d": [
        22,
        25,
        25,
        27,
        28,
        22,
        25
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 5,
      "reorder_level": 15,
      "trend_7d": [
        5,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 44,
      "reorder_level": 15,
      "trend_7d": [
        38,
        44,
        39,
        45,
        50,
        37,
        44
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
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 39,
      "reorder_level": 20,
      "trend_7d": [
        39,
        42,
        33,
        36,
        39,
        45,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 0,
      "reorder_level": 20,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 5,
      "reorder_level": 15,
      "trend_7d": [
        4,
        5,
        5,
        4,
        5,
        5,
        5
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 0,
      "reorder_level": 20,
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        41,
        36,
        42,
        40,
        37,
        37,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 27,
      "reorder_level": 15,
      "trend_7d": [
        28,
        30,
        23,
        31,
        24,
        28,
        27
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 35,
      "reorder_level": 15,
      "trend_7d": [
        37,
        38,
        34,
        35,
        33,
        37,
        35
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 34,
      "reorder_level": 15,
      "trend_7d": [
        32,
        31,
        36,
        38,
        36,
        35,
        34
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 34,
      "reorder_level": 15,
      "trend_7d": [
        34,
        36,
        28,
        30,
        35,
        32,
        34
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        31,
        37,
        35,
        33,
        38,
        36,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 53,
      "reorder_level": 15,
      "trend_7d": [
        50,
        48,
        61,
        61,
        53,
        53,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 42,
      "reorder_level": 15,
      "trend_7d": [
        45,
        44,
        37,
        39,
        47,
        41,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 39,
      "reorder_level": 15,
      "trend_7d": [
        37,
        39,
        41,
        40,
        43,
        40,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-044",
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
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 58,
      "reorder_level": 15,
      "trend_7d": [
        51,
        58,
        61,
        52,
        58,
        57,
        58
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 48,
      "reorder_level": 20,
      "trend_7d": [
        42,
        53,
        47,
        48,
        43,
        49,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 62,
      "reorder_level": 20,
      "trend_7d": [
        60,
        71,
        71,
        69,
        58,
        58,
        62
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RPR-PHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 78,
      "reorder_level": 20,
      "trend_7d": [
        83,
        74,
        68,
        86,
        66,
        80,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 47568,
      "reorder_level": 100,
      "trend_7d": [
        344450,
        344450,
        344450,
        344450,
        344450,
        47568,
        47568
      ],
      "status": "IN_STOCK",
      "issued_fy": 91711,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 475,
      "reorder_level": 150,
      "trend_7d": [
        475,
        475,
        475,
        475,
        475,
        475,
        475
      ],
      "status": "IN_STOCK",
      "issued_fy": 56600,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 161,
      "reorder_level": 100,
      "trend_7d": [
        161,
        161,
        161,
        161,
        161,
        161,
        161
      ],
      "status": "IN_STOCK",
      "issued_fy": 11155,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 8670,
      "reorder_level": 100,
      "trend_7d": [
        2119,
        2119,
        2119,
        2119,
        2119,
        8670,
        8670
      ],
      "status": "IN_STOCK",
      "issued_fy": 42474,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        2180,
        2180,
        2180,
        2180,
        2180,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 3168,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        9100,
        9100,
        9100,
        9100,
        9100,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 12114,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 1265,
      "reorder_level": 100,
      "trend_7d": [
        208,
        208,
        208,
        208,
        208,
        1265,
        1265
      ],
      "status": "IN_STOCK",
      "issued_fy": 26946,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 453,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        453,
        453
      ],
      "status": "IN_STOCK",
      "issued_fy": 9159,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 672,
      "reorder_level": 100,
      "trend_7d": [
        12838,
        12838,
        12838,
        12838,
        12838,
        672,
        672
      ],
      "status": "IN_STOCK",
      "issued_fy": 2201,
      "pending_qc": 1329
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 662,
      "reorder_level": 100,
      "trend_7d": [
        16354,
        16354,
        16354,
        16354,
        16354,
        662,
        662
      ],
      "status": "IN_STOCK",
      "issued_fy": 19709,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 903,
      "reorder_level": 100,
      "trend_7d": [
        43886,
        43886,
        43886,
        43886,
        43886,
        903,
        903
      ],
      "status": "IN_STOCK",
      "issued_fy": 22468,
      "pending_qc": 5169
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 38654,
      "reorder_level": 100,
      "trend_7d": [
        40154,
        40154,
        39154,
        39154,
        39154,
        39154,
        38654
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        1057,
        1198,
        1191,
        1017,
        1117,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 149398,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        507,
        644,
        507,
        562,
        571,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 12321,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        1882,
        1882,
        1882,
        1882,
        1882,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 230,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-016",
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
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 45344,
      "reorder_level": 100,
      "trend_7d": [
        14530,
        14530,
        14530,
        14530,
        14530,
        45344,
        45344
      ],
      "status": "IN_STOCK",
      "issued_fy": 87840,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 45344,
      "reorder_level": 100,
      "trend_7d": [
        909,
        1006,
        1118,
        1149,
        1047,
        45344,
        45344
      ],
      "status": "IN_STOCK",
      "issued_fy": 87840,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 29471,
      "reorder_level": 100,
      "trend_7d": [
        29471,
        29471,
        29471,
        29471,
        29471,
        29471,
        29471
      ],
      "status": "IN_STOCK",
      "issued_fy": 19919,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 15933,
      "reorder_level": 100,
      "trend_7d": [
        1800,
        1800,
        1800,
        1800,
        1800,
        15933,
        15933
      ],
      "status": "IN_STOCK",
      "issued_fy": 97538,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 16074,
      "reorder_level": 100,
      "trend_7d": [
        41200,
        41200,
        41200,
        41200,
        41200,
        16074,
        16074
      ],
      "status": "IN_STOCK",
      "issued_fy": 28726,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 6170,
      "reorder_level": 100,
      "trend_7d": [
        6170,
        6170,
        6170,
        6170,
        6170,
        6170,
        6170
      ],
      "status": "IN_STOCK",
      "issued_fy": 3420,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 41227,
      "reorder_level": 100,
      "trend_7d": [
        78462,
        78462,
        78462,
        78462,
        78462,
        41227,
        41227
      ],
      "status": "IN_STOCK",
      "issued_fy": 87304,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 216,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        216,
        216
      ],
      "status": "IN_STOCK",
      "issued_fy": 14770,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 126180,
      "reorder_level": 150,
      "trend_7d": [
        131180,
        131180,
        131180,
        131180,
        126180,
        126180,
        126180
      ],
      "status": "IN_STOCK",
      "issued_fy": 115871,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 38600,
      "reorder_level": 100,
      "trend_7d": [
        250,
        250,
        250,
        250,
        250,
        38600,
        38600
      ],
      "status": "IN_STOCK",
      "issued_fy": 281800,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 5235,
      "reorder_level": 100,
      "trend_7d": [
        5235,
        5235,
        5235,
        5235,
        5235,
        5235,
        5235
      ],
      "status": "IN_STOCK",
      "issued_fy": 1983,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 91548,
      "reorder_level": 150,
      "trend_7d": [
        18,
        18,
        18,
        18,
        18,
        91548,
        91548
      ],
      "status": "IN_STOCK",
      "issued_fy": 58472,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 86,
      "reorder_level": 150,
      "trend_7d": [
        1426,
        1406,
        1209,
        1402,
        1322,
        86,
        86
      ],
      "status": "LOW_STOCK",
      "issued_fy": 3758,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 225819,
      "reorder_level": 150,
      "trend_7d": [
        225819,
        225819,
        225819,
        225819,
        225819,
        225819,
        225819
      ],
      "status": "IN_STOCK",
      "issued_fy": 182310,
      "pending_qc": 15100
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 534,
      "reorder_level": 100,
      "trend_7d": [
        559,
        486,
        552,
        478,
        523,
        516,
        534
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 15,
      "reorder_level": 150,
      "trend_7d": [
        1906,
        1906,
        1906,
        1906,
        1906,
        15,
        15
      ],
      "status": "LOW_STOCK",
      "issued_fy": 49485,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 4512,
      "reorder_level": 100,
      "trend_7d": [
        4512,
        4512,
        4512,
        4512,
        4512,
        4512,
        4512
      ],
      "status": "IN_STOCK",
      "issued_fy": 14196,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 94440,
      "reorder_level": 100,
      "trend_7d": [
        94440,
        94440,
        94440,
        94440,
        94440,
        94440,
        94440
      ],
      "status": "IN_STOCK",
      "issued_fy": 22232,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 9142,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        9142,
        9142
      ],
      "status": "IN_STOCK",
      "issued_fy": 16302,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 11712,
      "reorder_level": 100,
      "trend_7d": [
        11732,
        11732,
        11732,
        11732,
        11712,
        11712,
        11712
      ],
      "status": "IN_STOCK",
      "issued_fy": 31459,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 2622,
      "reorder_level": 100,
      "trend_7d": [
        2622,
        2622,
        2622,
        2622,
        2622,
        2622,
        2622
      ],
      "status": "IN_STOCK",
      "issued_fy": 5753,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 8097,
      "reorder_level": 100,
      "trend_7d": [
        63,
        65,
        57,
        55,
        64,
        8097,
        8097
      ],
      "status": "IN_STOCK",
      "issued_fy": 32060,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 2390,
      "reorder_level": 100,
      "trend_7d": [
        2390,
        2390,
        2390,
        2390,
        2390,
        2390,
        2390
      ],
      "status": "IN_STOCK",
      "issued_fy": 6731,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 3820,
      "reorder_level": 100,
      "trend_7d": [
        7,
        7,
        7,
        7,
        7,
        3820,
        3820
      ],
      "status": "IN_STOCK",
      "issued_fy": 4060,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 339,
      "reorder_level": 100,
      "trend_7d": [
        339,
        339,
        339,
        339,
        339,
        339,
        339
      ],
      "status": "IN_STOCK",
      "issued_fy": 571,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 3505,
      "reorder_level": 100,
      "trend_7d": [
        1810,
        1810,
        1810,
        1810,
        1810,
        3505,
        3505
      ],
      "status": "IN_STOCK",
      "issued_fy": 3636,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-043",
      "qty_packs": 52,
      "reorder_level": 100,
      "trend_7d": [
        55,
        56,
        60,
        58,
        49,
        50,
        52
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-044",
      "qty_packs": 581,
      "reorder_level": 100,
      "trend_7d": [
        526,
        526,
        642,
        505,
        515,
        497,
        581
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        956,
        840,
        865,
        712,
        834,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 30,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 10,
      "reorder_level": 100,
      "trend_7d": [
        6100,
        6100,
        6100,
        6100,
        6100,
        10,
        10
      ],
      "status": "LOW_STOCK",
      "issued_fy": 875,
      "pending_qc": 1379
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 839,
      "reorder_level": 150,
      "trend_7d": [
        839,
        839,
        839,
        839,
        839,
        839,
        839
      ],
      "status": "IN_STOCK",
      "issued_fy": 3041,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 1308,
      "reorder_level": 150,
      "trend_7d": [
        1051,
        1051,
        1051,
        1051,
        1051,
        1308,
        1308
      ],
      "status": "IN_STOCK",
      "issued_fy": 1810,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        2592,
        2592,
        2592,
        2592,
        2592,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 0,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 368,
      "reorder_level": 150,
      "trend_7d": [
        368,
        368,
        368,
        368,
        368,
        368,
        368
      ],
      "status": "IN_STOCK",
      "issued_fy": 772,
      "pending_qc": 0
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 199,
      "reorder_level": 60,
      "trend_7d": [
        228,
        221,
        216,
        191,
        209,
        185,
        199
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 468,
      "reorder_level": 80,
      "trend_7d": [
        441,
        399,
        457,
        508,
        413,
        461,
        468
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 419,
      "reorder_level": 60,
      "trend_7d": [
        415,
        376,
        436,
        413,
        484,
        492,
        419
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 456,
      "reorder_level": 60,
      "trend_7d": [
        513,
        498,
        436,
        461,
        501,
        500,
        456
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 364,
      "reorder_level": 60,
      "trend_7d": [
        352,
        344,
        417,
        346,
        348,
        312,
        364
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 177,
      "reorder_level": 80,
      "trend_7d": [
        152,
        168,
        176,
        208,
        168,
        193,
        177
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 146,
      "reorder_level": 60,
      "trend_7d": [
        134,
        154,
        153,
        125,
        164,
        131,
        146
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 288,
      "reorder_level": 60,
      "trend_7d": [
        279,
        266,
        315,
        328,
        315,
        335,
        288
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 29,
      "reorder_level": 60,
      "trend_7d": [
        24,
        29,
        31,
        33,
        34,
        31,
        29
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 400,
      "reorder_level": 60,
      "trend_7d": [
        409,
        457,
        465,
        443,
        414,
        429,
        400
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 50,
      "reorder_level": 60,
      "trend_7d": [
        56,
        50,
        49,
        58,
        57,
        42,
        50
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 297,
      "reorder_level": 60,
      "trend_7d": [
        263,
        284,
        254,
        287,
        318,
        306,
        297
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 365,
      "reorder_level": 60,
      "trend_7d": [
        396,
        328,
        347,
        368,
        354,
        425,
        365
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 270,
      "reorder_level": 60,
      "trend_7d": [
        267,
        278,
        270,
        308,
        279,
        243,
        270
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 28,
      "reorder_level": 60,
      "trend_7d": [
        29,
        27,
        29,
        24,
        27,
        32,
        28
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 29,
      "reorder_level": 80,
      "trend_7d": [
        34,
        34,
        29,
        29,
        31,
        30,
        29
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 322,
      "reorder_level": 60,
      "trend_7d": [
        337,
        325,
        371,
        286,
        314,
        351,
        322
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 395,
      "reorder_level": 60,
      "trend_7d": [
        410,
        427,
        362,
        403,
        370,
        380,
        395
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 268,
      "reorder_level": 60,
      "trend_7d": [
        252,
        309,
        272,
        305,
        291,
        258,
        268
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 229,
      "reorder_level": 60,
      "trend_7d": [
        247,
        236,
        217,
        196,
        213,
        214,
        229
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-021",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 397,
      "reorder_level": 60,
      "trend_7d": [
        390,
        340,
        402,
        365,
        411,
        419,
        397
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-023",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-024",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 163,
      "reorder_level": 80,
      "trend_7d": [
        174,
        177,
        159,
        152,
        174,
        174,
        163
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 388,
      "reorder_level": 60,
      "trend_7d": [
        372,
        408,
        419,
        354,
        454,
        403,
        388
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-027",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 362,
      "reorder_level": 80,
      "trend_7d": [
        406,
        357,
        363,
        376,
        349,
        317,
        362
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 12,
      "reorder_level": 80,
      "trend_7d": [
        11,
        11,
        10,
        11,
        13,
        11,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 27,
      "reorder_level": 80,
      "trend_7d": [
        27,
        28,
        27,
        25,
        30,
        31,
        27
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-031",
      "qty_packs": 410,
      "reorder_level": 60,
      "trend_7d": [
        401,
        379,
        375,
        452,
        372,
        474,
        410
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-032",
      "qty_packs": 596,
      "reorder_level": 80,
      "trend_7d": [
        625,
        556,
        612,
        653,
        695,
        609,
        596
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-033",
      "qty_packs": 54,
      "reorder_level": 60,
      "trend_7d": [
        54,
        46,
        46,
        63,
        63,
        57,
        54
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-034",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-035",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-036",
      "qty_packs": 315,
      "reorder_level": 60,
      "trend_7d": [
        275,
        362,
        331,
        331,
        310,
        335,
        315
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-037",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-038",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-039",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-040",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-041",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-042",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-043",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-044",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-045",
      "qty_packs": 251,
      "reorder_level": 60,
      "trend_7d": [
        244,
        236,
        254,
        214,
        252,
        246,
        251
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-046",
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
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-047",
      "qty_packs": 609,
      "reorder_level": 80,
      "trend_7d": [
        662,
        561,
        622,
        543,
        664,
        568,
        609
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-048",
      "qty_packs": 301,
      "reorder_level": 80,
      "trend_7d": [
        264,
        287,
        306,
        279,
        289,
        271,
        301
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-049",
      "qty_packs": 530,
      "reorder_level": 80,
      "trend_7d": [
        494,
        513,
        594,
        525,
        589,
        505,
        530
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-MC-01",
      "edl_code": "EDL-050",
      "qty_packs": 191,
      "reorder_level": 80,
      "trend_7d": [
        171,
        167,
        211,
        184,
        208,
        173,
        191
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 42,
      "reorder_level": 30,
      "trend_7d": [
        38,
        48,
        39,
        47,
        39,
        36,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 87,
      "reorder_level": 40,
      "trend_7d": [
        93,
        87,
        101,
        94,
        96,
        80,
        87
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 51,
      "reorder_level": 30,
      "trend_7d": [
        53,
        58,
        57,
        46,
        45,
        59,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 52,
      "reorder_level": 30,
      "trend_7d": [
        44,
        46,
        58,
        58,
        60,
        54,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 131,
      "reorder_level": 30,
      "trend_7d": [
        149,
        113,
        131,
        151,
        142,
        131,
        131
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 84,
      "reorder_level": 40,
      "trend_7d": [
        90,
        91,
        81,
        97,
        85,
        79,
        84
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 100,
      "reorder_level": 30,
      "trend_7d": [
        111,
        102,
        95,
        111,
        110,
        102,
        100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 108,
      "reorder_level": 30,
      "trend_7d": [
        111,
        122,
        109,
        108,
        126,
        111,
        108
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 92,
      "reorder_level": 30,
      "trend_7d": [
        95,
        80,
        94,
        87,
        85,
        79,
        92
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 84,
      "reorder_level": 30,
      "trend_7d": [
        88,
        81,
        89,
        74,
        80,
        91,
        84
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 95,
      "reorder_level": 30,
      "trend_7d": [
        96,
        80,
        96,
        84,
        96,
        93,
        95
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 116,
      "reorder_level": 30,
      "trend_7d": [
        106,
        121,
        117,
        108,
        130,
        120,
        116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 91,
      "reorder_level": 30,
      "trend_7d": [
        99,
        88,
        97,
        99,
        79,
        80,
        91
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 125,
      "reorder_level": 30,
      "trend_7d": [
        119,
        114,
        109,
        126,
        137,
        131,
        125
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        4,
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
      "edl_code": "EDL-016",
      "qty_packs": 96,
      "reorder_level": 40,
      "trend_7d": [
        109,
        87,
        90,
        112,
        110,
        98,
        96
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 112,
      "reorder_level": 30,
      "trend_7d": [
        117,
        97,
        123,
        95,
        108,
        103,
        112
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 96,
      "reorder_level": 30,
      "trend_7d": [
        109,
        99,
        107,
        109,
        83,
        82,
        96
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "qty_packs": 98,
      "reorder_level": 30,
      "trend_7d": [
        100,
        86,
        91,
        110,
        86,
        115,
        98
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 108,
      "reorder_level": 30,
      "trend_7d": [
        110,
        122,
        105,
        103,
        120,
        118,
        108
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 95,
      "reorder_level": 30,
      "trend_7d": [
        82,
        84,
        96,
        108,
        87,
        95,
        95
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 141,
      "reorder_level": 30,
      "trend_7d": [
        164,
        155,
        121,
        132,
        130,
        125,
        141
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 60,
      "reorder_level": 40,
      "trend_7d": [
        65,
        62,
        53,
        53,
        62,
        64,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 117,
      "reorder_level": 30,
      "trend_7d": [
        133,
        133,
        101,
        134,
        121,
        108,
        117
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 115,
      "reorder_level": 30,
      "trend_7d": [
        117,
        116,
        105,
        124,
        116,
        134,
        115
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 127,
      "reorder_level": 40,
      "trend_7d": [
        149,
        119,
        130,
        129,
        149,
        133,
        127
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 163,
      "reorder_level": 40,
      "trend_7d": [
        178,
        188,
        141,
        191,
        185,
        180,
        163
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 35,
      "reorder_level": 40,
      "trend_7d": [
        40,
        31,
        33,
        37,
        31,
        32,
        35
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 149,
      "reorder_level": 30,
      "trend_7d": [
        161,
        145,
        136,
        171,
        139,
        165,
        149
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 138,
      "reorder_level": 40,
      "trend_7d": [
        157,
        130,
        149,
        118,
        141,
        143,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 48,
      "reorder_level": 30,
      "trend_7d": [
        42,
        53,
        42,
        41,
        40,
        48,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-034",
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
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-035",
      "qty_packs": 144,
      "reorder_level": 30,
      "trend_7d": [
        127,
        131,
        124,
        138,
        153,
        147,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 55,
      "reorder_level": 30,
      "trend_7d": [
        55,
        53,
        64,
        59,
        58,
        50,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 9,
      "reorder_level": 30,
      "trend_7d": [
        8,
        8,
        8,
        8,
        8,
        8,
        9
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 54,
      "reorder_level": 30,
      "trend_7d": [
        62,
        60,
        50,
        59,
        60,
        58,
        54
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 63,
      "reorder_level": 30,
      "trend_7d": [
        61,
        54,
        72,
        72,
        59,
        56,
        63
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-040",
      "qty_packs": 13,
      "reorder_level": 30,
      "trend_7d": [
        12,
        11,
        15,
        11,
        14,
        11,
        13
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 141,
      "reorder_level": 30,
      "trend_7d": [
        145,
        124,
        145,
        160,
        125,
        121,
        141
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 100,
      "reorder_level": 30,
      "trend_7d": [
        101,
        97,
        109,
        88,
        113,
        108,
        100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 88,
      "reorder_level": 30,
      "trend_7d": [
        80,
        75,
        91,
        102,
        77,
        101,
        88
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 24,
      "reorder_level": 30,
      "trend_7d": [
        23,
        23,
        23,
        22,
        24,
        21,
        24
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-045",
      "qty_packs": 19,
      "reorder_level": 30,
      "trend_7d": [
        20,
        19,
        18,
        18,
        16,
        19,
        19
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 11,
      "reorder_level": 30,
      "trend_7d": [
        10,
        12,
        12,
        11,
        9,
        12,
        11
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 131,
      "reorder_level": 40,
      "trend_7d": [
        140,
        119,
        112,
        141,
        130,
        145,
        131
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 163,
      "reorder_level": 40,
      "trend_7d": [
        142,
        185,
        142,
        173,
        163,
        157,
        163
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 115,
      "reorder_level": 40,
      "trend_7d": [
        106,
        116,
        135,
        103,
        124,
        117,
        115
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-01",
      "edl_code": "EDL-050",
      "qty_packs": 178,
      "reorder_level": 40,
      "trend_7d": [
        180,
        175,
        172,
        192,
        203,
        183,
        178
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-001",
      "qty_packs": 66,
      "reorder_level": 30,
      "trend_7d": [
        62,
        61,
        76,
        76,
        73,
        63,
        66
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-002",
      "qty_packs": 188,
      "reorder_level": 40,
      "trend_7d": [
        195,
        200,
        212,
        208,
        180,
        162,
        188
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-003",
      "qty_packs": 143,
      "reorder_level": 30,
      "trend_7d": [
        154,
        129,
        156,
        134,
        129,
        132,
        143
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-004",
      "qty_packs": 129,
      "reorder_level": 30,
      "trend_7d": [
        144,
        145,
        131,
        117,
        116,
        145,
        129
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-005",
      "qty_packs": 145,
      "reorder_level": 30,
      "trend_7d": [
        144,
        145,
        141,
        163,
        129,
        163,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-006",
      "qty_packs": 113,
      "reorder_level": 40,
      "trend_7d": [
        98,
        105,
        108,
        109,
        98,
        103,
        113
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-007",
      "qty_packs": 85,
      "reorder_level": 30,
      "trend_7d": [
        99,
        72,
        93,
        94,
        91,
        79,
        85
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-008",
      "qty_packs": 144,
      "reorder_level": 30,
      "trend_7d": [
        130,
        135,
        156,
        148,
        137,
        147,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-009",
      "qty_packs": 109,
      "reorder_level": 30,
      "trend_7d": [
        117,
        125,
        127,
        102,
        110,
        120,
        109
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-010",
      "qty_packs": 115,
      "reorder_level": 30,
      "trend_7d": [
        133,
        104,
        125,
        114,
        117,
        110,
        115
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-011",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        4,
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
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-012",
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
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-013",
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
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-014",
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
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-015",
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
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-016",
      "qty_packs": 62,
      "reorder_level": 40,
      "trend_7d": [
        71,
        59,
        61,
        53,
        72,
        68,
        62
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-017",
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
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-018",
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
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-019",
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
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-020",
      "qty_packs": 87,
      "reorder_level": 30,
      "trend_7d": [
        97,
        99,
        78,
        97,
        89,
        76,
        87
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-021",
      "qty_packs": 60,
      "reorder_level": 30,
      "trend_7d": [
        68,
        59,
        63,
        51,
        69,
        57,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-022",
      "qty_packs": 117,
      "reorder_level": 30,
      "trend_7d": [
        103,
        108,
        106,
        135,
        111,
        110,
        117
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-023",
      "qty_packs": 54,
      "reorder_level": 30,
      "trend_7d": [
        49,
        48,
        52,
        49,
        60,
        63,
        54
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-024",
      "qty_packs": 75,
      "reorder_level": 30,
      "trend_7d": [
        84,
        73,
        68,
        67,
        84,
        85,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-025",
      "qty_packs": 125,
      "reorder_level": 40,
      "trend_7d": [
        135,
        112,
        111,
        135,
        123,
        142,
        125
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-026",
      "qty_packs": 121,
      "reorder_level": 30,
      "trend_7d": [
        110,
        129,
        115,
        113,
        115,
        139,
        121
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-027",
      "qty_packs": 100,
      "reorder_level": 30,
      "trend_7d": [
        94,
        112,
        99,
        115,
        92,
        99,
        100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-028",
      "qty_packs": 117,
      "reorder_level": 40,
      "trend_7d": [
        123,
        109,
        128,
        122,
        122,
        105,
        117
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-029",
      "qty_packs": 93,
      "reorder_level": 40,
      "trend_7d": [
        79,
        95,
        92,
        100,
        90,
        84,
        93
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-030",
      "qty_packs": 162,
      "reorder_level": 40,
      "trend_7d": [
        156,
        163,
        146,
        152,
        172,
        168,
        162
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-031",
      "qty_packs": 149,
      "reorder_level": 30,
      "trend_7d": [
        141,
        148,
        150,
        150,
        128,
        136,
        149
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-032",
      "qty_packs": 196,
      "reorder_level": 40,
      "trend_7d": [
        182,
        200,
        218,
        205,
        186,
        201,
        196
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-033",
      "qty_packs": 70,
      "reorder_level": 30,
      "trend_7d": [
        68,
        79,
        74,
        80,
        71,
        72,
        70
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-034",
      "qty_packs": 19,
      "reorder_level": 30,
      "trend_7d": [
        19,
        19,
        17,
        17,
        21,
        20,
        19
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-035",
      "qty_packs": 40,
      "reorder_level": 30,
      "trend_7d": [
        47,
        39,
        37,
        38,
        38,
        36,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-036",
      "qty_packs": 97,
      "reorder_level": 30,
      "trend_7d": [
        92,
        110,
        103,
        88,
        86,
        106,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-037",
      "qty_packs": 125,
      "reorder_level": 30,
      "trend_7d": [
        117,
        134,
        124,
        144,
        138,
        130,
        125
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-038",
      "qty_packs": 50,
      "reorder_level": 30,
      "trend_7d": [
        54,
        44,
        56,
        53,
        43,
        49,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-039",
      "qty_packs": 98,
      "reorder_level": 30,
      "trend_7d": [
        94,
        92,
        113,
        96,
        102,
        112,
        98
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-040",
      "qty_packs": 84,
      "reorder_level": 30,
      "trend_7d": [
        81,
        85,
        81,
        97,
        78,
        93,
        84
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-041",
      "qty_packs": 97,
      "reorder_level": 30,
      "trend_7d": [
        89,
        92,
        86,
        109,
        100,
        87,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-042",
      "qty_packs": 98,
      "reorder_level": 30,
      "trend_7d": [
        101,
        102,
        90,
        106,
        96,
        111,
        98
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-043",
      "qty_packs": 139,
      "reorder_level": 30,
      "trend_7d": [
        154,
        143,
        158,
        153,
        134,
        148,
        139
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-044",
      "qty_packs": 134,
      "reorder_level": 30,
      "trend_7d": [
        129,
        135,
        115,
        149,
        126,
        120,
        134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-045",
      "qty_packs": 116,
      "reorder_level": 30,
      "trend_7d": [
        108,
        104,
        100,
        125,
        117,
        118,
        116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-046",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-047",
      "qty_packs": 31,
      "reorder_level": 40,
      "trend_7d": [
        30,
        30,
        34,
        32,
        31,
        30,
        31
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-048",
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
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-049",
      "qty_packs": 70,
      "reorder_level": 40,
      "trend_7d": [
        82,
        75,
        74,
        65,
        66,
        71,
        70
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-CHC-02",
      "edl_code": "EDL-050",
      "qty_packs": 118,
      "reorder_level": 40,
      "trend_7d": [
        134,
        138,
        131,
        115,
        120,
        129,
        118
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 55,
      "reorder_level": 15,
      "trend_7d": [
        58,
        59,
        55,
        49,
        54,
        49,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 27,
      "reorder_level": 20,
      "trend_7d": [
        30,
        26,
        27,
        24,
        31,
        24,
        27
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 30,
      "reorder_level": 15,
      "trend_7d": [
        30,
        34,
        29,
        33,
        28,
        29,
        30
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 56,
      "reorder_level": 15,
      "trend_7d": [
        54,
        54,
        50,
        47,
        49,
        59,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 0,
      "reorder_level": 20,
      "trend_7d": [
        5,
        4,
        4,
        4,
        4,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 50,
      "reorder_level": 15,
      "trend_7d": [
        52,
        45,
        44,
        57,
        49,
        46,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 52,
      "reorder_level": 15,
      "trend_7d": [
        55,
        51,
        56,
        48,
        52,
        53,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 46,
      "reorder_level": 15,
      "trend_7d": [
        50,
        45,
        39,
        46,
        45,
        46,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 54,
      "reorder_level": 15,
      "trend_7d": [
        53,
        55,
        63,
        59,
        56,
        56,
        54
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 41,
      "reorder_level": 15,
      "trend_7d": [
        38,
        44,
        48,
        44,
        42,
        37,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 46,
      "reorder_level": 20,
      "trend_7d": [
        47,
        50,
        44,
        50,
        40,
        49,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 41,
      "reorder_level": 15,
      "trend_7d": [
        40,
        43,
        44,
        39,
        39,
        36,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 53,
      "reorder_level": 15,
      "trend_7d": [
        48,
        59,
        45,
        53,
        59,
        58,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 10,
      "reorder_level": 15,
      "trend_7d": [
        8,
        10,
        11,
        9,
        9,
        8,
        10
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 5,
      "reorder_level": 15,
      "trend_7d": [
        4,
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
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 36,
      "reorder_level": 15,
      "trend_7d": [
        32,
        36,
        34,
        34,
        31,
        32,
        36
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 47,
      "reorder_level": 15,
      "trend_7d": [
        43,
        55,
        43,
        44,
        48,
        47,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 58,
      "reorder_level": 15,
      "trend_7d": [
        54,
        59,
        61,
        49,
        64,
        67,
        58
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 23,
      "reorder_level": 15,
      "trend_7d": [
        20,
        24,
        26,
        23,
        26,
        20,
        23
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 39,
      "reorder_level": 15,
      "trend_7d": [
        44,
        41,
        37,
        33,
        44,
        41,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 78,
      "reorder_level": 20,
      "trend_7d": [
        90,
        86,
        78,
        84,
        72,
        81,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 53,
      "reorder_level": 20,
      "trend_7d": [
        56,
        61,
        58,
        60,
        57,
        51,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 24,
      "reorder_level": 15,
      "trend_7d": [
        27,
        23,
        23,
        20,
        23,
        26,
        24
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 37,
      "reorder_level": 20,
      "trend_7d": [
        34,
        39,
        31,
        43,
        36,
        36,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 32,
      "reorder_level": 15,
      "trend_7d": [
        37,
        34,
        37,
        31,
        28,
        30,
        32
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 51,
      "reorder_level": 15,
      "trend_7d": [
        48,
        56,
        60,
        45,
        43,
        44,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 42,
      "reorder_level": 15,
      "trend_7d": [
        47,
        36,
        44,
        49,
        41,
        41,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 47,
      "reorder_level": 15,
      "trend_7d": [
        41,
        44,
        45,
        42,
        44,
        44,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-039",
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
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 8,
      "reorder_level": 15,
      "trend_7d": [
        8,
        7,
        8,
        9,
        7,
        8,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 59,
      "reorder_level": 15,
      "trend_7d": [
        64,
        61,
        52,
        61,
        58,
        51,
        59
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 0,
      "reorder_level": 15,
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
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 53,
      "reorder_level": 15,
      "trend_7d": [
        49,
        58,
        55,
        46,
        46,
        49,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 48,
      "reorder_level": 15,
      "trend_7d": [
        49,
        48,
        53,
        47,
        43,
        44,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 61,
      "reorder_level": 20,
      "trend_7d": [
        65,
        57,
        68,
        56,
        53,
        56,
        61
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 56,
      "reorder_level": 20,
      "trend_7d": [
        64,
        62,
        49,
        49,
        56,
        53,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BSP-PHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 46,
      "reorder_level": 20,
      "trend_7d": [
        41,
        44,
        44,
        41,
        45,
        43,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 7259,
      "reorder_level": 100,
      "trend_7d": [
        243531,
        243531,
        243531,
        243531,
        243031,
        7259,
        7259
      ],
      "status": "IN_STOCK",
      "issued_fy": 91575,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 4616,
      "reorder_level": 150,
      "trend_7d": [
        4916,
        4916,
        4916,
        4916,
        4616,
        4616,
        4616
      ],
      "status": "IN_STOCK",
      "issued_fy": 58778,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 254,
      "reorder_level": 100,
      "trend_7d": [
        254,
        254,
        254,
        254,
        254,
        254,
        254
      ],
      "status": "IN_STOCK",
      "issued_fy": 12933,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 608,
      "reorder_level": 100,
      "trend_7d": [
        76,
        76,
        76,
        76,
        76,
        608,
        608
      ],
      "status": "IN_STOCK",
      "issued_fy": 43046,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 23,
      "reorder_level": 100,
      "trend_7d": [
        500,
        500,
        500,
        500,
        500,
        23,
        23
      ],
      "status": "LOW_STOCK",
      "issued_fy": 3069,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 930,
      "reorder_level": 150,
      "trend_7d": [
        980,
        980,
        980,
        980,
        930,
        930,
        930
      ],
      "status": "IN_STOCK",
      "issued_fy": 29370,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 979,
      "reorder_level": 100,
      "trend_7d": [
        5590,
        5590,
        5590,
        5590,
        5590,
        979,
        979
      ],
      "status": "IN_STOCK",
      "issued_fy": 31839,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 1786,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        1786,
        1786
      ],
      "status": "IN_STOCK",
      "issued_fy": 10707,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 1383,
      "reorder_level": 100,
      "trend_7d": [
        4366,
        4366,
        4366,
        4366,
        4266,
        1383,
        1383
      ],
      "status": "IN_STOCK",
      "issued_fy": 2796,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 288,
      "reorder_level": 100,
      "trend_7d": [
        16782,
        16782,
        16782,
        16782,
        16782,
        288,
        288
      ],
      "status": "IN_STOCK",
      "issued_fy": 16041,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 1261,
      "reorder_level": 100,
      "trend_7d": [
        13373,
        13373,
        13373,
        13373,
        13313,
        1261,
        1261
      ],
      "status": "IN_STOCK",
      "issued_fy": 24281,
      "pending_qc": 2699
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 26844,
      "reorder_level": 100,
      "trend_7d": [
        28914,
        28914,
        26914,
        26914,
        26914,
        26914,
        26844
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 2495,
      "reorder_level": 100,
      "trend_7d": [
        495,
        495,
        495,
        495,
        2495,
        2495,
        2495
      ],
      "status": "IN_STOCK",
      "issued_fy": 195905,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 7366,
      "reorder_level": 100,
      "trend_7d": [
        7416,
        7416,
        7416,
        7416,
        7366,
        7366,
        7366
      ],
      "status": "IN_STOCK",
      "issued_fy": 24847,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        1069,
        1069,
        1069,
        1069,
        1069,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 586,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 1199,
      "reorder_level": 150,
      "trend_7d": [
        1223,
        1083,
        1352,
        1106,
        1334,
        1203,
        1199
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 23386,
      "reorder_level": 100,
      "trend_7d": [
        4900,
        4900,
        4900,
        4900,
        4900,
        23386,
        23386
      ],
      "status": "IN_STOCK",
      "issued_fy": 123709,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 23386,
      "reorder_level": 100,
      "trend_7d": [
        605,
        632,
        588,
        510,
        593,
        23386,
        23386
      ],
      "status": "IN_STOCK",
      "issued_fy": 123709,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 7393,
      "reorder_level": 100,
      "trend_7d": [
        7443,
        7443,
        7443,
        7443,
        7393,
        7393,
        7393
      ],
      "status": "IN_STOCK",
      "issued_fy": 36985,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 14977,
      "reorder_level": 100,
      "trend_7d": [
        50,
        50,
        50,
        50,
        50,
        14977,
        14977
      ],
      "status": "IN_STOCK",
      "issued_fy": 166665,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 13669,
      "reorder_level": 100,
      "trend_7d": [
        4000,
        4000,
        4000,
        4000,
        4000,
        13669,
        13669
      ],
      "status": "IN_STOCK",
      "issued_fy": 27196,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 9485,
      "reorder_level": 100,
      "trend_7d": [
        8832,
        8832,
        8832,
        8832,
        9485,
        9485,
        9485
      ],
      "status": "IN_STOCK",
      "issued_fy": 6916,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 30461,
      "reorder_level": 100,
      "trend_7d": [
        74888,
        74888,
        74888,
        74888,
        74888,
        30461,
        30461
      ],
      "status": "IN_STOCK",
      "issued_fy": 92961,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        690,
        652,
        666,
        610,
        678,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 35,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 31930,
      "reorder_level": 150,
      "trend_7d": [
        37030,
        37030,
        37030,
        37030,
        31930,
        31930,
        31930
      ],
      "status": "IN_STOCK",
      "issued_fy": 141310,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        670,
        700,
        665,
        654,
        770,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 0,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 321,
      "reorder_level": 100,
      "trend_7d": [
        21,
        321,
        321,
        321,
        321,
        321,
        321
      ],
      "status": "IN_STOCK",
      "issued_fy": 1703,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 27374,
      "reorder_level": 150,
      "trend_7d": [
        18,
        18,
        18,
        18,
        18,
        27374,
        27374
      ],
      "status": "IN_STOCK",
      "issued_fy": 74480,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 4836,
      "reorder_level": 150,
      "trend_7d": [
        894,
        1098,
        874,
        1083,
        962,
        4836,
        4836
      ],
      "status": "IN_STOCK",
      "issued_fy": 3544,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 83423,
      "reorder_level": 150,
      "trend_7d": [
        83623,
        83623,
        83623,
        83623,
        83423,
        83423,
        83423
      ],
      "status": "IN_STOCK",
      "issued_fy": 229715,
      "pending_qc": 26170
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 55,
      "reorder_level": 100,
      "trend_7d": [
        52,
        48,
        53,
        59,
        50,
        47,
        55
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        8,
        8,
        8,
        8,
        8,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 67010,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 209,
      "reorder_level": 100,
      "trend_7d": [
        209,
        209,
        209,
        209,
        209,
        209,
        209
      ],
      "status": "IN_STOCK",
      "issued_fy": 9711,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 9157,
      "reorder_level": 100,
      "trend_7d": [
        9157,
        9157,
        9157,
        9157,
        9157,
        9157,
        9157
      ],
      "status": "IN_STOCK",
      "issued_fy": 100991,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 13334,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        13334,
        13334
      ],
      "status": "IN_STOCK",
      "issued_fy": 16334,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 7844,
      "reorder_level": 100,
      "trend_7d": [
        7879,
        7879,
        7879,
        7879,
        7844,
        7844,
        7844
      ],
      "status": "IN_STOCK",
      "issued_fy": 38061,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 1581,
      "reorder_level": 100,
      "trend_7d": [
        1582,
        1582,
        1582,
        1582,
        1581,
        1581,
        1581
      ],
      "status": "IN_STOCK",
      "issued_fy": 7329,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 846,
      "reorder_level": 100,
      "trend_7d": [
        97,
        97,
        79,
        78,
        89,
        846,
        846
      ],
      "status": "IN_STOCK",
      "issued_fy": 24340,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 699,
      "reorder_level": 100,
      "trend_7d": [
        699,
        699,
        699,
        699,
        699,
        699,
        699
      ],
      "status": "IN_STOCK",
      "issued_fy": 7890,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 2164,
      "reorder_level": 100,
      "trend_7d": [
        6,
        6,
        6,
        6,
        6,
        2164,
        2164
      ],
      "status": "IN_STOCK",
      "issued_fy": 3399,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        96,
        100,
        97,
        83,
        90,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 0,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        18,
        18,
        18,
        18,
        18,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 3630,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-043",
      "qty_packs": 1154,
      "reorder_level": 100,
      "trend_7d": [
        1161,
        1038,
        1100,
        1334,
        1026,
        1058,
        1154
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-044",
      "qty_packs": 685,
      "reorder_level": 100,
      "trend_7d": [
        798,
        711,
        597,
        736,
        737,
        663,
        685
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        504,
        505,
        527,
        450,
        488,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 130,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 63,
      "reorder_level": 100,
      "trend_7d": [
        3735,
        3735,
        3735,
        3735,
        3735,
        63,
        63
      ],
      "status": "LOW_STOCK",
      "issued_fy": 1817,
      "pending_qc": 1539
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        300,
        300,
        300,
        300,
        300,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 0,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 4366,
      "reorder_level": 150,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        4366,
        4366
      ],
      "status": "IN_STOCK",
      "issued_fy": 2500,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        4629,
        4629,
        4629,
        4629,
        4039,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 4138,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 2159,
      "reorder_level": 150,
      "trend_7d": [
        2159,
        2159,
        2159,
        2159,
        2159,
        2159,
        2159
      ],
      "status": "IN_STOCK",
      "issued_fy": 2150,
      "pending_qc": 0
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-001",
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
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-002",
      "qty_packs": 492,
      "reorder_level": 80,
      "trend_7d": [
        521,
        560,
        509,
        512,
        451,
        575,
        492
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-003",
      "qty_packs": 0,
      "reorder_level": 60,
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
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-004",
      "qty_packs": 134,
      "reorder_level": 60,
      "trend_7d": [
        142,
        115,
        128,
        142,
        151,
        156,
        134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-005",
      "qty_packs": 145,
      "reorder_level": 60,
      "trend_7d": [
        170,
        164,
        142,
        137,
        161,
        147,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-006",
      "qty_packs": 193,
      "reorder_level": 80,
      "trend_7d": [
        169,
        166,
        198,
        217,
        189,
        192,
        193
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-007",
      "qty_packs": 15,
      "reorder_level": 60,
      "trend_7d": [
        16,
        15,
        13,
        16,
        16,
        16,
        15
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-008",
      "qty_packs": 232,
      "reorder_level": 60,
      "trend_7d": [
        255,
        239,
        263,
        242,
        205,
        216,
        232
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-009",
      "qty_packs": 335,
      "reorder_level": 60,
      "trend_7d": [
        393,
        288,
        302,
        290,
        370,
        305,
        335
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-010",
      "qty_packs": 143,
      "reorder_level": 60,
      "trend_7d": [
        121,
        148,
        149,
        158,
        140,
        146,
        143
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-011",
      "qty_packs": 273,
      "reorder_level": 60,
      "trend_7d": [
        242,
        285,
        261,
        281,
        266,
        313,
        273
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-012",
      "qty_packs": 42,
      "reorder_level": 60,
      "trend_7d": [
        43,
        40,
        39,
        46,
        41,
        36,
        42
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-013",
      "qty_packs": 160,
      "reorder_level": 60,
      "trend_7d": [
        168,
        138,
        174,
        144,
        162,
        159,
        160
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-014",
      "qty_packs": 26,
      "reorder_level": 60,
      "trend_7d": [
        29,
        24,
        29,
        26,
        27,
        25,
        26
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-015",
      "qty_packs": 378,
      "reorder_level": 60,
      "trend_7d": [
        443,
        413,
        328,
        375,
        430,
        347,
        378
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-016",
      "qty_packs": 584,
      "reorder_level": 80,
      "trend_7d": [
        617,
        498,
        544,
        563,
        528,
        661,
        584
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-017",
      "qty_packs": 343,
      "reorder_level": 60,
      "trend_7d": [
        320,
        304,
        357,
        372,
        344,
        351,
        343
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-018",
      "qty_packs": 30,
      "reorder_level": 60,
      "trend_7d": [
        34,
        30,
        33,
        29,
        32,
        35,
        30
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-019",
      "qty_packs": 380,
      "reorder_level": 60,
      "trend_7d": [
        447,
        404,
        417,
        362,
        413,
        409,
        380
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-020",
      "qty_packs": 356,
      "reorder_level": 60,
      "trend_7d": [
        314,
        409,
        417,
        360,
        390,
        319,
        356
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-021",
      "qty_packs": 207,
      "reorder_level": 60,
      "trend_7d": [
        206,
        195,
        210,
        207,
        216,
        208,
        207
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-022",
      "qty_packs": 253,
      "reorder_level": 60,
      "trend_7d": [
        223,
        222,
        295,
        277,
        245,
        264,
        253
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-023",
      "qty_packs": 129,
      "reorder_level": 60,
      "trend_7d": [
        124,
        142,
        148,
        136,
        151,
        146,
        129
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-024",
      "qty_packs": 134,
      "reorder_level": 60,
      "trend_7d": [
        149,
        136,
        117,
        122,
        116,
        129,
        134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-025",
      "qty_packs": 234,
      "reorder_level": 80,
      "trend_7d": [
        210,
        244,
        210,
        250,
        237,
        202,
        234
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-026",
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
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-027",
      "qty_packs": 132,
      "reorder_level": 60,
      "trend_7d": [
        150,
        153,
        152,
        121,
        116,
        136,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-028",
      "qty_packs": 292,
      "reorder_level": 80,
      "trend_7d": [
        335,
        335,
        329,
        258,
        277,
        294,
        292
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-029",
      "qty_packs": 0,
      "reorder_level": 80,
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
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-030",
      "qty_packs": 66,
      "reorder_level": 80,
      "trend_7d": [
        67,
        56,
        68,
        70,
        64,
        69,
        66
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-031",
      "qty_packs": 120,
      "reorder_level": 60,
      "trend_7d": [
        103,
        116,
        107,
        111,
        111,
        128,
        120
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-032",
      "qty_packs": 34,
      "reorder_level": 80,
      "trend_7d": [
        32,
        30,
        36,
        38,
        39,
        32,
        34
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-033",
      "qty_packs": 413,
      "reorder_level": 60,
      "trend_7d": [
        399,
        394,
        435,
        373,
        392,
        379,
        413
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-034",
      "qty_packs": 298,
      "reorder_level": 60,
      "trend_7d": [
        322,
        320,
        342,
        314,
        337,
        263,
        298
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-035",
      "qty_packs": 218,
      "reorder_level": 60,
      "trend_7d": [
        202,
        236,
        224,
        212,
        199,
        208,
        218
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-036",
      "qty_packs": 368,
      "reorder_level": 60,
      "trend_7d": [
        335,
        419,
        314,
        394,
        391,
        416,
        368
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-037",
      "qty_packs": 36,
      "reorder_level": 60,
      "trend_7d": [
        37,
        39,
        42,
        40,
        36,
        34,
        36
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-038",
      "qty_packs": 358,
      "reorder_level": 60,
      "trend_7d": [
        408,
        344,
        358,
        332,
        398,
        346,
        358
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-039",
      "qty_packs": 276,
      "reorder_level": 60,
      "trend_7d": [
        262,
        316,
        298,
        303,
        236,
        270,
        276
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-040",
      "qty_packs": 54,
      "reorder_level": 60,
      "trend_7d": [
        51,
        62,
        47,
        51,
        50,
        56,
        54
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-041",
      "qty_packs": 27,
      "reorder_level": 60,
      "trend_7d": [
        31,
        26,
        30,
        27,
        31,
        23,
        27
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-042",
      "qty_packs": 185,
      "reorder_level": 60,
      "trend_7d": [
        160,
        205,
        175,
        184,
        188,
        195,
        185
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-043",
      "qty_packs": 357,
      "reorder_level": 60,
      "trend_7d": [
        334,
        365,
        351,
        381,
        391,
        370,
        357
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-044",
      "qty_packs": 455,
      "reorder_level": 60,
      "trend_7d": [
        518,
        423,
        483,
        488,
        514,
        528,
        455
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-045",
      "qty_packs": 270,
      "reorder_level": 60,
      "trend_7d": [
        316,
        237,
        249,
        229,
        300,
        297,
        270
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-046",
      "qty_packs": 149,
      "reorder_level": 60,
      "trend_7d": [
        149,
        146,
        161,
        150,
        147,
        170,
        149
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-047",
      "qty_packs": 481,
      "reorder_level": 80,
      "trend_7d": [
        534,
        531,
        489,
        418,
        441,
        479,
        481
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-048",
      "qty_packs": 402,
      "reorder_level": 80,
      "trend_7d": [
        401,
        388,
        416,
        457,
        382,
        441,
        402
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-049",
      "qty_packs": 186,
      "reorder_level": 80,
      "trend_7d": [
        164,
        206,
        198,
        168,
        196,
        169,
        186
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-DH-01",
      "edl_code": "EDL-050",
      "qty_packs": 482,
      "reorder_level": 80,
      "trend_7d": [
        415,
        423,
        488,
        509,
        494,
        538,
        482
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 87,
      "reorder_level": 30,
      "trend_7d": [
        95,
        90,
        100,
        97,
        91,
        85,
        87
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 69,
      "reorder_level": 40,
      "trend_7d": [
        71,
        79,
        80,
        70,
        71,
        68,
        69
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 96,
      "reorder_level": 30,
      "trend_7d": [
        96,
        101,
        89,
        108,
        110,
        89,
        96
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 85,
      "reorder_level": 30,
      "trend_7d": [
        99,
        78,
        94,
        89,
        95,
        96,
        85
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 110,
      "reorder_level": 40,
      "trend_7d": [
        95,
        111,
        114,
        125,
        100,
        127,
        110
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 41,
      "reorder_level": 30,
      "trend_7d": [
        46,
        41,
        37,
        43,
        37,
        45,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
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
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 65,
      "reorder_level": 30,
      "trend_7d": [
        72,
        74,
        58,
        58,
        66,
        74,
        65
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 138,
      "reorder_level": 30,
      "trend_7d": [
        142,
        138,
        157,
        126,
        140,
        128,
        138
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 81,
      "reorder_level": 30,
      "trend_7d": [
        77,
        76,
        91,
        84,
        71,
        85,
        81
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 98,
      "reorder_level": 30,
      "trend_7d": [
        103,
        90,
        106,
        103,
        102,
        83,
        98
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 42,
      "reorder_level": 30,
      "trend_7d": [
        39,
        48,
        41,
        48,
        44,
        36,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 56,
      "reorder_level": 30,
      "trend_7d": [
        51,
        49,
        61,
        58,
        54,
        59,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 99,
      "reorder_level": 30,
      "trend_7d": [
        113,
        115,
        100,
        108,
        109,
        105,
        99
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 24,
      "reorder_level": 40,
      "trend_7d": [
        20,
        27,
        23,
        25,
        23,
        27,
        24
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 85,
      "reorder_level": 30,
      "trend_7d": [
        88,
        89,
        75,
        96,
        99,
        90,
        85
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 23,
      "reorder_level": 30,
      "trend_7d": [
        22,
        23,
        23,
        20,
        21,
        25,
        23
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 130,
      "reorder_level": 30,
      "trend_7d": [
        133,
        149,
        112,
        134,
        125,
        144,
        130
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 57,
      "reorder_level": 30,
      "trend_7d": [
        62,
        62,
        62,
        48,
        55,
        59,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 48,
      "reorder_level": 30,
      "trend_7d": [
        48,
        42,
        45,
        54,
        42,
        54,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 116,
      "reorder_level": 30,
      "trend_7d": [
        114,
        125,
        116,
        126,
        132,
        109,
        116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 97,
      "reorder_level": 30,
      "trend_7d": [
        103,
        90,
        100,
        83,
        89,
        96,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 48,
      "reorder_level": 30,
      "trend_7d": [
        49,
        55,
        51,
        42,
        52,
        48,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 94,
      "reorder_level": 40,
      "trend_7d": [
        88,
        93,
        99,
        102,
        100,
        110,
        94
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 8,
      "reorder_level": 30,
      "trend_7d": [
        8,
        8,
        7,
        8,
        8,
        8,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-027",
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
      "edl_code": "EDL-028",
      "qty_packs": 182,
      "reorder_level": 40,
      "trend_7d": [
        172,
        196,
        203,
        183,
        189,
        194,
        182
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 68,
      "reorder_level": 40,
      "trend_7d": [
        68,
        67,
        63,
        72,
        69,
        58,
        68
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 145,
      "reorder_level": 40,
      "trend_7d": [
        143,
        138,
        134,
        133,
        153,
        130,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 79,
      "reorder_level": 30,
      "trend_7d": [
        72,
        73,
        82,
        78,
        82,
        70,
        79
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 193,
      "reorder_level": 40,
      "trend_7d": [
        171,
        209,
        206,
        185,
        192,
        197,
        193
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 90,
      "reorder_level": 30,
      "trend_7d": [
        101,
        85,
        82,
        100,
        88,
        90,
        90
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 130,
      "reorder_level": 30,
      "trend_7d": [
        118,
        110,
        148,
        151,
        124,
        121,
        130
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-035",
      "qty_packs": 20,
      "reorder_level": 30,
      "trend_7d": [
        21,
        17,
        18,
        22,
        17,
        18,
        20
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 140,
      "reorder_level": 30,
      "trend_7d": [
        124,
        149,
        151,
        161,
        136,
        146,
        140
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 80,
      "reorder_level": 30,
      "trend_7d": [
        89,
        74,
        81,
        75,
        82,
        70,
        80
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 93,
      "reorder_level": 30,
      "trend_7d": [
        83,
        100,
        89,
        108,
        103,
        82,
        93
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-040",
      "qty_packs": 49,
      "reorder_level": 30,
      "trend_7d": [
        51,
        56,
        51,
        52,
        53,
        52,
        49
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 46,
      "reorder_level": 30,
      "trend_7d": [
        39,
        48,
        46,
        45,
        53,
        43,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-042",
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
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 123,
      "reorder_level": 30,
      "trend_7d": [
        121,
        130,
        126,
        131,
        124,
        117,
        123
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 99,
      "reorder_level": 30,
      "trend_7d": [
        88,
        96,
        95,
        87,
        98,
        94,
        99
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-045",
      "qty_packs": 18,
      "reorder_level": 30,
      "trend_7d": [
        18,
        16,
        18,
        19,
        15,
        18,
        18
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 67,
      "reorder_level": 30,
      "trend_7d": [
        78,
        64,
        78,
        67,
        67,
        75,
        67
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 97,
      "reorder_level": 40,
      "trend_7d": [
        104,
        100,
        109,
        95,
        92,
        83,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 51,
      "reorder_level": 40,
      "trend_7d": [
        58,
        49,
        45,
        55,
        44,
        47,
        51
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 171,
      "reorder_level": 40,
      "trend_7d": [
        164,
        196,
        193,
        160,
        189,
        181,
        171
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-01",
      "edl_code": "EDL-050",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-001",
      "qty_packs": 145,
      "reorder_level": 30,
      "trend_7d": [
        126,
        170,
        150,
        125,
        123,
        159,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-002",
      "qty_packs": 0,
      "reorder_level": 40,
      "trend_7d": [
        4,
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
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-003",
      "qty_packs": 56,
      "reorder_level": 30,
      "trend_7d": [
        59,
        64,
        58,
        65,
        58,
        57,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-004",
      "qty_packs": 7,
      "reorder_level": 30,
      "trend_7d": [
        8,
        6,
        6,
        6,
        7,
        7,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-005",
      "qty_packs": 82,
      "reorder_level": 30,
      "trend_7d": [
        72,
        85,
        89,
        92,
        88,
        69,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-006",
      "qty_packs": 192,
      "reorder_level": 40,
      "trend_7d": [
        198,
        201,
        207,
        218,
        187,
        183,
        192
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-007",
      "qty_packs": 61,
      "reorder_level": 30,
      "trend_7d": [
        53,
        58,
        66,
        65,
        61,
        64,
        61
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-008",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        4,
        5,
        5,
        4,
        4,
        4,
        0
      ],
      "status": "OUT_OF_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-009",
      "qty_packs": 110,
      "reorder_level": 30,
      "trend_7d": [
        117,
        123,
        120,
        102,
        129,
        115,
        110
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-010",
      "qty_packs": 95,
      "reorder_level": 30,
      "trend_7d": [
        108,
        88,
        104,
        109,
        99,
        85,
        95
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-011",
      "qty_packs": 103,
      "reorder_level": 30,
      "trend_7d": [
        97,
        103,
        116,
        109,
        100,
        108,
        103
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-012",
      "qty_packs": 6,
      "reorder_level": 30,
      "trend_7d": [
        5,
        5,
        5,
        5,
        6,
        6,
        6
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-013",
      "qty_packs": 129,
      "reorder_level": 30,
      "trend_7d": [
        139,
        142,
        151,
        147,
        151,
        127,
        129
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-014",
      "qty_packs": 113,
      "reorder_level": 30,
      "trend_7d": [
        112,
        129,
        114,
        110,
        124,
        99,
        113
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-015",
      "qty_packs": 59,
      "reorder_level": 30,
      "trend_7d": [
        69,
        68,
        57,
        65,
        50,
        54,
        59
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-016",
      "qty_packs": 67,
      "reorder_level": 40,
      "trend_7d": [
        57,
        61,
        64,
        70,
        74,
        62,
        67
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-017",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-018",
      "qty_packs": 87,
      "reorder_level": 30,
      "trend_7d": [
        101,
        89,
        78,
        82,
        93,
        100,
        87
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-019",
      "qty_packs": 117,
      "reorder_level": 30,
      "trend_7d": [
        127,
        102,
        115,
        107,
        118,
        131,
        117
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-020",
      "qty_packs": 137,
      "reorder_level": 30,
      "trend_7d": [
        129,
        150,
        138,
        142,
        127,
        127,
        137
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-021",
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
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-022",
      "qty_packs": 16,
      "reorder_level": 30,
      "trend_7d": [
        15,
        13,
        16,
        14,
        14,
        15,
        16
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-023",
      "qty_packs": 50,
      "reorder_level": 30,
      "trend_7d": [
        52,
        56,
        44,
        44,
        47,
        45,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-024",
      "qty_packs": 100,
      "reorder_level": 30,
      "trend_7d": [
        105,
        106,
        92,
        113,
        90,
        101,
        100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-025",
      "qty_packs": 62,
      "reorder_level": 40,
      "trend_7d": [
        56,
        56,
        70,
        59,
        63,
        60,
        62
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-026",
      "qty_packs": 118,
      "reorder_level": 30,
      "trend_7d": [
        109,
        130,
        109,
        116,
        122,
        101,
        118
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-027",
      "qty_packs": 75,
      "reorder_level": 30,
      "trend_7d": [
        75,
        88,
        84,
        65,
        85,
        78,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-028",
      "qty_packs": 147,
      "reorder_level": 40,
      "trend_7d": [
        173,
        150,
        131,
        128,
        142,
        145,
        147
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-029",
      "qty_packs": 71,
      "reorder_level": 40,
      "trend_7d": [
        75,
        64,
        77,
        65,
        80,
        62,
        71
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-030",
      "qty_packs": 87,
      "reorder_level": 40,
      "trend_7d": [
        76,
        83,
        98,
        84,
        83,
        96,
        87
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-031",
      "qty_packs": 47,
      "reorder_level": 30,
      "trend_7d": [
        41,
        49,
        50,
        52,
        54,
        42,
        47
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-032",
      "qty_packs": 122,
      "reorder_level": 40,
      "trend_7d": [
        130,
        143,
        121,
        113,
        114,
        128,
        122
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-033",
      "qty_packs": 77,
      "reorder_level": 30,
      "trend_7d": [
        69,
        69,
        75,
        85,
        75,
        90,
        77
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-034",
      "qty_packs": 68,
      "reorder_level": 30,
      "trend_7d": [
        79,
        70,
        63,
        72,
        77,
        75,
        68
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-035",
      "qty_packs": 18,
      "reorder_level": 30,
      "trend_7d": [
        20,
        16,
        19,
        19,
        18,
        18,
        18
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-036",
      "qty_packs": 110,
      "reorder_level": 30,
      "trend_7d": [
        126,
        118,
        124,
        108,
        122,
        100,
        110
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-037",
      "qty_packs": 73,
      "reorder_level": 30,
      "trend_7d": [
        77,
        83,
        63,
        64,
        78,
        75,
        73
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-038",
      "qty_packs": 79,
      "reorder_level": 30,
      "trend_7d": [
        72,
        80,
        82,
        87,
        82,
        83,
        79
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-039",
      "qty_packs": 147,
      "reorder_level": 30,
      "trend_7d": [
        132,
        143,
        153,
        136,
        127,
        155,
        147
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-040",
      "qty_packs": 93,
      "reorder_level": 30,
      "trend_7d": [
        101,
        82,
        98,
        86,
        106,
        106,
        93
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-041",
      "qty_packs": 127,
      "reorder_level": 30,
      "trend_7d": [
        119,
        131,
        132,
        126,
        129,
        123,
        127
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-042",
      "qty_packs": 42,
      "reorder_level": 30,
      "trend_7d": [
        47,
        36,
        47,
        38,
        39,
        45,
        42
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-043",
      "qty_packs": 83,
      "reorder_level": 30,
      "trend_7d": [
        95,
        84,
        75,
        95,
        87,
        80,
        83
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-044",
      "qty_packs": 125,
      "reorder_level": 30,
      "trend_7d": [
        136,
        113,
        128,
        113,
        139,
        137,
        125
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-045",
      "qty_packs": 133,
      "reorder_level": 30,
      "trend_7d": [
        123,
        115,
        137,
        124,
        151,
        138,
        133
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-046",
      "qty_packs": 110,
      "reorder_level": 30,
      "trend_7d": [
        123,
        94,
        95,
        97,
        125,
        101,
        110
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-047",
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
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-048",
      "qty_packs": 90,
      "reorder_level": 40,
      "trend_7d": [
        90,
        90,
        85,
        77,
        92,
        76,
        90
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-049",
      "qty_packs": 86,
      "reorder_level": 40,
      "trend_7d": [
        88,
        91,
        99,
        80,
        87,
        85,
        86
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-CHC-02",
      "edl_code": "EDL-050",
      "qty_packs": 97,
      "reorder_level": 40,
      "trend_7d": [
        109,
        110,
        92,
        102,
        86,
        108,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 38,
      "reorder_level": 15,
      "trend_7d": [
        43,
        40,
        33,
        34,
        40,
        44,
        38
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 50,
      "reorder_level": 20,
      "trend_7d": [
        44,
        49,
        44,
        56,
        55,
        55,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 35,
      "reorder_level": 15,
      "trend_7d": [
        36,
        29,
        39,
        35,
        37,
        30,
        35
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 25,
      "reorder_level": 15,
      "trend_7d": [
        29,
        26,
        25,
        28,
        24,
        23,
        25
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 52,
      "reorder_level": 20,
      "trend_7d": [
        52,
        54,
        59,
        49,
        59,
        44,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 20,
      "reorder_level": 15,
      "trend_7d": [
        19,
        19,
        20,
        19,
        18,
        20,
        20
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 23,
      "reorder_level": 15,
      "trend_7d": [
        21,
        19,
        19,
        21,
        21,
        23,
        23
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 59,
      "reorder_level": 15,
      "trend_7d": [
        60,
        68,
        52,
        56,
        63,
        62,
        59
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 52,
      "reorder_level": 15,
      "trend_7d": [
        48,
        50,
        45,
        48,
        53,
        47,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 22,
      "reorder_level": 15,
      "trend_7d": [
        21,
        21,
        20,
        21,
        25,
        18,
        22
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 28,
      "reorder_level": 15,
      "trend_7d": [
        28,
        31,
        31,
        29,
        31,
        27,
        28
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 22,
      "reorder_level": 15,
      "trend_7d": [
        19,
        21,
        20,
        23,
        25,
        18,
        22
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 53,
      "reorder_level": 20,
      "trend_7d": [
        48,
        55,
        54,
        53,
        61,
        58,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 48,
      "reorder_level": 15,
      "trend_7d": [
        50,
        53,
        49,
        54,
        47,
        48,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 10,
      "reorder_level": 15,
      "trend_7d": [
        9,
        10,
        9,
        8,
        10,
        10,
        10
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 23,
      "reorder_level": 15,
      "trend_7d": [
        19,
        21,
        21,
        25,
        21,
        21,
        23
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 45,
      "reorder_level": 15,
      "trend_7d": [
        49,
        50,
        45,
        42,
        49,
        49,
        45
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 23,
      "reorder_level": 15,
      "trend_7d": [
        20,
        21,
        27,
        25,
        23,
        25,
        23
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 40,
      "reorder_level": 15,
      "trend_7d": [
        36,
        42,
        45,
        38,
        46,
        41,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 30,
      "reorder_level": 15,
      "trend_7d": [
        30,
        35,
        26,
        33,
        33,
        26,
        30
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 23,
      "reorder_level": 15,
      "trend_7d": [
        23,
        21,
        20,
        21,
        19,
        23,
        23
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 24,
      "reorder_level": 15,
      "trend_7d": [
        22,
        27,
        27,
        25,
        26,
        26,
        24
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 27,
      "reorder_level": 20,
      "trend_7d": [
        29,
        28,
        24,
        23,
        24,
        27,
        27
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 34,
      "reorder_level": 20,
      "trend_7d": [
        29,
        40,
        34,
        33,
        29,
        29,
        34
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 12,
      "reorder_level": 15,
      "trend_7d": [
        11,
        13,
        11,
        13,
        11,
        12,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 0,
      "reorder_level": 20,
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
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 57,
      "reorder_level": 15,
      "trend_7d": [
        62,
        55,
        54,
        54,
        54,
        58,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 39,
      "reorder_level": 15,
      "trend_7d": [
        35,
        36,
        36,
        36,
        38,
        35,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 25,
      "reorder_level": 15,
      "trend_7d": [
        24,
        27,
        21,
        23,
        25,
        24,
        25
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 37,
      "reorder_level": 15,
      "trend_7d": [
        40,
        33,
        43,
        32,
        34,
        35,
        37
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 3,
      "reorder_level": 15,
      "trend_7d": [
        4,
        4,
        5,
        5,
        5,
        5,
        3
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 6,
      "reorder_level": 15,
      "trend_7d": [
        6,
        6,
        6,
        5,
        5,
        5,
        6
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-041",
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
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 36,
      "reorder_level": 15,
      "trend_7d": [
        34,
        36,
        37,
        34,
        38,
        36,
        36
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 43,
      "reorder_level": 15,
      "trend_7d": [
        50,
        46,
        40,
        37,
        39,
        44,
        43
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 39,
      "reorder_level": 15,
      "trend_7d": [
        34,
        35,
        44,
        42,
        44,
        38,
        39
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 35,
      "reorder_level": 15,
      "trend_7d": [
        38,
        37,
        40,
        34,
        37,
        40,
        35
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 35,
      "reorder_level": 20,
      "trend_7d": [
        32,
        30,
        40,
        32,
        37,
        34,
        35
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 78,
      "reorder_level": 20,
      "trend_7d": [
        80,
        89,
        85,
        71,
        70,
        70,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "DRG-PHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 56,
      "reorder_level": 20,
      "trend_7d": [
        58,
        59,
        60,
        61,
        49,
        58,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 8294,
      "reorder_level": 100,
      "trend_7d": [
        18112,
        18112,
        18112,
        18112,
        18112,
        8294,
        8294
      ],
      "status": "IN_STOCK",
      "issued_fy": 78510,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        432,
        503,
        511,
        558,
        489,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 27274,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        4580,
        4580,
        4580,
        4580,
        4580,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 9267,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 600,
      "reorder_level": 100,
      "trend_7d": [
        2000,
        2000,
        2000,
        2000,
        1800,
        600,
        600
      ],
      "status": "IN_STOCK",
      "issued_fy": 25595,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        932,
        955,
        1172,
        1157,
        1033,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 2134,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        1488,
        1165,
        1147,
        1479,
        1331,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 21970,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        4020,
        4020,
        4020,
        4020,
        4020,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 19621,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 2031,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        2031,
        2031
      ],
      "status": "IN_STOCK",
      "issued_fy": 7984,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 280,
      "reorder_level": 100,
      "trend_7d": [
        6886,
        6886,
        6886,
        6886,
        6886,
        280,
        280
      ],
      "status": "IN_STOCK",
      "issued_fy": 1836,
      "pending_qc": 1569
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        40,
        45,
        49,
        41,
        46,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 12976,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 4721,
      "reorder_level": 100,
      "trend_7d": [
        132269,
        132269,
        132269,
        132269,
        132269,
        4721,
        4721
      ],
      "status": "IN_STOCK",
      "issued_fy": 20875,
      "pending_qc": 2557
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 827,
      "reorder_level": 100,
      "trend_7d": [
        1707,
        1707,
        1707,
        1707,
        1707,
        1707,
        827
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        852,
        778,
        889,
        720,
        837,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 120900,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        443,
        542,
        519,
        524,
        483,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 9249,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 1738,
      "reorder_level": 100,
      "trend_7d": [
        2645,
        2645,
        2645,
        2645,
        2645,
        1738,
        1738
      ],
      "status": "IN_STOCK",
      "issued_fy": 2608,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 739,
      "reorder_level": 150,
      "trend_7d": [
        698,
        645,
        647,
        639,
        772,
        765,
        739
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 48799,
      "reorder_level": 100,
      "trend_7d": [
        48799,
        48799,
        48799,
        48799,
        48799,
        48799,
        48799
      ],
      "status": "IN_STOCK",
      "issued_fy": 57571,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 48799,
      "reorder_level": 100,
      "trend_7d": [
        419,
        545,
        415,
        522,
        479,
        48799,
        48799
      ],
      "status": "IN_STOCK",
      "issued_fy": 57571,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 16465,
      "reorder_level": 100,
      "trend_7d": [
        16465,
        16465,
        16465,
        16465,
        16465,
        16465,
        16465
      ],
      "status": "IN_STOCK",
      "issued_fy": 15713,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 10625,
      "reorder_level": 100,
      "trend_7d": [
        500,
        500,
        500,
        500,
        500,
        10625,
        10625
      ],
      "status": "IN_STOCK",
      "issued_fy": 107927,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 9097,
      "reorder_level": 100,
      "trend_7d": [
        9099,
        9099,
        9099,
        9099,
        9097,
        9097,
        9097
      ],
      "status": "IN_STOCK",
      "issued_fy": 19007,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        624,
        544,
        672,
        589,
        603,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 4458,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 19403,
      "reorder_level": 100,
      "trend_7d": [
        31330,
        31330,
        31330,
        31330,
        31330,
        19403,
        19403
      ],
      "status": "IN_STOCK",
      "issued_fy": 77193,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        4,
        5,
        5,
        5,
        0,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 2826,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 134800,
      "reorder_level": 150,
      "trend_7d": [
        139800,
        139800,
        139800,
        139800,
        134800,
        134800,
        134800
      ],
      "status": "IN_STOCK",
      "issued_fy": 129780,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 2000,
      "reorder_level": 100,
      "trend_7d": [
        2000,
        2000,
        2000,
        2000,
        2000,
        2000,
        2000
      ],
      "status": "IN_STOCK",
      "issued_fy": 25000,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 515,
      "reorder_level": 100,
      "trend_7d": [
        520,
        520,
        520,
        520,
        515,
        515,
        515
      ],
      "status": "IN_STOCK",
      "issued_fy": 2792,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 40606,
      "reorder_level": 150,
      "trend_7d": [
        24644,
        24644,
        24644,
        24644,
        24644,
        40606,
        40606
      ],
      "status": "IN_STOCK",
      "issued_fy": 61073,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 555,
      "reorder_level": 150,
      "trend_7d": [
        1621,
        1237,
        1373,
        1220,
        1405,
        555,
        555
      ],
      "status": "IN_STOCK",
      "issued_fy": 4085,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 81700,
      "reorder_level": 150,
      "trend_7d": [
        81800,
        81800,
        81800,
        81800,
        81700,
        81700,
        81700
      ],
      "status": "IN_STOCK",
      "issued_fy": 170790,
      "pending_qc": 18112
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 852,
      "reorder_level": 100,
      "trend_7d": [
        964,
        868,
        970,
        850,
        751,
        892,
        852
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        138560,
        138560,
        138560,
        138560,
        137960,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 38485,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 782,
      "reorder_level": 100,
      "trend_7d": [
        782,
        782,
        782,
        782,
        782,
        782,
        782
      ],
      "status": "IN_STOCK",
      "issued_fy": 5340,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 69799,
      "reorder_level": 100,
      "trend_7d": [
        69799,
        69799,
        69799,
        69799,
        69799,
        69799,
        69799
      ],
      "status": "IN_STOCK",
      "issued_fy": 24684,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 9058,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        9058,
        9058
      ],
      "status": "IN_STOCK",
      "issued_fy": 10830,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 4922,
      "reorder_level": 100,
      "trend_7d": [
        5422,
        5422,
        5422,
        5422,
        4922,
        4922,
        4922
      ],
      "status": "IN_STOCK",
      "issued_fy": 27004,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 641,
      "reorder_level": 100,
      "trend_7d": [
        661,
        661,
        661,
        661,
        641,
        641,
        641
      ],
      "status": "IN_STOCK",
      "issued_fy": 3559,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 1438,
      "reorder_level": 100,
      "trend_7d": [
        525,
        431,
        487,
        423,
        472,
        1438,
        1438
      ],
      "status": "IN_STOCK",
      "issued_fy": 22944,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 661,
      "reorder_level": 100,
      "trend_7d": [
        671,
        671,
        671,
        671,
        661,
        661,
        661
      ],
      "status": "IN_STOCK",
      "issued_fy": 4808,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 1359,
      "reorder_level": 100,
      "trend_7d": [
        1429,
        1429,
        1429,
        1429,
        1359,
        1359,
        1359
      ],
      "status": "IN_STOCK",
      "issued_fy": 2088,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        5,
        4,
        4,
        5,
        0,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 76,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 4633,
      "reorder_level": 100,
      "trend_7d": [
        99,
        99,
        99,
        99,
        99,
        4633,
        4633
      ],
      "status": "IN_STOCK",
      "issued_fy": 1193,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-043",
      "qty_packs": 650,
      "reorder_level": 100,
      "trend_7d": [
        723,
        679,
        764,
        715,
        663,
        568,
        650
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-044",
      "qty_packs": 305,
      "reorder_level": 100,
      "trend_7d": [
        290,
        337,
        293,
        266,
        318,
        298,
        305
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        569,
        588,
        634,
        627,
        564,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 402,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 100,
      "pending_qc": 2609
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        903,
        1076,
        932,
        973,
        1048,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 0,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 5468,
      "reorder_level": 150,
      "trend_7d": [
        5468,
        5468,
        5468,
        5468,
        5468,
        5468,
        5468
      ],
      "status": "IN_STOCK",
      "issued_fy": 1805,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        958,
        972,
        1131,
        1058,
        1032,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 0,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 2,
      "reorder_level": 150,
      "trend_7d": [
        2,
        2,
        2,
        2,
        2,
        2,
        2
      ],
      "status": "LOW_STOCK",
      "issued_fy": 440,
      "pending_qc": 0
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 381,
      "reorder_level": 60,
      "trend_7d": [
        332,
        376,
        369,
        324,
        382,
        366,
        381
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 596,
      "reorder_level": 80,
      "trend_7d": [
        581,
        678,
        655,
        518,
        662,
        572,
        596
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 164,
      "reorder_level": 60,
      "trend_7d": [
        146,
        158,
        168,
        167,
        174,
        154,
        164
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 267,
      "reorder_level": 60,
      "trend_7d": [
        268,
        232,
        242,
        253,
        275,
        296,
        267
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 184,
      "reorder_level": 60,
      "trend_7d": [
        182,
        184,
        178,
        174,
        187,
        205,
        184
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 313,
      "reorder_level": 80,
      "trend_7d": [
        307,
        284,
        322,
        355,
        324,
        323,
        313
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 250,
      "reorder_level": 60,
      "trend_7d": [
        235,
        252,
        243,
        289,
        287,
        271,
        250
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 332,
      "reorder_level": 60,
      "trend_7d": [
        389,
        373,
        331,
        298,
        377,
        360,
        332
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 132,
      "reorder_level": 60,
      "trend_7d": [
        120,
        126,
        152,
        150,
        143,
        116,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 379,
      "reorder_level": 60,
      "trend_7d": [
        440,
        425,
        341,
        446,
        421,
        348,
        379
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 188,
      "reorder_level": 60,
      "trend_7d": [
        196,
        213,
        202,
        219,
        197,
        217,
        188
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 251,
      "reorder_level": 60,
      "trend_7d": [
        248,
        229,
        266,
        249,
        292,
        278,
        251
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 25,
      "reorder_level": 60,
      "trend_7d": [
        27,
        24,
        29,
        29,
        21,
        28,
        25
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 206,
      "reorder_level": 60,
      "trend_7d": [
        223,
        184,
        214,
        180,
        212,
        175,
        206
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 369,
      "reorder_level": 60,
      "trend_7d": [
        421,
        383,
        423,
        366,
        401,
        371,
        369
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 198,
      "reorder_level": 80,
      "trend_7d": [
        223,
        193,
        185,
        188,
        228,
        221,
        198
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 423,
      "reorder_level": 60,
      "trend_7d": [
        411,
        373,
        455,
        390,
        491,
        426,
        423
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 124,
      "reorder_level": 60,
      "trend_7d": [
        144,
        114,
        141,
        137,
        120,
        114,
        124
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 434,
      "reorder_level": 60,
      "trend_7d": [
        498,
        497,
        410,
        436,
        391,
        461,
        434
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 218,
      "reorder_level": 60,
      "trend_7d": [
        192,
        196,
        238,
        210,
        198,
        215,
        218
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 189,
      "reorder_level": 60,
      "trend_7d": [
        173,
        194,
        212,
        204,
        184,
        196,
        189
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 436,
      "reorder_level": 60,
      "trend_7d": [
        461,
        493,
        468,
        398,
        481,
        459,
        436
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 428,
      "reorder_level": 60,
      "trend_7d": [
        465,
        423,
        452,
        437,
        398,
        479,
        428
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 215,
      "reorder_level": 60,
      "trend_7d": [
        196,
        215,
        242,
        218,
        186,
        187,
        215
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 636,
      "reorder_level": 80,
      "trend_7d": [
        687,
        653,
        628,
        698,
        733,
        709,
        636
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 369,
      "reorder_level": 60,
      "trend_7d": [
        389,
        417,
        393,
        404,
        323,
        373,
        369
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 398,
      "reorder_level": 60,
      "trend_7d": [
        397,
        393,
        404,
        457,
        387,
        379,
        398
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 216,
      "reorder_level": 80,
      "trend_7d": [
        239,
        218,
        199,
        218,
        240,
        251,
        216
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 500,
      "reorder_level": 80,
      "trend_7d": [
        458,
        478,
        557,
        566,
        551,
        501,
        500
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 294,
      "reorder_level": 80,
      "trend_7d": [
        271,
        256,
        250,
        266,
        326,
        296,
        294
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-031",
      "qty_packs": 131,
      "reorder_level": 60,
      "trend_7d": [
        113,
        136,
        132,
        134,
        154,
        113,
        131
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-032",
      "qty_packs": 316,
      "reorder_level": 80,
      "trend_7d": [
        295,
        331,
        366,
        280,
        342,
        277,
        316
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-033",
      "qty_packs": 148,
      "reorder_level": 60,
      "trend_7d": [
        146,
        139,
        171,
        143,
        131,
        158,
        148
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-034",
      "qty_packs": 206,
      "reorder_level": 60,
      "trend_7d": [
        193,
        207,
        225,
        237,
        199,
        232,
        206
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-035",
      "qty_packs": 451,
      "reorder_level": 60,
      "trend_7d": [
        436,
        413,
        521,
        462,
        483,
        494,
        451
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-036",
      "qty_packs": 384,
      "reorder_level": 60,
      "trend_7d": [
        379,
        359,
        393,
        348,
        411,
        422,
        384
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-037",
      "qty_packs": 469,
      "reorder_level": 60,
      "trend_7d": [
        550,
        490,
        475,
        404,
        415,
        440,
        469
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-038",
      "qty_packs": 355,
      "reorder_level": 60,
      "trend_7d": [
        331,
        330,
        314,
        350,
        304,
        363,
        355
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-039",
      "qty_packs": 177,
      "reorder_level": 60,
      "trend_7d": [
        200,
        166,
        181,
        199,
        165,
        178,
        177
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-040",
      "qty_packs": 359,
      "reorder_level": 60,
      "trend_7d": [
        324,
        321,
        413,
        395,
        385,
        396,
        359
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-041",
      "qty_packs": 308,
      "reorder_level": 60,
      "trend_7d": [
        318,
        333,
        302,
        302,
        307,
        261,
        308
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-042",
      "qty_packs": 313,
      "reorder_level": 60,
      "trend_7d": [
        331,
        359,
        340,
        323,
        341,
        289,
        313
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-043",
      "qty_packs": 354,
      "reorder_level": 60,
      "trend_7d": [
        410,
        346,
        402,
        408,
        314,
        408,
        354
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-044",
      "qty_packs": 364,
      "reorder_level": 60,
      "trend_7d": [
        382,
        381,
        345,
        408,
        338,
        372,
        364
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-045",
      "qty_packs": 477,
      "reorder_level": 60,
      "trend_7d": [
        544,
        501,
        545,
        453,
        474,
        421,
        477
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-046",
      "qty_packs": 130,
      "reorder_level": 60,
      "trend_7d": [
        127,
        121,
        153,
        145,
        134,
        123,
        130
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-047",
      "qty_packs": 461,
      "reorder_level": 80,
      "trend_7d": [
        421,
        469,
        503,
        411,
        504,
        413,
        461
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-048",
      "qty_packs": 563,
      "reorder_level": 80,
      "trend_7d": [
        525,
        641,
        521,
        610,
        517,
        580,
        563
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-049",
      "qty_packs": 298,
      "reorder_level": 80,
      "trend_7d": [
        266,
        270,
        307,
        268,
        262,
        346,
        298
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-MC-01",
      "edl_code": "EDL-050",
      "qty_packs": 162,
      "reorder_level": 80,
      "trend_7d": [
        151,
        159,
        161,
        153,
        157,
        164,
        162
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 127,
      "reorder_level": 30,
      "trend_7d": [
        112,
        143,
        122,
        110,
        111,
        148,
        127
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 119,
      "reorder_level": 40,
      "trend_7d": [
        125,
        125,
        117,
        124,
        117,
        130,
        119
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 105,
      "reorder_level": 30,
      "trend_7d": [
        94,
        89,
        105,
        117,
        98,
        110,
        105
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 26,
      "reorder_level": 30,
      "trend_7d": [
        25,
        24,
        27,
        24,
        30,
        24,
        26
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 143,
      "reorder_level": 30,
      "trend_7d": [
        162,
        143,
        135,
        155,
        151,
        137,
        143
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 182,
      "reorder_level": 40,
      "trend_7d": [
        192,
        163,
        166,
        212,
        171,
        182,
        182
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 5,
      "reorder_level": 30,
      "trend_7d": [
        5,
        5,
        5,
        4,
        5,
        5,
        5
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 94,
      "reorder_level": 30,
      "trend_7d": [
        106,
        93,
        89,
        107,
        90,
        80,
        94
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 41,
      "reorder_level": 30,
      "trend_7d": [
        46,
        41,
        42,
        46,
        35,
        45,
        41
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 60,
      "reorder_level": 30,
      "trend_7d": [
        54,
        52,
        51,
        65,
        66,
        57,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 141,
      "reorder_level": 30,
      "trend_7d": [
        144,
        130,
        157,
        121,
        127,
        146,
        141
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 99,
      "reorder_level": 30,
      "trend_7d": [
        102,
        116,
        92,
        108,
        102,
        84,
        99
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 116,
      "reorder_level": 30,
      "trend_7d": [
        122,
        132,
        116,
        127,
        125,
        105,
        116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 85,
      "reorder_level": 30,
      "trend_7d": [
        81,
        80,
        91,
        99,
        97,
        94,
        85
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 48,
      "reorder_level": 30,
      "trend_7d": [
        42,
        46,
        50,
        51,
        42,
        48,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 166,
      "reorder_level": 40,
      "trend_7d": [
        147,
        153,
        143,
        194,
        161,
        142,
        166
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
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
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 17,
      "reorder_level": 30,
      "trend_7d": [
        17,
        17,
        14,
        18,
        17,
        18,
        17
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 56,
      "reorder_level": 30,
      "trend_7d": [
        59,
        52,
        54,
        48,
        57,
        55,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 71,
      "reorder_level": 30,
      "trend_7d": [
        60,
        67,
        69,
        61,
        62,
        76,
        71
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 46,
      "reorder_level": 30,
      "trend_7d": [
        44,
        41,
        50,
        49,
        40,
        44,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 97,
      "reorder_level": 30,
      "trend_7d": [
        88,
        90,
        97,
        84,
        97,
        101,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 143,
      "reorder_level": 30,
      "trend_7d": [
        139,
        138,
        156,
        132,
        141,
        123,
        143
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 14,
      "reorder_level": 30,
      "trend_7d": [
        15,
        14,
        13,
        16,
        12,
        14,
        14
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 79,
      "reorder_level": 40,
      "trend_7d": [
        79,
        71,
        92,
        82,
        82,
        78,
        79
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 7,
      "reorder_level": 30,
      "trend_7d": [
        6,
        7,
        7,
        6,
        6,
        5,
        7
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 89,
      "reorder_level": 30,
      "trend_7d": [
        99,
        79,
        100,
        95,
        77,
        89,
        89
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 20,
      "reorder_level": 40,
      "trend_7d": [
        18,
        18,
        21,
        18,
        17,
        21,
        20
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 56,
      "reorder_level": 40,
      "trend_7d": [
        51,
        64,
        58,
        52,
        51,
        53,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 24,
      "reorder_level": 40,
      "trend_7d": [
        22,
        25,
        24,
        21,
        22,
        24,
        24
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 78,
      "reorder_level": 40,
      "trend_7d": [
        88,
        68,
        79,
        85,
        79,
        68,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 92,
      "reorder_level": 30,
      "trend_7d": [
        90,
        87,
        105,
        106,
        90,
        86,
        92
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 133,
      "reorder_level": 30,
      "trend_7d": [
        131,
        141,
        127,
        153,
        115,
        145,
        133
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-035",
      "qty_packs": 106,
      "reorder_level": 30,
      "trend_7d": [
        122,
        105,
        109,
        97,
        91,
        102,
        106
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-036",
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
      "edl_code": "EDL-037",
      "qty_packs": 60,
      "reorder_level": 30,
      "trend_7d": [
        56,
        55,
        62,
        57,
        64,
        51,
        60
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 99,
      "reorder_level": 30,
      "trend_7d": [
        86,
        106,
        103,
        99,
        97,
        93,
        99
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 23,
      "reorder_level": 30,
      "trend_7d": [
        25,
        24,
        25,
        25,
        24,
        21,
        23
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-040",
      "qty_packs": 139,
      "reorder_level": 30,
      "trend_7d": [
        147,
        160,
        121,
        136,
        162,
        146,
        139
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 71,
      "reorder_level": 30,
      "trend_7d": [
        68,
        62,
        62,
        83,
        69,
        78,
        71
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 26,
      "reorder_level": 30,
      "trend_7d": [
        27,
        23,
        27,
        27,
        29,
        22,
        26
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 108,
      "reorder_level": 30,
      "trend_7d": [
        103,
        115,
        124,
        113,
        94,
        112,
        108
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 124,
      "reorder_level": 30,
      "trend_7d": [
        136,
        129,
        129,
        122,
        132,
        122,
        124
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-045",
      "qty_packs": 124,
      "reorder_level": 30,
      "trend_7d": [
        144,
        133,
        141,
        131,
        130,
        127,
        124
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 56,
      "reorder_level": 30,
      "trend_7d": [
        60,
        64,
        52,
        65,
        65,
        63,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 111,
      "reorder_level": 40,
      "trend_7d": [
        94,
        120,
        109,
        96,
        123,
        106,
        111
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 133,
      "reorder_level": 40,
      "trend_7d": [
        137,
        117,
        141,
        124,
        134,
        156,
        133
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 155,
      "reorder_level": 40,
      "trend_7d": [
        139,
        170,
        146,
        170,
        171,
        143,
        155
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-01",
      "edl_code": "EDL-050",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-001",
      "qty_packs": 0,
      "reorder_level": 30,
      "trend_7d": [
        5,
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
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-002",
      "qty_packs": 90,
      "reorder_level": 40,
      "trend_7d": [
        96,
        105,
        104,
        77,
        83,
        78,
        90
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-003",
      "qty_packs": 144,
      "reorder_level": 30,
      "trend_7d": [
        164,
        135,
        156,
        145,
        166,
        138,
        144
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-004",
      "qty_packs": 111,
      "reorder_level": 30,
      "trend_7d": [
        99,
        112,
        123,
        112,
        126,
        112,
        111
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-005",
      "qty_packs": 118,
      "reorder_level": 30,
      "trend_7d": [
        106,
        116,
        132,
        104,
        121,
        102,
        118
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-006",
      "qty_packs": 182,
      "reorder_level": 40,
      "trend_7d": [
        198,
        176,
        167,
        159,
        203,
        180,
        182
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-007",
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
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-008",
      "qty_packs": 131,
      "reorder_level": 30,
      "trend_7d": [
        128,
        127,
        148,
        130,
        148,
        126,
        131
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-009",
      "qty_packs": 104,
      "reorder_level": 30,
      "trend_7d": [
        100,
        110,
        98,
        88,
        119,
        108,
        104
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-010",
      "qty_packs": 40,
      "reorder_level": 30,
      "trend_7d": [
        41,
        36,
        40,
        37,
        41,
        43,
        40
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-011",
      "qty_packs": 16,
      "reorder_level": 30,
      "trend_7d": [
        14,
        18,
        14,
        16,
        17,
        16,
        16
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-012",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-013",
      "qty_packs": 52,
      "reorder_level": 30,
      "trend_7d": [
        46,
        55,
        54,
        60,
        55,
        56,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-014",
      "qty_packs": 145,
      "reorder_level": 30,
      "trend_7d": [
        170,
        148,
        143,
        165,
        157,
        137,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-015",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-016",
      "qty_packs": 23,
      "reorder_level": 40,
      "trend_7d": [
        19,
        23,
        19,
        24,
        22,
        22,
        23
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-017",
      "qty_packs": 126,
      "reorder_level": 30,
      "trend_7d": [
        134,
        133,
        124,
        112,
        111,
        131,
        126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-018",
      "qty_packs": 74,
      "reorder_level": 30,
      "trend_7d": [
        76,
        74,
        65,
        70,
        76,
        85,
        74
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-019",
      "qty_packs": 110,
      "reorder_level": 30,
      "trend_7d": [
        112,
        109,
        104,
        94,
        105,
        101,
        110
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-020",
      "qty_packs": 117,
      "reorder_level": 30,
      "trend_7d": [
        130,
        137,
        102,
        121,
        109,
        103,
        117
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-021",
      "qty_packs": 92,
      "reorder_level": 30,
      "trend_7d": [
        96,
        94,
        88,
        108,
        81,
        107,
        92
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-022",
      "qty_packs": 128,
      "reorder_level": 30,
      "trend_7d": [
        120,
        136,
        146,
        118,
        140,
        130,
        128
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-023",
      "qty_packs": 83,
      "reorder_level": 30,
      "trend_7d": [
        73,
        83,
        74,
        87,
        96,
        72,
        83
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-024",
      "qty_packs": 75,
      "reorder_level": 30,
      "trend_7d": [
        64,
        66,
        67,
        69,
        77,
        78,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-025",
      "qty_packs": 146,
      "reorder_level": 40,
      "trend_7d": [
        160,
        128,
        161,
        156,
        170,
        132,
        146
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-026",
      "qty_packs": 106,
      "reorder_level": 30,
      "trend_7d": [
        90,
        114,
        123,
        124,
        108,
        118,
        106
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-027",
      "qty_packs": 115,
      "reorder_level": 30,
      "trend_7d": [
        100,
        120,
        105,
        108,
        130,
        105,
        115
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-028",
      "qty_packs": 189,
      "reorder_level": 40,
      "trend_7d": [
        177,
        218,
        192,
        186,
        193,
        185,
        189
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-029",
      "qty_packs": 82,
      "reorder_level": 40,
      "trend_7d": [
        86,
        95,
        85,
        83,
        89,
        84,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-030",
      "qty_packs": 20,
      "reorder_level": 40,
      "trend_7d": [
        21,
        22,
        21,
        23,
        17,
        20,
        20
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-031",
      "qty_packs": 55,
      "reorder_level": 30,
      "trend_7d": [
        49,
        47,
        57,
        52,
        60,
        58,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-032",
      "qty_packs": 148,
      "reorder_level": 40,
      "trend_7d": [
        133,
        137,
        143,
        165,
        138,
        157,
        148
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-033",
      "qty_packs": 145,
      "reorder_level": 30,
      "trend_7d": [
        146,
        170,
        159,
        131,
        163,
        157,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-034",
      "qty_packs": 141,
      "reorder_level": 30,
      "trend_7d": [
        156,
        124,
        122,
        145,
        143,
        126,
        141
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-035",
      "qty_packs": 100,
      "reorder_level": 30,
      "trend_7d": [
        110,
        115,
        108,
        112,
        112,
        94,
        100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-036",
      "qty_packs": 104,
      "reorder_level": 30,
      "trend_7d": [
        115,
        119,
        115,
        119,
        114,
        118,
        104
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-037",
      "qty_packs": 62,
      "reorder_level": 30,
      "trend_7d": [
        72,
        66,
        66,
        71,
        63,
        66,
        62
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-038",
      "qty_packs": 100,
      "reorder_level": 30,
      "trend_7d": [
        86,
        85,
        103,
        94,
        107,
        101,
        100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-039",
      "qty_packs": 50,
      "reorder_level": 30,
      "trend_7d": [
        47,
        54,
        51,
        49,
        52,
        47,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-040",
      "qty_packs": 131,
      "reorder_level": 30,
      "trend_7d": [
        144,
        145,
        143,
        139,
        120,
        142,
        131
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-041",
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
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-042",
      "qty_packs": 113,
      "reorder_level": 30,
      "trend_7d": [
        117,
        97,
        124,
        104,
        106,
        126,
        113
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-043",
      "qty_packs": 103,
      "reorder_level": 30,
      "trend_7d": [
        88,
        119,
        117,
        94,
        90,
        95,
        103
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-044",
      "qty_packs": 141,
      "reorder_level": 30,
      "trend_7d": [
        154,
        120,
        121,
        128,
        139,
        130,
        141
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-045",
      "qty_packs": 52,
      "reorder_level": 30,
      "trend_7d": [
        56,
        46,
        49,
        50,
        52,
        57,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-046",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-047",
      "qty_packs": 73,
      "reorder_level": 40,
      "trend_7d": [
        64,
        79,
        65,
        65,
        84,
        79,
        73
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-048",
      "qty_packs": 82,
      "reorder_level": 40,
      "trend_7d": [
        76,
        71,
        93,
        96,
        71,
        78,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-049",
      "qty_packs": 141,
      "reorder_level": 40,
      "trend_7d": [
        140,
        136,
        148,
        149,
        156,
        144,
        141
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "RJN-CHC-02",
      "edl_code": "EDL-050",
      "qty_packs": 0,
      "reorder_level": 40,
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
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 18734,
      "reorder_level": 100,
      "trend_7d": [
        619850,
        619850,
        619850,
        619850,
        619850,
        18734,
        18734
      ],
      "status": "IN_STOCK",
      "issued_fy": 108369,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 82,
      "reorder_level": 150,
      "trend_7d": [
        82,
        82,
        82,
        82,
        82,
        82,
        82
      ],
      "status": "LOW_STOCK",
      "issued_fy": 59678,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 356,
      "reorder_level": 100,
      "trend_7d": [
        366,
        366,
        366,
        366,
        356,
        356,
        356
      ],
      "status": "IN_STOCK",
      "issued_fy": 10925,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 3238,
      "reorder_level": 100,
      "trend_7d": [
        208,
        208,
        208,
        208,
        178,
        3238,
        3238
      ],
      "status": "IN_STOCK",
      "issued_fy": 19320,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 10,
      "reorder_level": 100,
      "trend_7d": [
        12,
        12,
        12,
        12,
        10,
        10,
        10
      ],
      "status": "LOW_STOCK",
      "issued_fy": 3225,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 1611,
      "reorder_level": 150,
      "trend_7d": [
        1611,
        1611,
        1611,
        1611,
        1611,
        1611,
        1611
      ],
      "status": "IN_STOCK",
      "issued_fy": 26689,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 1705,
      "reorder_level": 100,
      "trend_7d": [
        378,
        378,
        378,
        378,
        378,
        1705,
        1705
      ],
      "status": "IN_STOCK",
      "issued_fy": 22170,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 5391,
      "reorder_level": 100,
      "trend_7d": [
        6,
        6,
        6,
        6,
        6,
        5391,
        5391
      ],
      "status": "IN_STOCK",
      "issued_fy": 11380,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 597,
      "reorder_level": 100,
      "trend_7d": [
        37198,
        37198,
        37198,
        37198,
        37198,
        597,
        597
      ],
      "status": "IN_STOCK",
      "issued_fy": 2233,
      "pending_qc": 890
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 289,
      "reorder_level": 100,
      "trend_7d": [
        4294,
        4294,
        4294,
        4294,
        3894,
        289,
        289
      ],
      "status": "IN_STOCK",
      "issued_fy": 18437,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 6903,
      "reorder_level": 100,
      "trend_7d": [
        26850,
        26850,
        26850,
        26850,
        26450,
        6903,
        6903
      ],
      "status": "IN_STOCK",
      "issued_fy": 26315,
      "pending_qc": 6307
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 5755,
      "reorder_level": 100,
      "trend_7d": [
        6139,
        6139,
        6139,
        6139,
        6139,
        6139,
        5755
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 4900,
      "reorder_level": 100,
      "trend_7d": [
        4900,
        4900,
        4900,
        4900,
        4900,
        4900,
        4900
      ],
      "status": "IN_STOCK",
      "issued_fy": 203500,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 890,
      "reorder_level": 100,
      "trend_7d": [
        910,
        910,
        910,
        910,
        890,
        890,
        890
      ],
      "status": "IN_STOCK",
      "issued_fy": 10028,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        1947,
        1947,
        1947,
        1947,
        1947,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 290,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 602,
      "reorder_level": 150,
      "trend_7d": [
        612,
        511,
        579,
        601,
        705,
        652,
        602
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 55668,
      "reorder_level": 100,
      "trend_7d": [
        5860,
        5860,
        5860,
        5860,
        5860,
        55668,
        55668
      ],
      "status": "IN_STOCK",
      "issued_fy": 42739,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 55668,
      "reorder_level": 100,
      "trend_7d": [
        972,
        973,
        1212,
        1093,
        1122,
        55668,
        55668
      ],
      "status": "IN_STOCK",
      "issued_fy": 42739,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 21306,
      "reorder_level": 100,
      "trend_7d": [
        21406,
        21406,
        21406,
        21406,
        21306,
        21306,
        21306
      ],
      "status": "IN_STOCK",
      "issued_fy": 12656,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 26072,
      "reorder_level": 100,
      "trend_7d": [
        3800,
        3800,
        3800,
        3800,
        3800,
        26072,
        26072
      ],
      "status": "IN_STOCK",
      "issued_fy": 54968,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 13113,
      "reorder_level": 100,
      "trend_7d": [
        1000,
        1000,
        1000,
        1000,
        1000,
        13113,
        13113
      ],
      "status": "IN_STOCK",
      "issued_fy": 15885,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 4747,
      "reorder_level": 100,
      "trend_7d": [
        4777,
        4777,
        4777,
        4777,
        4747,
        4747,
        4747
      ],
      "status": "IN_STOCK",
      "issued_fy": 7121,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 35563,
      "reorder_level": 100,
      "trend_7d": [
        71452,
        71452,
        71452,
        71452,
        71452,
        35563,
        35563
      ],
      "status": "IN_STOCK",
      "issued_fy": 76533,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 966,
      "reorder_level": 100,
      "trend_7d": [
        550,
        550,
        550,
        550,
        550,
        966,
        966
      ],
      "status": "IN_STOCK",
      "issued_fy": 10184,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 36598,
      "reorder_level": 150,
      "trend_7d": [
        41898,
        41898,
        41898,
        41898,
        36598,
        36598,
        36598
      ],
      "status": "IN_STOCK",
      "issued_fy": 174782,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        750,
        750,
        750,
        750,
        750,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 0,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 52,
      "reorder_level": 100,
      "trend_7d": [
        52,
        52,
        52,
        52,
        52,
        52,
        52
      ],
      "status": "LOW_STOCK",
      "issued_fy": 2410,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 58582,
      "reorder_level": 150,
      "trend_7d": [
        7105,
        7105,
        7105,
        7105,
        6025,
        58582,
        58582
      ],
      "status": "IN_STOCK",
      "issued_fy": 74528,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 3757,
      "reorder_level": 150,
      "trend_7d": [
        1506,
        1465,
        1400,
        1470,
        1451,
        3757,
        3757
      ],
      "status": "IN_STOCK",
      "issued_fy": 10363,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 2482,
      "reorder_level": 150,
      "trend_7d": [
        2582,
        2582,
        2582,
        2582,
        2482,
        2482,
        2482
      ],
      "status": "IN_STOCK",
      "issued_fy": 457370,
      "pending_qc": 20400
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 1142,
      "reorder_level": 100,
      "trend_7d": [
        1045,
        1227,
        1109,
        1079,
        1212,
        1210,
        1142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 30,
      "reorder_level": 150,
      "trend_7d": [
        966,
        966,
        966,
        966,
        966,
        30,
        30
      ],
      "status": "LOW_STOCK",
      "issued_fy": 72695,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 4319,
      "reorder_level": 100,
      "trend_7d": [
        4369,
        4369,
        4369,
        4369,
        4319,
        4319,
        4319
      ],
      "status": "IN_STOCK",
      "issued_fy": 8192,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 49067,
      "reorder_level": 100,
      "trend_7d": [
        49337,
        49337,
        49337,
        49337,
        49067,
        49067,
        49067
      ],
      "status": "IN_STOCK",
      "issued_fy": 24271,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 12333,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        12333,
        12333
      ],
      "status": "IN_STOCK",
      "issued_fy": 21301,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 4273,
      "reorder_level": 100,
      "trend_7d": [
        4373,
        4373,
        4373,
        4373,
        4273,
        4273,
        4273
      ],
      "status": "IN_STOCK",
      "issued_fy": 29570,
      "pending_qc": 2578
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 2314,
      "reorder_level": 100,
      "trend_7d": [
        2354,
        2354,
        2354,
        2354,
        2314,
        2314,
        2314
      ],
      "status": "IN_STOCK",
      "issued_fy": 8219,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 10252,
      "reorder_level": 100,
      "trend_7d": [
        921,
        969,
        975,
        945,
        954,
        10252,
        10252
      ],
      "status": "IN_STOCK",
      "issued_fy": 27416,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 912,
      "reorder_level": 100,
      "trend_7d": [
        932,
        932,
        932,
        932,
        912,
        912,
        912
      ],
      "status": "IN_STOCK",
      "issued_fy": 7295,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 3510,
      "reorder_level": 100,
      "trend_7d": [
        419,
        419,
        419,
        419,
        419,
        3510,
        3510
      ],
      "status": "IN_STOCK",
      "issued_fy": 2795,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 9,
      "reorder_level": 100,
      "trend_7d": [
        9,
        9,
        9,
        9,
        9,
        9,
        9
      ],
      "status": "LOW_STOCK",
      "issued_fy": 147,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 4944,
      "reorder_level": 100,
      "trend_7d": [
        1067,
        1067,
        1067,
        1067,
        1057,
        4944,
        4944
      ],
      "status": "IN_STOCK",
      "issued_fy": 1639,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-043",
      "qty_packs": 568,
      "reorder_level": 100,
      "trend_7d": [
        510,
        531,
        552,
        552,
        559,
        622,
        568
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-044",
      "qty_packs": 63,
      "reorder_level": 100,
      "trend_7d": [
        71,
        59,
        62,
        60,
        69,
        69,
        63
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        807,
        790,
        814,
        1029,
        876,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 1302,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 10,
      "reorder_level": 100,
      "trend_7d": [
        10,
        10,
        10,
        10,
        10,
        10,
        10
      ],
      "status": "LOW_STOCK",
      "issued_fy": 868,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        14720,
        14720,
        14720,
        14720,
        14720,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 0,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 659,
      "reorder_level": 150,
      "trend_7d": [
        528,
        528,
        528,
        528,
        528,
        659,
        659
      ],
      "status": "IN_STOCK",
      "issued_fy": 2504,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 3384,
      "reorder_level": 150,
      "trend_7d": [
        3384,
        3384,
        3384,
        3384,
        3384,
        3384,
        3384
      ],
      "status": "IN_STOCK",
      "issued_fy": 3160,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        10050,
        10050,
        10050,
        10050,
        8850,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 371,
      "pending_qc": 0
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 255,
      "reorder_level": 60,
      "trend_7d": [
        275,
        259,
        280,
        280,
        255,
        255,
        255
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 429,
      "reorder_level": 80,
      "trend_7d": [
        411,
        420,
        456,
        490,
        395,
        369,
        429
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 259,
      "reorder_level": 60,
      "trend_7d": [
        244,
        281,
        295,
        280,
        287,
        281,
        259
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 347,
      "reorder_level": 60,
      "trend_7d": [
        406,
        395,
        300,
        355,
        308,
        304,
        347
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 145,
      "reorder_level": 60,
      "trend_7d": [
        158,
        168,
        130,
        134,
        137,
        127,
        145
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 54,
      "reorder_level": 80,
      "trend_7d": [
        59,
        46,
        52,
        57,
        61,
        56,
        54
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 247,
      "reorder_level": 60,
      "trend_7d": [
        211,
        254,
        254,
        267,
        282,
        247,
        247
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 341,
      "reorder_level": 60,
      "trend_7d": [
        378,
        327,
        380,
        385,
        358,
        399,
        341
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 416,
      "reorder_level": 60,
      "trend_7d": [
        355,
        401,
        400,
        455,
        477,
        381,
        416
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 159,
      "reorder_level": 60,
      "trend_7d": [
        185,
        164,
        149,
        138,
        170,
        158,
        159
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 474,
      "reorder_level": 60,
      "trend_7d": [
        466,
        442,
        534,
        510,
        406,
        522,
        474
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 441,
      "reorder_level": 60,
      "trend_7d": [
        410,
        486,
        472,
        455,
        462,
        501,
        441
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 197,
      "reorder_level": 60,
      "trend_7d": [
        171,
        207,
        169,
        198,
        203,
        187,
        197
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 0,
      "reorder_level": 60,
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
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 168,
      "reorder_level": 60,
      "trend_7d": [
        152,
        162,
        191,
        164,
        170,
        148,
        168
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 505,
      "reorder_level": 80,
      "trend_7d": [
        446,
        499,
        461,
        581,
        486,
        517,
        505
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 474,
      "reorder_level": 60,
      "trend_7d": [
        411,
        461,
        458,
        443,
        529,
        416,
        474
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 339,
      "reorder_level": 60,
      "trend_7d": [
        332,
        356,
        297,
        318,
        349,
        339,
        339
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 15,
      "reorder_level": 60,
      "trend_7d": [
        15,
        12,
        14,
        16,
        16,
        14,
        15
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 260,
      "reorder_level": 60,
      "trend_7d": [
        265,
        297,
        235,
        304,
        242,
        235,
        260
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 446,
      "reorder_level": 60,
      "trend_7d": [
        525,
        461,
        496,
        523,
        433,
        468,
        446
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 153,
      "reorder_level": 60,
      "trend_7d": [
        152,
        162,
        166,
        177,
        153,
        167,
        153
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 180,
      "reorder_level": 60,
      "trend_7d": [
        162,
        199,
        153,
        203,
        201,
        168,
        180
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 22,
      "reorder_level": 60,
      "trend_7d": [
        19,
        23,
        21,
        21,
        22,
        22,
        22
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 188,
      "reorder_level": 80,
      "trend_7d": [
        202,
        161,
        167,
        189,
        208,
        218,
        188
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 268,
      "reorder_level": 60,
      "trend_7d": [
        298,
        228,
        246,
        278,
        282,
        230,
        268
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 312,
      "reorder_level": 60,
      "trend_7d": [
        326,
        303,
        292,
        350,
        323,
        316,
        312
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 253,
      "reorder_level": 80,
      "trend_7d": [
        259,
        220,
        287,
        235,
        269,
        236,
        253
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 523,
      "reorder_level": 80,
      "trend_7d": [
        569,
        563,
        560,
        518,
        541,
        544,
        523
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 207,
      "reorder_level": 80,
      "trend_7d": [
        235,
        214,
        235,
        230,
        190,
        189,
        207
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-031",
      "qty_packs": 0,
      "reorder_level": 60,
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
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-032",
      "qty_packs": 0,
      "reorder_level": 80,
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
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-033",
      "qty_packs": 243,
      "reorder_level": 60,
      "trend_7d": [
        227,
        285,
        270,
        233,
        233,
        212,
        243
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-034",
      "qty_packs": 159,
      "reorder_level": 60,
      "trend_7d": [
        136,
        182,
        140,
        177,
        170,
        169,
        159
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-035",
      "qty_packs": 250,
      "reorder_level": 60,
      "trend_7d": [
        284,
        215,
        240,
        263,
        226,
        266,
        250
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-036",
      "qty_packs": 229,
      "reorder_level": 60,
      "trend_7d": [
        260,
        214,
        212,
        238,
        246,
        237,
        229
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-037",
      "qty_packs": 134,
      "reorder_level": 60,
      "trend_7d": [
        143,
        115,
        153,
        146,
        130,
        123,
        134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-038",
      "qty_packs": 252,
      "reorder_level": 60,
      "trend_7d": [
        251,
        219,
        218,
        214,
        250,
        286,
        252
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-039",
      "qty_packs": 359,
      "reorder_level": 60,
      "trend_7d": [
        401,
        416,
        351,
        419,
        353,
        379,
        359
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-040",
      "qty_packs": 442,
      "reorder_level": 60,
      "trend_7d": [
        431,
        463,
        422,
        408,
        411,
        440,
        442
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-041",
      "qty_packs": 258,
      "reorder_level": 60,
      "trend_7d": [
        225,
        286,
        256,
        225,
        299,
        299,
        258
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-042",
      "qty_packs": 172,
      "reorder_level": 60,
      "trend_7d": [
        180,
        188,
        148,
        168,
        199,
        179,
        172
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-043",
      "qty_packs": 231,
      "reorder_level": 60,
      "trend_7d": [
        217,
        203,
        211,
        241,
        203,
        231,
        231
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-044",
      "qty_packs": 414,
      "reorder_level": 60,
      "trend_7d": [
        354,
        373,
        406,
        416,
        367,
        467,
        414
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-045",
      "qty_packs": 329,
      "reorder_level": 60,
      "trend_7d": [
        385,
        313,
        320,
        381,
        344,
        324,
        329
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-046",
      "qty_packs": 306,
      "reorder_level": 60,
      "trend_7d": [
        334,
        331,
        351,
        295,
        274,
        267,
        306
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-047",
      "qty_packs": 38,
      "reorder_level": 80,
      "trend_7d": [
        32,
        44,
        33,
        38,
        36,
        40,
        38
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-048",
      "qty_packs": 569,
      "reorder_level": 80,
      "trend_7d": [
        529,
        538,
        512,
        538,
        508,
        541,
        569
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-049",
      "qty_packs": 230,
      "reorder_level": 80,
      "trend_7d": [
        246,
        238,
        218,
        211,
        237,
        210,
        230
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-MC-01",
      "edl_code": "EDL-050",
      "qty_packs": 632,
      "reorder_level": 80,
      "trend_7d": [
        592,
        624,
        539,
        735,
        587,
        634,
        632
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 100,
      "reorder_level": 30,
      "trend_7d": [
        95,
        117,
        114,
        106,
        85,
        104,
        100
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 111,
      "reorder_level": 40,
      "trend_7d": [
        98,
        124,
        116,
        126,
        111,
        95,
        111
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 8,
      "reorder_level": 30,
      "trend_7d": [
        8,
        9,
        7,
        8,
        7,
        9,
        8
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 140,
      "reorder_level": 30,
      "trend_7d": [
        124,
        157,
        140,
        156,
        163,
        130,
        140
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 135,
      "reorder_level": 30,
      "trend_7d": [
        155,
        147,
        122,
        139,
        156,
        133,
        135
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 54,
      "reorder_level": 40,
      "trend_7d": [
        51,
        56,
        57,
        47,
        60,
        51,
        54
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 67,
      "reorder_level": 30,
      "trend_7d": [
        57,
        64,
        72,
        74,
        61,
        74,
        67
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 65,
      "reorder_level": 30,
      "trend_7d": [
        68,
        60,
        72,
        56,
        56,
        75,
        65
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 104,
      "reorder_level": 30,
      "trend_7d": [
        91,
        90,
        117,
        97,
        88,
        112,
        104
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 20,
      "reorder_level": 30,
      "trend_7d": [
        22,
        20,
        20,
        18,
        22,
        22,
        20
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 112,
      "reorder_level": 30,
      "trend_7d": [
        106,
        101,
        128,
        95,
        130,
        109,
        112
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 139,
      "reorder_level": 30,
      "trend_7d": [
        141,
        119,
        154,
        155,
        160,
        134,
        139
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 45,
      "reorder_level": 30,
      "trend_7d": [
        39,
        47,
        52,
        42,
        43,
        47,
        45
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 53,
      "reorder_level": 30,
      "trend_7d": [
        57,
        53,
        59,
        51,
        57,
        53,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 55,
      "reorder_level": 30,
      "trend_7d": [
        60,
        48,
        63,
        63,
        53,
        51,
        55
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 75,
      "reorder_level": 40,
      "trend_7d": [
        77,
        69,
        86,
        76,
        80,
        75,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 78,
      "reorder_level": 30,
      "trend_7d": [
        69,
        66,
        91,
        90,
        80,
        68,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 140,
      "reorder_level": 30,
      "trend_7d": [
        146,
        149,
        139,
        138,
        156,
        161,
        140
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-019",
      "qty_packs": 95,
      "reorder_level": 30,
      "trend_7d": [
        85,
        97,
        95,
        85,
        91,
        88,
        95
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 52,
      "reorder_level": 30,
      "trend_7d": [
        57,
        46,
        53,
        60,
        56,
        59,
        52
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 119,
      "reorder_level": 30,
      "trend_7d": [
        115,
        121,
        121,
        105,
        101,
        127,
        119
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 92,
      "reorder_level": 30,
      "trend_7d": [
        83,
        85,
        106,
        81,
        89,
        105,
        92
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 81,
      "reorder_level": 30,
      "trend_7d": [
        78,
        74,
        89,
        71,
        78,
        93,
        81
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 108,
      "reorder_level": 40,
      "trend_7d": [
        94,
        120,
        124,
        107,
        118,
        111,
        108
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-026",
      "qty_packs": 111,
      "reorder_level": 30,
      "trend_7d": [
        124,
        119,
        101,
        124,
        122,
        129,
        111
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 83,
      "reorder_level": 30,
      "trend_7d": [
        89,
        87,
        80,
        76,
        85,
        83,
        83
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 155,
      "reorder_level": 40,
      "trend_7d": [
        156,
        169,
        162,
        173,
        159,
        139,
        155
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 153,
      "reorder_level": 40,
      "trend_7d": [
        131,
        173,
        137,
        164,
        178,
        172,
        153
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 131,
      "reorder_level": 40,
      "trend_7d": [
        135,
        140,
        117,
        152,
        117,
        138,
        131
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 66,
      "reorder_level": 30,
      "trend_7d": [
        76,
        73,
        60,
        61,
        62,
        58,
        66
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 183,
      "reorder_level": 40,
      "trend_7d": [
        201,
        213,
        167,
        215,
        169,
        185,
        183
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 91,
      "reorder_level": 30,
      "trend_7d": [
        79,
        85,
        92,
        90,
        87,
        83,
        91
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-034",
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
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-035",
      "qty_packs": 150,
      "reorder_level": 30,
      "trend_7d": [
        146,
        140,
        140,
        144,
        166,
        155,
        150
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 97,
      "reorder_level": 30,
      "trend_7d": [
        102,
        92,
        96,
        85,
        108,
        86,
        97
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 50,
      "reorder_level": 30,
      "trend_7d": [
        44,
        56,
        56,
        55,
        42,
        52,
        50
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-038",
      "qty_packs": 64,
      "reorder_level": 30,
      "trend_7d": [
        68,
        62,
        59,
        59,
        60,
        73,
        64
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 136,
      "reorder_level": 30,
      "trend_7d": [
        153,
        151,
        153,
        143,
        125,
        144,
        136
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-040",
      "qty_packs": 128,
      "reorder_level": 30,
      "trend_7d": [
        138,
        135,
        142,
        114,
        124,
        136,
        128
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 92,
      "reorder_level": 30,
      "trend_7d": [
        78,
        93,
        92,
        96,
        103,
        87,
        92
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 75,
      "reorder_level": 30,
      "trend_7d": [
        68,
        76,
        81,
        85,
        83,
        86,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 0,
      "reorder_level": 30,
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
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-045",
      "qty_packs": 127,
      "reorder_level": 30,
      "trend_7d": [
        137,
        112,
        108,
        137,
        132,
        109,
        127
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-046",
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
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 80,
      "reorder_level": 40,
      "trend_7d": [
        92,
        84,
        90,
        80,
        91,
        70,
        80
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 129,
      "reorder_level": 40,
      "trend_7d": [
        132,
        148,
        121,
        110,
        122,
        138,
        129
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-049",
      "qty_packs": 177,
      "reorder_level": 40,
      "trend_7d": [
        199,
        189,
        204,
        183,
        194,
        156,
        177
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "SRG-CHC-01",
      "edl_code": "EDL-050",
      "qty_packs": 164,
      "reorder_level": 40,
      "trend_7d": [
        147,
        142,
        189,
        153,
        140,
        153,
        164
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-001",
      "qty_packs": 27343,
      "reorder_level": 100,
      "trend_7d": [
        10760,
        10760,
        10760,
        10760,
        10760,
        27343,
        27343
      ],
      "status": "IN_STOCK",
      "issued_fy": 64101,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-002",
      "qty_packs": 48,
      "reorder_level": 150,
      "trend_7d": [
        93,
        93,
        93,
        93,
        93,
        48,
        48
      ],
      "status": "LOW_STOCK",
      "issued_fy": 19294,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-003",
      "qty_packs": 129,
      "reorder_level": 100,
      "trend_7d": [
        129,
        129,
        129,
        129,
        129,
        129,
        129
      ],
      "status": "IN_STOCK",
      "issued_fy": 5031,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-004",
      "qty_packs": 24,
      "reorder_level": 100,
      "trend_7d": [
        174,
        174,
        174,
        174,
        174,
        24,
        24
      ],
      "status": "LOW_STOCK",
      "issued_fy": 15715,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-005",
      "qty_packs": 2,
      "reorder_level": 100,
      "trend_7d": [
        2,
        2,
        2,
        2,
        2,
        2,
        2
      ],
      "status": "LOW_STOCK",
      "issued_fy": 1533,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-006",
      "qty_packs": 1655,
      "reorder_level": 150,
      "trend_7d": [
        1855,
        1835,
        1835,
        1835,
        1785,
        1655,
        1655
      ],
      "status": "IN_STOCK",
      "issued_fy": 17775,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-007",
      "qty_packs": 29,
      "reorder_level": 100,
      "trend_7d": [
        5940,
        5940,
        5940,
        5940,
        5940,
        29,
        29
      ],
      "status": "LOW_STOCK",
      "issued_fy": 11378,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-008",
      "qty_packs": 1489,
      "reorder_level": 100,
      "trend_7d": [
        0,
        0,
        0,
        0,
        0,
        1489,
        1489
      ],
      "status": "IN_STOCK",
      "issued_fy": 8665,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-009",
      "qty_packs": 63,
      "reorder_level": 100,
      "trend_7d": [
        1890,
        1890,
        1890,
        1890,
        1890,
        63,
        63
      ],
      "status": "LOW_STOCK",
      "issued_fy": 4071,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-010",
      "qty_packs": 52,
      "reorder_level": 100,
      "trend_7d": [
        3382,
        3332,
        3332,
        3332,
        3282,
        52,
        52
      ],
      "status": "LOW_STOCK",
      "issued_fy": 10852,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-011",
      "qty_packs": 13,
      "reorder_level": 100,
      "trend_7d": [
        3081,
        3081,
        3081,
        3081,
        3081,
        13,
        13
      ],
      "status": "LOW_STOCK",
      "issued_fy": 12657,
      "pending_qc": 1299
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-012",
      "qty_packs": 8266,
      "reorder_level": 100,
      "trend_7d": [
        9416,
        9416,
        9116,
        9066,
        9066,
        9066,
        8266
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-013",
      "qty_packs": 10,
      "reorder_level": 100,
      "trend_7d": [
        36,
        34,
        34,
        34,
        14,
        10,
        10
      ],
      "status": "LOW_STOCK",
      "issued_fy": 127190,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-014",
      "qty_packs": 1,
      "reorder_level": 100,
      "trend_7d": [
        1,
        1,
        1,
        1,
        1,
        1,
        1
      ],
      "status": "LOW_STOCK",
      "issued_fy": 199,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-015",
      "qty_packs": 3,
      "reorder_level": 100,
      "trend_7d": [
        11,
        11,
        11,
        11,
        11,
        3,
        3
      ],
      "status": "LOW_STOCK",
      "issued_fy": 247,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-016",
      "qty_packs": 1431,
      "reorder_level": 150,
      "trend_7d": [
        1379,
        1532,
        1267,
        1448,
        1632,
        1591,
        1431
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-017",
      "qty_packs": 22410,
      "reorder_level": 100,
      "trend_7d": [
        32040,
        32040,
        32040,
        32040,
        32040,
        22410,
        22410
      ],
      "status": "IN_STOCK",
      "issued_fy": 30591,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-018",
      "qty_packs": 22410,
      "reorder_level": 100,
      "trend_7d": [
        488,
        475,
        538,
        500,
        484,
        22410,
        22410
      ],
      "status": "IN_STOCK",
      "issued_fy": 30591,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-019",
      "qty_packs": 6000,
      "reorder_level": 100,
      "trend_7d": [
        6000,
        6000,
        6000,
        6000,
        6000,
        6000,
        6000
      ],
      "status": "IN_STOCK",
      "issued_fy": 11052,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-020",
      "qty_packs": 11477,
      "reorder_level": 100,
      "trend_7d": [
        11698,
        11698,
        11698,
        11698,
        11698,
        11477,
        11477
      ],
      "status": "IN_STOCK",
      "issued_fy": 36941,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-021",
      "qty_packs": 3271,
      "reorder_level": 100,
      "trend_7d": [
        32100,
        32100,
        32100,
        32100,
        32100,
        3271,
        3271
      ],
      "status": "IN_STOCK",
      "issued_fy": 14159,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-022",
      "qty_packs": 3877,
      "reorder_level": 100,
      "trend_7d": [
        4062,
        4002,
        4002,
        4002,
        3992,
        3877,
        3877
      ],
      "status": "IN_STOCK",
      "issued_fy": 3357,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-023",
      "qty_packs": 8398,
      "reorder_level": 100,
      "trend_7d": [
        2600,
        2600,
        2600,
        2600,
        2600,
        8398,
        8398
      ],
      "status": "IN_STOCK",
      "issued_fy": 39728,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-024",
      "qty_packs": 206,
      "reorder_level": 100,
      "trend_7d": [
        1107,
        839,
        1110,
        870,
        964,
        206,
        206
      ],
      "status": "IN_STOCK",
      "issued_fy": 3500,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-025",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        22970,
        22970,
        22970,
        22970,
        17170,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 137380,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-026",
      "qty_packs": 160,
      "reorder_level": 100,
      "trend_7d": [
        3650,
        3650,
        3650,
        3650,
        3650,
        160,
        160
      ],
      "status": "IN_STOCK",
      "issued_fy": 14740,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-027",
      "qty_packs": 1,
      "reorder_level": 100,
      "trend_7d": [
        1,
        1,
        1,
        1,
        1,
        1,
        1
      ],
      "status": "LOW_STOCK",
      "issued_fy": 799,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-028",
      "qty_packs": 11774,
      "reorder_level": 150,
      "trend_7d": [
        8,
        8,
        8,
        8,
        8,
        11774,
        11774
      ],
      "status": "IN_STOCK",
      "issued_fy": 51661,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-029",
      "qty_packs": 16,
      "reorder_level": 150,
      "trend_7d": [
        1686,
        1611,
        1690,
        1973,
        1799,
        16,
        16
      ],
      "status": "LOW_STOCK",
      "issued_fy": 33749,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-030",
      "qty_packs": 25720,
      "reorder_level": 150,
      "trend_7d": [
        5,
        5,
        5,
        5,
        5,
        25720,
        25720
      ],
      "status": "IN_STOCK",
      "issued_fy": 200025,
      "pending_qc": 17570
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-031",
      "qty_packs": 83,
      "reorder_level": 100,
      "trend_7d": [
        83,
        97,
        79,
        86,
        86,
        77,
        83
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-032",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        206,
        206,
        206,
        206,
        206,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 450,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-033",
      "qty_packs": 1843,
      "reorder_level": 100,
      "trend_7d": [
        1843,
        1843,
        1843,
        1843,
        1843,
        1843,
        1843
      ],
      "status": "IN_STOCK",
      "issued_fy": 5573,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-034",
      "qty_packs": 23470,
      "reorder_level": 100,
      "trend_7d": [
        25714,
        25264,
        25264,
        25264,
        24839,
        23470,
        23470
      ],
      "status": "IN_STOCK",
      "issued_fy": 21802,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-035",
      "qty_packs": 2525,
      "reorder_level": 100,
      "trend_7d": [
        3254,
        3154,
        3154,
        3154,
        0,
        2525,
        2525
      ],
      "status": "IN_STOCK",
      "issued_fy": 11842,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-036",
      "qty_packs": 8065,
      "reorder_level": 100,
      "trend_7d": [
        9170,
        8940,
        8940,
        8940,
        8910,
        8065,
        8065
      ],
      "status": "IN_STOCK",
      "issued_fy": 17170,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-037",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        11910,
        11810,
        11810,
        11810,
        11740,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 680,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-038",
      "qty_packs": 49,
      "reorder_level": 100,
      "trend_7d": [
        515,
        499,
        513,
        446,
        489,
        49,
        49
      ],
      "status": "LOW_STOCK",
      "issued_fy": 13453,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-039",
      "qty_packs": 2,
      "reorder_level": 100,
      "trend_7d": [
        10,
        9,
        9,
        9,
        9,
        2,
        2
      ],
      "status": "LOW_STOCK",
      "issued_fy": 3246,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-040",
      "qty_packs": 488,
      "reorder_level": 100,
      "trend_7d": [
        563,
        553,
        553,
        553,
        553,
        488,
        488
      ],
      "status": "IN_STOCK",
      "issued_fy": 1642,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-041",
      "qty_packs": 2,
      "reorder_level": 100,
      "trend_7d": [
        2,
        2,
        2,
        2,
        2,
        2,
        2
      ],
      "status": "LOW_STOCK",
      "issued_fy": 51,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-042",
      "qty_packs": 5,
      "reorder_level": 100,
      "trend_7d": [
        46,
        46,
        46,
        46,
        46,
        5,
        5
      ],
      "status": "LOW_STOCK",
      "issued_fy": 351,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-043",
      "qty_packs": 778,
      "reorder_level": 100,
      "trend_7d": [
        753,
        776,
        702,
        675,
        868,
        755,
        778
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-044",
      "qty_packs": 328,
      "reorder_level": 100,
      "trend_7d": [
        383,
        287,
        297,
        363,
        306,
        339,
        328
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-045",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        900,
        893,
        1064,
        1014,
        981,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 100,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-046",
      "qty_packs": 0,
      "reorder_level": 100,
      "trend_7d": [
        97,
        97,
        97,
        97,
        17,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 120,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-047",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        31,
        31,
        31,
        31,
        31,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 0,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-048",
      "qty_packs": 620,
      "reorder_level": 150,
      "trend_7d": [
        3,
        3,
        3,
        3,
        3,
        620,
        620
      ],
      "status": "IN_STOCK",
      "issued_fy": 1449,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-049",
      "qty_packs": 32,
      "reorder_level": 150,
      "trend_7d": [
        32,
        32,
        32,
        32,
        32,
        32,
        32
      ],
      "status": "LOW_STOCK",
      "issued_fy": 550,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-DDW-01",
      "edl_code": "EDL-050",
      "qty_packs": 0,
      "reorder_level": 150,
      "trend_7d": [
        197,
        197,
        197,
        197,
        197,
        0,
        0
      ],
      "status": "OUT_OF_STOCK",
      "issued_fy": 306,
      "pending_qc": 0
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-001",
      "qty_packs": 409,
      "reorder_level": 60,
      "trend_7d": [
        394,
        433,
        421,
        403,
        377,
        450,
        409
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-002",
      "qty_packs": 554,
      "reorder_level": 80,
      "trend_7d": [
        635,
        516,
        637,
        600,
        641,
        584,
        554
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-003",
      "qty_packs": 283,
      "reorder_level": 60,
      "trend_7d": [
        296,
        300,
        274,
        297,
        300,
        322,
        283
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-004",
      "qty_packs": 236,
      "reorder_level": 60,
      "trend_7d": [
        241,
        207,
        223,
        265,
        219,
        269,
        236
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-005",
      "qty_packs": 466,
      "reorder_level": 60,
      "trend_7d": [
        494,
        545,
        411,
        459,
        439,
        527,
        466
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-006",
      "qty_packs": 0,
      "reorder_level": 80,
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
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-007",
      "qty_packs": 356,
      "reorder_level": 60,
      "trend_7d": [
        351,
        381,
        414,
        362,
        312,
        328,
        356
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-008",
      "qty_packs": 42,
      "reorder_level": 60,
      "trend_7d": [
        42,
        37,
        42,
        41,
        49,
        40,
        42
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-009",
      "qty_packs": 151,
      "reorder_level": 60,
      "trend_7d": [
        145,
        130,
        156,
        178,
        158,
        156,
        151
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-010",
      "qty_packs": 142,
      "reorder_level": 60,
      "trend_7d": [
        134,
        137,
        148,
        137,
        141,
        133,
        142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-011",
      "qty_packs": 307,
      "reorder_level": 60,
      "trend_7d": [
        291,
        331,
        316,
        279,
        308,
        296,
        307
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-012",
      "qty_packs": 129,
      "reorder_level": 60,
      "trend_7d": [
        112,
        140,
        139,
        118,
        144,
        121,
        129
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-013",
      "qty_packs": 416,
      "reorder_level": 60,
      "trend_7d": [
        433,
        446,
        384,
        360,
        365,
        426,
        416
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-014",
      "qty_packs": 375,
      "reorder_level": 60,
      "trend_7d": [
        367,
        401,
        369,
        325,
        441,
        426,
        375
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-015",
      "qty_packs": 452,
      "reorder_level": 60,
      "trend_7d": [
        530,
        482,
        416,
        507,
        522,
        450,
        452
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-016",
      "qty_packs": 433,
      "reorder_level": 80,
      "trend_7d": [
        490,
        453,
        400,
        413,
        397,
        444,
        433
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-017",
      "qty_packs": 193,
      "reorder_level": 60,
      "trend_7d": [
        212,
        213,
        185,
        220,
        195,
        215,
        193
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-018",
      "qty_packs": 268,
      "reorder_level": 60,
      "trend_7d": [
        255,
        234,
        240,
        233,
        267,
        305,
        268
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-019",
      "qty_packs": 188,
      "reorder_level": 60,
      "trend_7d": [
        188,
        163,
        205,
        181,
        188,
        167,
        188
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-020",
      "qty_packs": 410,
      "reorder_level": 60,
      "trend_7d": [
        449,
        379,
        375,
        369,
        370,
        458,
        410
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-021",
      "qty_packs": 272,
      "reorder_level": 60,
      "trend_7d": [
        238,
        265,
        279,
        275,
        285,
        262,
        272
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-022",
      "qty_packs": 0,
      "reorder_level": 60,
      "trend_7d": [
        4,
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
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-023",
      "qty_packs": 415,
      "reorder_level": 60,
      "trend_7d": [
        409,
        384,
        397,
        443,
        367,
        371,
        415
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-024",
      "qty_packs": 147,
      "reorder_level": 60,
      "trend_7d": [
        155,
        136,
        133,
        140,
        154,
        161,
        147
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-025",
      "qty_packs": 465,
      "reorder_level": 80,
      "trend_7d": [
        537,
        520,
        529,
        439,
        415,
        463,
        465
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-026",
      "qty_packs": 188,
      "reorder_level": 60,
      "trend_7d": [
        161,
        185,
        214,
        163,
        198,
        199,
        188
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-027",
      "qty_packs": 458,
      "reorder_level": 60,
      "trend_7d": [
        508,
        415,
        447,
        479,
        422,
        531,
        458
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-028",
      "qty_packs": 216,
      "reorder_level": 80,
      "trend_7d": [
        219,
        251,
        215,
        227,
        253,
        187,
        216
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-029",
      "qty_packs": 447,
      "reorder_level": 80,
      "trend_7d": [
        414,
        519,
        437,
        381,
        486,
        400,
        447
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-030",
      "qty_packs": 303,
      "reorder_level": 80,
      "trend_7d": [
        313,
        319,
        258,
        356,
        344,
        333,
        303
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-031",
      "qty_packs": 287,
      "reorder_level": 60,
      "trend_7d": [
        256,
        304,
        330,
        244,
        245,
        335,
        287
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-032",
      "qty_packs": 607,
      "reorder_level": 80,
      "trend_7d": [
        623,
        606,
        541,
        652,
        552,
        658,
        607
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-033",
      "qty_packs": 159,
      "reorder_level": 60,
      "trend_7d": [
        159,
        170,
        163,
        150,
        177,
        169,
        159
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-034",
      "qty_packs": 335,
      "reorder_level": 60,
      "trend_7d": [
        306,
        299,
        319,
        352,
        365,
        366,
        335
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-035",
      "qty_packs": 0,
      "reorder_level": 60,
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
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-036",
      "qty_packs": 28,
      "reorder_level": 60,
      "trend_7d": [
        31,
        27,
        29,
        29,
        25,
        29,
        28
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-037",
      "qty_packs": 162,
      "reorder_level": 60,
      "trend_7d": [
        138,
        190,
        160,
        179,
        186,
        175,
        162
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-038",
      "qty_packs": 478,
      "reorder_level": 60,
      "trend_7d": [
        512,
        438,
        468,
        455,
        450,
        435,
        478
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-039",
      "qty_packs": 51,
      "reorder_level": 60,
      "trend_7d": [
        49,
        44,
        46,
        56,
        59,
        45,
        51
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-040",
      "qty_packs": 277,
      "reorder_level": 60,
      "trend_7d": [
        298,
        290,
        290,
        320,
        256,
        286,
        277
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-041",
      "qty_packs": 142,
      "reorder_level": 60,
      "trend_7d": [
        137,
        123,
        150,
        149,
        158,
        127,
        142
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-042",
      "qty_packs": 447,
      "reorder_level": 60,
      "trend_7d": [
        517,
        424,
        393,
        411,
        404,
        515,
        447
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-043",
      "qty_packs": 254,
      "reorder_level": 60,
      "trend_7d": [
        248,
        255,
        277,
        234,
        279,
        281,
        254
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-044",
      "qty_packs": 45,
      "reorder_level": 60,
      "trend_7d": [
        39,
        51,
        41,
        46,
        51,
        43,
        45
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-045",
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
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-046",
      "qty_packs": 253,
      "reorder_level": 60,
      "trend_7d": [
        280,
        294,
        256,
        225,
        257,
        273,
        253
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-047",
      "qty_packs": 628,
      "reorder_level": 80,
      "trend_7d": [
        597,
        740,
        559,
        707,
        683,
        605,
        628
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-048",
      "qty_packs": 160,
      "reorder_level": 80,
      "trend_7d": [
        139,
        154,
        150,
        144,
        160,
        144,
        160
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-049",
      "qty_packs": 201,
      "reorder_level": 80,
      "trend_7d": [
        220,
        235,
        185,
        234,
        235,
        204,
        201
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-MC-01",
      "edl_code": "EDL-050",
      "qty_packs": 354,
      "reorder_level": 80,
      "trend_7d": [
        406,
        327,
        312,
        381,
        350,
        414,
        354
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-001",
      "qty_packs": 117,
      "reorder_level": 30,
      "trend_7d": [
        103,
        121,
        136,
        122,
        102,
        125,
        117
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-002",
      "qty_packs": 56,
      "reorder_level": 40,
      "trend_7d": [
        61,
        50,
        57,
        62,
        61,
        50,
        56
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-003",
      "qty_packs": 75,
      "reorder_level": 30,
      "trend_7d": [
        75,
        86,
        87,
        82,
        84,
        83,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-004",
      "qty_packs": 126,
      "reorder_level": 30,
      "trend_7d": [
        138,
        144,
        122,
        121,
        117,
        140,
        126
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-005",
      "qty_packs": 108,
      "reorder_level": 30,
      "trend_7d": [
        119,
        112,
        117,
        107,
        105,
        98,
        108
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-006",
      "qty_packs": 27,
      "reorder_level": 40,
      "trend_7d": [
        30,
        25,
        30,
        27,
        31,
        24,
        27
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-007",
      "qty_packs": 75,
      "reorder_level": 30,
      "trend_7d": [
        78,
        80,
        65,
        69,
        68,
        79,
        75
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-008",
      "qty_packs": 6,
      "reorder_level": 30,
      "trend_7d": [
        5,
        6,
        5,
        7,
        6,
        6,
        6
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-009",
      "qty_packs": 53,
      "reorder_level": 30,
      "trend_7d": [
        57,
        57,
        53,
        60,
        54,
        60,
        53
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-010",
      "qty_packs": 110,
      "reorder_level": 30,
      "trend_7d": [
        124,
        101,
        98,
        119,
        111,
        109,
        110
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-011",
      "qty_packs": 149,
      "reorder_level": 30,
      "trend_7d": [
        158,
        151,
        175,
        146,
        132,
        174,
        149
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-012",
      "qty_packs": 82,
      "reorder_level": 30,
      "trend_7d": [
        75,
        80,
        82,
        94,
        79,
        76,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-013",
      "qty_packs": 62,
      "reorder_level": 30,
      "trend_7d": [
        56,
        70,
        53,
        55,
        53,
        55,
        62
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-014",
      "qty_packs": 101,
      "reorder_level": 30,
      "trend_7d": [
        96,
        102,
        112,
        99,
        112,
        97,
        101
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-015",
      "qty_packs": 63,
      "reorder_level": 30,
      "trend_7d": [
        71,
        69,
        71,
        73,
        66,
        68,
        63
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-016",
      "qty_packs": 119,
      "reorder_level": 40,
      "trend_7d": [
        117,
        115,
        102,
        129,
        115,
        103,
        119
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-017",
      "qty_packs": 12,
      "reorder_level": 30,
      "trend_7d": [
        13,
        12,
        14,
        11,
        10,
        13,
        12
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-018",
      "qty_packs": 68,
      "reorder_level": 30,
      "trend_7d": [
        71,
        66,
        76,
        77,
        71,
        78,
        68
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-019",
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
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-020",
      "qty_packs": 76,
      "reorder_level": 30,
      "trend_7d": [
        81,
        70,
        70,
        86,
        70,
        80,
        76
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-021",
      "qty_packs": 132,
      "reorder_level": 30,
      "trend_7d": [
        149,
        146,
        121,
        112,
        133,
        130,
        132
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-022",
      "qty_packs": 137,
      "reorder_level": 30,
      "trend_7d": [
        124,
        139,
        158,
        125,
        153,
        159,
        137
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-023",
      "qty_packs": 63,
      "reorder_level": 30,
      "trend_7d": [
        61,
        61,
        66,
        54,
        71,
        57,
        63
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-024",
      "qty_packs": 113,
      "reorder_level": 30,
      "trend_7d": [
        97,
        100,
        129,
        119,
        131,
        111,
        113
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-025",
      "qty_packs": 116,
      "reorder_level": 40,
      "trend_7d": [
        127,
        134,
        99,
        119,
        135,
        121,
        116
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-026",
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
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-027",
      "qty_packs": 125,
      "reorder_level": 30,
      "trend_7d": [
        146,
        144,
        138,
        145,
        131,
        130,
        125
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-028",
      "qty_packs": 114,
      "reorder_level": 40,
      "trend_7d": [
        133,
        106,
        114,
        108,
        99,
        117,
        114
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-029",
      "qty_packs": 82,
      "reorder_level": 40,
      "trend_7d": [
        77,
        73,
        88,
        73,
        88,
        95,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-030",
      "qty_packs": 68,
      "reorder_level": 40,
      "trend_7d": [
        76,
        64,
        62,
        77,
        67,
        77,
        68
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-031",
      "qty_packs": 136,
      "reorder_level": 30,
      "trend_7d": [
        140,
        124,
        122,
        151,
        135,
        150,
        136
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-032",
      "qty_packs": 57,
      "reorder_level": 40,
      "trend_7d": [
        52,
        66,
        59,
        62,
        59,
        51,
        57
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-033",
      "qty_packs": 18,
      "reorder_level": 30,
      "trend_7d": [
        16,
        18,
        21,
        19,
        19,
        19,
        18
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-034",
      "qty_packs": 46,
      "reorder_level": 30,
      "trend_7d": [
        43,
        53,
        49,
        46,
        48,
        44,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-035",
      "qty_packs": 78,
      "reorder_level": 30,
      "trend_7d": [
        83,
        86,
        69,
        71,
        79,
        86,
        78
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-036",
      "qty_packs": 46,
      "reorder_level": 30,
      "trend_7d": [
        40,
        52,
        43,
        53,
        45,
        46,
        46
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-037",
      "qty_packs": 5,
      "reorder_level": 30,
      "trend_7d": [
        5,
        4,
        4,
        5,
        4,
        4,
        5
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-038",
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
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-039",
      "qty_packs": 17,
      "reorder_level": 30,
      "trend_7d": [
        15,
        15,
        18,
        16,
        15,
        19,
        17
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-040",
      "qty_packs": 134,
      "reorder_level": 30,
      "trend_7d": [
        134,
        143,
        126,
        127,
        140,
        142,
        134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-041",
      "qty_packs": 5,
      "reorder_level": 30,
      "trend_7d": [
        5,
        4,
        4,
        4,
        5,
        4,
        5
      ],
      "status": "LOW_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-042",
      "qty_packs": 149,
      "reorder_level": 30,
      "trend_7d": [
        148,
        128,
        163,
        150,
        172,
        161,
        149
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-043",
      "qty_packs": 134,
      "reorder_level": 30,
      "trend_7d": [
        133,
        129,
        144,
        153,
        120,
        149,
        134
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-044",
      "qty_packs": 79,
      "reorder_level": 30,
      "trend_7d": [
        67,
        72,
        86,
        82,
        76,
        86,
        79
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-045",
      "qty_packs": 82,
      "reorder_level": 30,
      "trend_7d": [
        92,
        83,
        74,
        84,
        85,
        76,
        82
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-046",
      "qty_packs": 48,
      "reorder_level": 30,
      "trend_7d": [
        50,
        49,
        46,
        50,
        50,
        54,
        48
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-047",
      "qty_packs": 111,
      "reorder_level": 40,
      "trend_7d": [
        101,
        110,
        105,
        108,
        96,
        96,
        111
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-048",
      "qty_packs": 102,
      "reorder_level": 40,
      "trend_7d": [
        106,
        89,
        99,
        89,
        106,
        103,
        102
      ],
      "status": "IN_STOCK"
    },
    {
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-049",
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
      "facility_id": "BST-CHC-01",
      "edl_code": "EDL-050",
      "qty_packs": 150,
      "reorder_level": 40,
      "trend_7d": [
        166,
        129,
        131,
        128,
        164,
        176,
        150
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

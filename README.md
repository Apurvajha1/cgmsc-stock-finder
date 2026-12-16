# CGMSC Citizen Terminal v3.0

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0A246A?style=for-the-badge&logo=github)](https://apurvajha1.github.io/cgmsc-stock-finder/)
[![Offline First](https://img.shields.io/badge/Mode-Offline_First-166534?style=for-the-badge)](https://apurvajha1.github.io/cgmsc-stock-finder/)
[![Chhattisgarh](https://img.shields.io/badge/Region-Chhattisgarh_7_Districts-D97706?style=for-the-badge)](https://apurvajha1.github.io/cgmsc-stock-finder/)
[![Zero Build](https://img.shields.io/badge/Stack-HTML5_CSS3_Vanilla_JS-374151?style=for-the-badge)](https://apurvajha1.github.io/cgmsc-stock-finder/)

> **Open-Source Civic-Tech Utility** for checking **Essential Drug List (EDL)** medicine availability across Chhattisgarh government hospitals, Medical Colleges, CHCs, PHCs, and District Drug Warehouses.
>
> **Live Web App:** **https://apurvajha1.github.io/cgmsc-stock-finder/**

---

## Why This Exists

Public hospital medicine stock portals are often heavy, desktop-only, or hard to read on low-bandwidth mobile connections. **CGMSC Citizen Terminal v3.0** turns CGMSCL & DPDMIS open stock snapshots into an ultra-fast, bilingual (**English / हिन्दी**), mobile-first retro terminal that works even offline over `file://`.

> **Disclaimer:** This is an **unofficial** citizen utility built for public accessibility using open data concepts from CGMSCL & DPDMIS. It is **not** an official Chhattisgarh Government portal. Always verify critical medicine availability directly at your nearest hospital dispensary counter.

---

## Key Features

| Feature | What It Does |
| :--- | :--- |
| **50 Core CGMSC EDL Drugs** | Tracks Fever/Pain, Antibiotics, Respiratory, Diabetes, Hypertension, Maternal/Pediatric, GI, Vitamins (including **Vitamin B-Complex**), & Emergency IVs |
| **24 Named Govt Facilities** | Covers **7 Districts** (Korba, Raipur, Bilaspur, Durg, Rajnandgaon, Surguja, Bastar) across Warehouses, Medical Colleges, CHCs, and PHCs |
| **1-Tap Quick Search Chips** | Instant mobile chips for common OPD searches (`Paracetamol`, `Vitamin B-Complex`, `Azithromycin`, `ORS`, `Metformin`, `Amlodipine`) |
| **Out-of-Stock & Same-Salt Rescue** | Automatically highlights nearest in-district hospitals with stock + in-stock **same-salt therapeutic equivalents** |
| **Prescription Basket (`[+ SLIP]`)** | Pin 2–6 medicines to rank hospitals by fulfillment count, copy a WhatsApp-ready summary, or print a clean **OPD Availability Slip** |
| **3 Retro Visual Themes** | **95 Classic**, **Dark CRT Phosphor** (with toggleable scanlines), and **High-Contrast Daylight Paper** for outdoor sunlight |
| **Bilingual (`EN \| हिं`)** | Full interface, medicine names, usages, and facility names in English and Hindi |
| **Daily Automated Sync** | GitHub Actions runs `scripts/update_data.py` daily at **6:00 AM IST** with atomic JSON updates |

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `/` or `Ctrl + K` | Focus medicine search bar |
| `1` – `4` | Switch between the 4 terminal tabs |
| `Esc` | Close any open modal dialog |

---

## Repository Structure

```text
cgmsc-stock-finder/
├── index.html                        # Semantic HTML5 OS desktop shell
├── README.md                         # Project documentation
├── assets/
│   ├── css/theme.css                 # 3-theme CSS variables, mobile cards & print layout
│   └── js/
│       ├── data.js                   # Embedded FALLBACK_DATA + offline/online data engine
│       ├── audio.js                  # Zero-dependency Web Audio API retro SFX
│       ├── ui.js                     # XSS-safe DOM renderer, EN/HI i18n, CSV & Print Slip
│       └── app.js                    # State controller, cascading filters & shortcuts
├── data/
│   ├── cgmsc_data.json               # 7 districts, 24 facilities, 50 EDL drugs
│   └── sync_log.json                 # Last sync telemetry
├── scripts/
│   └── update_data.py                # Fault-tolerant DPDMIS WebForms scraper
└── .github/
    └── workflows/daily_sync.yml      # Daily 6:00 AM IST GitHub Actions cron
```

---

## Local Testing & Deployment

1. **Offline Mode:** Download or clone the repo and open `index.html` directly in any browser (`file://`).
2. **Local HTTP Server:**
   ```bash
   python3 -m http.server 8080
   ```
3. **GitHub Pages + Daily Sync:**
   - Enable **Settings → Pages** on `main` / `/ (root)`.
   - Enable **Settings → Actions → General → Workflow permissions → Read and write permissions**.

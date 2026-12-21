# CGMSC Medicine Finder

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0F766E?style=for-the-badge&logo=github)](https://apurvajha1.github.io/cgmsc-stock-finder/)
[![Offline First](https://img.shields.io/badge/Mode-Offline_First-166534?style=for-the-badge)](https://apurvajha1.github.io/cgmsc-stock-finder/)
[![Chhattisgarh](https://img.shields.io/badge/Region-Chhattisgarh_7_Districts-D97706?style=for-the-badge)](https://apurvajha1.github.io/cgmsc-stock-finder/)
[![Zero Build](https://img.shields.io/badge/Stack-HTML5_CSS3_Vanilla_JS-374151?style=for-the-badge)](https://apurvajha1.github.io/cgmsc-stock-finder/)

> **Open-Source Civic Health Portal** for checking **Essential Drug List (EDL)** medicine availability across Chhattisgarh government hospitals, Medical Colleges, CHCs, PHCs, and District Drug Warehouses.
>
> **Live Web App:** **https://apurvajha1.github.io/cgmsc-stock-finder/**

## Why This Exists

Public hospital medicine stock portals are often heavy, desktop-only, or hard to read on mobile connections. **CGMSC Medicine Finder** turns CGMSCL & DPDMIS open stock snapshots into a clean, fast, bilingual (**English / हिन्दी**), mobile-first web app that works even offline over `file://`.

> **Disclaimer:** This is an **unofficial** citizen utility built for public accessibility using open data concepts from CGMSCL & DPDMIS. It is **not** an official Chhattisgarh Government portal. Always verify critical medicine availability directly at your nearest hospital dispensary counter.

## Key Features

| Feature | What It Does |
| :--- | :--- |
| **50 Core CGMSC EDL Drugs** | Tracks Fever/Pain, Antibiotics, Respiratory, Diabetes, Hypertension, Maternal/Pediatric, GI, Vitamins (including **Vitamin B-Complex**), & Emergency IVs |
| **36 Named Govt Health Centers** | Covers **7 Districts** (Korba, Raipur, Bilaspur, Durg, Rajnandgaon, Surguja, Bastar). The **7 District Drug Warehouses** sync live daily from `dpdmis.in`; the **29 Hospitals/CHCs/PHCs** are clearly labeled as **Reference Snapshots** (live dispensary stock requires DPDMIS login) |
| **Clear Dual Timestamps** | Shows both **Facility Updated** (when each hospital/center updated its stock) and **Data Published** (when the website snapshot was published) |
| **1-Tap Quick Search & Pagination** | Popular medicine chips (`Paracetamol`, `Vitamin B-Complex`, `Azithromycin`, `ORS`, `Metformin`, `Amlodipine`) plus 8-card pagination with **Show More** |
| **Out-of-Stock & Same-Salt Rescue** | Automatically highlights nearest in-district hospitals with stock + in-stock **same-salt therapeutic equivalents** |
| **My Medicine List (`+ My List`)** | Add 2–6 medicines to check which nearby hospital has all of them in stock at once, copy a WhatsApp-ready summary, or print/export CSV |
| **3 Clean Visual Themes** | **Light**, **Dark**, and **High Contrast** for outdoor sunlight |
| **Bilingual (`EN \| हिं`)** | Full interface, medicine names, usages, and facility names in English and Hindi |
| **Daily Automated Sync** | GitHub Actions runs `scripts/update_data.py` twice daily at **10:30 AM & 4:30 PM IST** with atomic JSON updates |

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `/` or `Ctrl + K` | Focus medicine search bar |
| `1` – `4` | Switch between the 4 main tabs |
| `Esc` | Close any open modal dialog |

## Repository Structure

```text
cgmsc-stock-finder/
├── index.html                        # Clean civic health portal HTML5 shell
├── README.md                         # Project documentation
├── assets/
│   ├── css/theme.css                 # Light, Dark & High Contrast theme styles + print layout
│   └── js/
│       ├── data.js                   # Embedded FALLBACK_DATA + offline/online data engine
│       ├── audio.js                  # Optional Web Audio API UI feedback
│       ├── ui.js                     # XSS-safe DOM renderer, EN/HI i18n, CSV & Print List
│       └── app.js                    # State controller, filters, pagination & shortcuts
├── data/
│   ├── cgmsc_data.json               # 7 districts, 36 health centers, 50 EDL drugs (1,731 records)
│   └── sync_log.json                 # Last sync & publish telemetry
├── scripts/
│   └── update_data.py                # Fault-tolerant DPDMIS WebForms scraper
└── .github/
    └── workflows/daily_sync.yml      # Twice-daily (10:30 AM & 4:30 PM IST) GitHub Actions cron
```

## Local Testing & Deployment

1. **Offline Mode:** Download or clone the repo and open `index.html` directly in any browser (`file://`).
2. **Local HTTP Server:**
   ```bash
   python3 -m http.server 8080
   ```
3. **GitHub Pages + Daily Sync:**
   - Enable **Settings → Pages** on `main` / `/ (root)`.
   - Enable **Settings → Actions → General → Workflow permissions → Read and write permissions**.

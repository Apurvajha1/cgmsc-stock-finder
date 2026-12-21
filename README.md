# CGMSC Medicine Finder

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0F766E?style=for-the-badge&logo=github)](https://apurvajha1.github.io/cgmsc-stock-finder/)
[![Offline First](https://img.shields.io/badge/Mode-Offline_First-166534?style=for-the-badge)](https://apurvajha1.github.io/cgmsc-stock-finder/)
[![Chhattisgarh](https://img.shields.io/badge/Region-Chhattisgarh_7_Districts-D97706?style=for-the-badge)](https://apurvajha1.github.io/cgmsc-stock-finder/)
[![Zero Build](https://img.shields.io/badge/Stack-HTML5_CSS3_Vanilla_JS-374151?style=for-the-badge)](https://apurvajha1.github.io/cgmsc-stock-finder/)

> **Open-Source Civic Health Portal** for checking **Essential Drug List (EDL)** medicine availability across Chhattisgarh government hospitals, Medical Colleges, CHCs, PHCs, and District Drug Warehouses.
>
> **Live Web App:** **https://apurvajha1.github.io/cgmsc-stock-finder/**

## Why This Exists

Public hospital medicine stock portals are often heavy, desktop-only, or hard to read on mobile connections. **CGMSC Medicine Finder** turns CGMSCL's live public **Aushadhi Darpan JSON API** (`dpdmis.in/CGMSCHO_API2/api`) into a clean, fast, bilingual (**English / हिन्दी**), mobile-first web app that also works offline over `file://`.

> **Disclaimer:** This is an **unofficial** citizen utility built for public accessibility using CGMSCL & DPDMIS open data. It is **not** an official Chhattisgarh Government portal. Always verify critical medicine availability directly at your nearest hospital dispensary counter.

## Data Freshness & Transparency

| Data Tier | Facilities Covered | Update Source |
| :--- | :--- | :--- |
| **Live Sync (`● Live Sync`)** | **7 District Drug Warehouses** (Korba, Raipur, Bilaspur, Durg, Rajnandgaon, Ambikapur/Surguja, Jagdalpur/Bastar) | Synced **twice daily (10:30 AM & 4:30 PM IST)** directly from CGMSCL's public JSON API (`HO/CGMSCItemStock` + `HO/WarehouseWiseStock`) |
| **Live Issuance Probe (`● Live Issuance`)** | **29 District Hospitals, Medical Colleges, CHCs & PHCs** | Automated probe of `HO/getDhsDmeStock` & `Facility_Issue_Summary.aspx` when public per-facility issuance rows are returned |
| **Citizen Reports (`✎ Report`)** | **All 36 Facilities** | Every medicine & hospital card includes a 1-tap **Report** button opening a pre-filled GitHub Issue so patients visiting a counter can report actual stock |
| **Reference Snapshot (`Reference Snapshot`)** | **Fallback for Hospitals/CHCs/PHCs** | Shown whenever live facility-level shelf stock isn't publicly available without DPDMIS login |

## Key Features

| Feature | What It Does |
| :--- | :--- |
| **50 Core CGMSC EDL Drugs** | Tracks Fever/Pain, Antibiotics, Respiratory, Diabetes, Hypertension, Maternal/Pediatric, GI, Vitamins (including **Vitamin B-Complex**), & Emergency IVs |
| **36 Named Govt Health Centers** | Covers **7 Districts** with per-card status badges showing **Live Sync** warehouses vs. **Reference Snapshot** facilities |
| **Clear Dual Timestamps** | Shows both **Facility Updated** (when the warehouse/facility stock was updated) and **Data Published** (when the site snapshot was synced) |
| **Smart Search, Sort & Pagination** | Popular 1-tap medicine chips, **Sort By** dropdown (*Available First*, *Most Stock*, *Medicine A–Z*, *Hospital A–Z*), and 8-card pagination with **Show More** |
| **Color-Coded Scannable Cards** | Green/amber/red left accent bars, subtle hover lift, sticky tabs, and mobile-optimized action grids |
| **Out-of-Stock & Same-Salt Rescue** | Automatically highlights nearest in-district facilities with stock + in-stock **same-salt therapeutic equivalents** |
| **My Medicine List (`+ My List`)** | Add 2–6 medicines to check which nearby hospital has all of them in stock at once, copy a WhatsApp-ready summary, or print/export CSV |
| **3 Clean Visual Themes** | **Light**, **Dark**, and **High Contrast** for outdoor sunlight |
| **Bilingual (`EN \| हिं`)** | Full interface, medicine names, usages, and facility names in English and Hindi |

## How Automated Sync Works

GitHub Actions runs `.github/workflows/daily_sync.yml` twice daily at **10:30 AM IST and 4:30 PM IST** (`cron: "0 5,11 * * *"`), executing `scripts/update_data.py`:

1. **Fetch Live Catalog:** Calls `GET https://dpdmis.in/CGMSCHO_API2/api/HO/CGMSCItemStock?WHID=0&mcatid=1&userid=0&EDLNedl=0&mitemid=0&searchP=0&coll_cmho=0`.
2. **Match EDL Items:** Maps each of the 50 EDL medicines to its CGMSCL `itemid` using active salt, strength (`strengthH1`), and dosage form (`itemtypename`).
3. **Fetch Per-Warehouse Stock:** Calls `GET https://dpdmis.in/CGMSCHO_API2/api/HO/WarehouseWiseStock?whid=0&mitemid=<itemid>` to pull exact `readyforissue`, `pending`, and `issuedfy` values for each district warehouse.
4. **Atomic Safe Updates:** Updates `data/cgmsc_data.json`, refreshes the embedded `FALLBACK_DATA` inside `assets/js/data.js`, and writes full status/error telemetry into `data/sync_log.json`. If the API is unreachable or returns no matches, the existing snapshot is preserved safely.

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `/` or `Ctrl + K` | Focus medicine search bar |
| `1` – `4` | Switch between the 4 main tabs |
| `Esc` | Close any open modal dialog |

## Repository Structure

```text
cgmsc-stock-finder/
├── index.html                        # Clean civic health portal shell + SEO & JSON-LD schema
├── README.md                         # Project documentation
├── robots.txt                        # Search engine crawler directives
├── sitemap.xml                       # XML sitemap for Google Search Console
├── assets/
│   ├── css/theme.css                 # Light, Dark & High Contrast themes, badges & mobile layout
│   └── js/
│       ├── data.js                   # Embedded FALLBACK_DATA + offline/online data engine
│       ├── audio.js                  # Optional Web Audio API UI feedback
│       ├── ui.js                     # XSS-safe DOM renderer, EN/HI i18n, CSV & Print List
│       └── app.js                    # State controller, filters, sorting, pagination & shortcuts
├── data/
│   ├── cgmsc_data.json               # 7 districts, 36 health centers, 50 EDL drugs (1,731 records)
│   └── sync_log.json                 # Last sync timestamp, source status & diagnostics
├── scripts/
│   └── update_data.py                # Live CGMSCHO_API2 JSON sync script
└── .github/
    └── workflows/daily_sync.yml      # Twice-daily (10:30 AM & 4:30 PM IST) GitHub Actions cron
```

## Local Testing & Deployment

1. **Offline Mode:** Download or clone the repo and open `index.html` directly in any browser (`file://`).
2. **Local HTTP Server:**
   ```bash
   python3 -m http.server 8080
   ```
3. **GitHub Pages + Automated Sync:**
   - Enable **Settings → Pages** on `main` / `/ (root)`.
   - Enable **Settings → Actions → General → Workflow permissions → Read and write permissions**.
   - Manually trigger a sync anytime via `gh workflow run daily_sync.yml` or from the **Actions** tab on GitHub.

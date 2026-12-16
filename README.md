# CGMSC Citizen Terminal v3.0

An unofficial, offline-first, retro-styled public health dashboard visualizing Essential Drug List (EDL) medicine availability across Chhattisgarh government hospitals, Community Health Centres (CHCs), Primary Health Centres (PHCs), and District Drug Warehouses.

> **Disclaimer:** This is an independent civic-tech hobby project built using open data concepts from CGMSCL & DPDMIS. It is **not** an official Chhattisgarh Government portal. Always verify critical medicine availability directly at your nearest hospital dispensary counter.

## Features

- **Zero-Build & `file://` Offline-First:** Opens directly in any browser without a bundler or local server (`FALLBACK_DATA` embedded in `assets/js/data.js`).
- **3 Retro Visual Themes:** Classic Grey 95 OS (`#C0C0C0`), Dark CRT Phosphor (`#33FF33` on `#090D09` with toggleable scanlines), and High-Contrast Daylight Paper (`#FFFFFF`) for outdoor sunlight readability.
- **Bilingual (`EN | हिन्दी`):** Instant UI and medicine/facility localization.
- **Smart Out-of-Stock & Same-Salt Rescue:** Automatically surfaces nearest in-district facilities with stock plus same-salt therapeutic equivalents.
- **Prescription Basket (`[+ SLIP]`):** Pin 2–6 medicines and rank hospitals in your district by fulfillment count, with 1-click **Print OPD Slip** and **CSV Export**.
- **Web Audio API Retro SFX:** Muted by default; lazily initializes `AudioContext` on user opt-in.

## Repository Structure

```text
cgmsc-citizen-terminal/
├── index.html
├── README.md
├── assets/
│   ├── css/theme.css
│   └── js/
│       ├── data.js
│       ├── audio.js
│       ├── ui.js
│       └── app.js
├── data/
│   ├── cgmsc_data.json
│   └── sync_log.json
├── scripts/
│   └── update_data.py
└── .github/
    └── workflows/daily_sync.yml
```

## Local Testing

1. **Direct Offline Mode:** Double-click `index.html` in your file explorer (`file://`). All 7 districts, 24 facilities, 30 EDL medicines, and 703 inventory records load immediately.
2. **Local HTTP Server (recommended to test live JSON fetch):**
   ```bash
   python3 -m http.server 8080
   ```
   Open `http://localhost:8080`.
3. **Keyboard Shortcuts:**
   - `/` or `Ctrl+K`: Focus medicine search
   - `1`–`4`: Switch between the 4 terminal tabs
   - `Esc`: Close any open modal dialog

## Deploying on GitHub Pages & Enabling Daily Sync

1. Push this repository to GitHub.
2. Go to **Settings → Pages**, set **Source** to `Deploy from a branch`, choose `main` and `/ (root)`, and save.
3. Go to **Settings → Actions → General → Workflow permissions**, select **Read and write permissions**, and save so `.github/workflows/daily_sync.yml` can commit daily `data/cgmsc_data.json` and `data/sync_log.json` updates at 6:00 AM IST.

## Adding New Districts or Local PHCs / CHCs

1. Add the district entry to `districts` in `data/cgmsc_data.json`.
2. Add the facility object (`id`, `district_id`, `name_en`, `name_hi`, `type`, `block`, `distance_km_from_hq`, `opd_hours`) to `facilities`.
3. Add corresponding inventory rows in `inventory` and mirror the updated JSON into `FALLBACK_DATA` inside `assets/js/data.js`.

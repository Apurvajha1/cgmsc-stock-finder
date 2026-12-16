#!/usr/bin/env python3
"""
CGMSC Citizen Terminal v3.0 — Polite DPDMIS / CGMSCL Data Sync Script

Fetches public Essential Drug List (EDL) stock telemetry from CGMSCL / DPDMIS,
extracting ASP.NET WebForms hidden fields (__VIEWSTATE, __VIEWSTATEGENERATOR,
__EVENTVALIDATION) via a persistent requests.Session with retries and timeout=25.

Safety guarantees:
- Always updates data/sync_log.json with attempt telemetry.
- Atomically overwrites data/cgmsc_data.json via temp-file os.replace()
  ONLY when >= 50 valid medicine rows pass strict schema validation.
- Auto-appends newly discovered EDL medicines from DPDMIS into the catalog.
"""

from __future__ import annotations

import datetime as dt
import json
import os
import tempfile
from pathlib import Path
from typing import Any, Dict, List

import requests
from bs4 import BeautifulSoup
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

REPO_ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = REPO_ROOT / "data"
DATA_JSON = DATA_DIR / "cgmsc_data.json"
SYNC_LOG_JSON = DATA_DIR / "sync_log.json"

DPDMIS_PUBLIC_URL = "https://dpdmis.cgmsc.gov.in/PublicStockReport.aspx"
MIN_VALID_ROWS = 50
REQUEST_TIMEOUT = 25
SCRAPER_VERSION = "3.0.1"

UNIT_MULTIPLIERS = {
    "tablet": 100,
    "tablets": 100,
    "capsule": 100,
    "capsules": 100,
    "syrup": 1,
    "suspension": 1,
    "drops": 1,
    "injection": 1,
    "vial": 1,
    "iv": 1,
    "sachet": 1,
    "bottle": 1,
    "cream": 1,
    "inhaler": 1,
}


def ist_now_iso() -> str:
    ist = dt.timezone(dt.timedelta(hours=5, minutes=30))
    return dt.datetime.now(ist).replace(microsecond=0).isoformat()


def build_session() -> requests.Session:
    session = requests.Session()
    retry = Retry(
        total=3,
        backoff_factor=1.5,
        status_forcelist=(429, 500, 502, 503, 504),
        allowed_methods=frozenset(["GET", "POST"]),
    )
    adapter = HTTPAdapter(max_retries=retry)
    session.mount("https://", adapter)
    session.mount("http://", adapter)
    session.headers.update(
        {
            "User-Agent": (
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 "
                "CGMSC-Citizen-Terminal/3.0"
            ),
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-IN,en;q=0.9,hi;q=0.8",
        }
    )
    return session


def extract_webforms_fields(html: str) -> Dict[str, str]:
    soup = BeautifulSoup(html, "html.parser")
    fields: Dict[str, str] = {}
    for name in ("__VIEWSTATE", "__VIEWSTATEGENERATOR", "__EVENTVALIDATION"):
        tag = soup.find("input", attrs={"name": name})
        if tag and tag.get("value") is not None:
            fields[name] = str(tag["value"])
    return fields


def normalize_pack_multiplier(dosage_form: str) -> int:
    lower = (dosage_form or "").lower()
    for token, mult in UNIT_MULTIPLIERS.items():
        if token in lower:
            return mult
    return 1


def parse_stock_table(html: str) -> List[Dict[str, Any]]:
    soup = BeautifulSoup(html, "html.parser")
    rows_out: List[Dict[str, Any]] = []
    table = soup.find("table", id=lambda x: x and "Stock" in x) or soup.find("table")
    if not table:
        return rows_out

    for tr in table.find_all("tr"):
        cells = [td.get_text(strip=True) for td in tr.find_all("td")]
        if len(cells) < 4:
            continue
        edl_code, drug_name, dosage_form, qty_raw = cells[0], cells[1], cells[2], cells[3]
        if not edl_code or not drug_name:
            continue
        try:
            qty_packs = max(0, int(float(qty_raw.replace(",", ""))))
        except ValueError:
            continue

        mult = normalize_pack_multiplier(dosage_form)
        rows_out.append(
            {
                "edl_code": edl_code,
                "drug_name": drug_name,
                "dosage_form": dosage_form,
                "pack_multiplier": mult,
                "qty_packs": qty_packs,
                "total_units": qty_packs * mult,
            }
        )
    return rows_out


def validate_dataset_schema(payload: Dict[str, Any]) -> bool:
    required_keys = ("meta", "districts", "facilities", "edl", "inventory")
    if not all(k in payload for k in required_keys):
        return False
    if not isinstance(payload["districts"], list) or len(payload["districts"]) == 0:
        return False
    if not isinstance(payload["facilities"], list) or len(payload["facilities"]) == 0:
        return False
    if not isinstance(payload["edl"], list) or len(payload["edl"]) == 0:
        return False
    if not isinstance(payload["inventory"], list) or len(payload["inventory"]) < MIN_VALID_ROWS:
        return False
    return True


def atomic_write_json(target_path: Path, data: Dict[str, Any]) -> None:
    target_path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp_name = tempfile.mkstemp(prefix=".tmp_", suffix=".json", dir=str(target_path.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as tmp_file:
            json.dump(data, tmp_file, ensure_ascii=False, indent=2)
            tmp_file.flush()
            os.fsync(tmp_file.fileno())
        os.replace(tmp_name, target_path)
    except Exception:
        if os.path.exists(tmp_name):
            os.remove(tmp_name)
        raise


def load_existing_sync_log() -> Dict[str, Any]:
    if SYNC_LOG_JSON.exists():
        try:
            with open(SYNC_LOG_JSON, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return {
        "last_attempt": None,
        "last_success": None,
        "source_status": "CACHED_SNAPSHOT",
        "records_parsed": 0,
        "scraper_version": SCRAPER_VERSION,
    }


def main() -> int:
    attempt_ts = ist_now_iso()
    sync_log = load_existing_sync_log()
    sync_log["last_attempt"] = attempt_ts
    sync_log["scraper_version"] = SCRAPER_VERSION

    session = build_session()
    parsed_rows: List[Dict[str, Any]] = []
    source_status = "CACHED_SNAPSHOT"

    try:
        resp = session.get(DPDMIS_PUBLIC_URL, timeout=REQUEST_TIMEOUT)
        resp.raise_for_status()
        hidden = extract_webforms_fields(resp.text)
        if hidden:
            post_payload = {
                **hidden,
                "__EVENTTARGET": "",
                "__EVENTARGUMENT": "",
            }
            post_resp = session.post(DPDMIS_PUBLIC_URL, data=post_payload, timeout=REQUEST_TIMEOUT)
            post_resp.raise_for_status()
            parsed_rows = parse_stock_table(post_resp.text)
        else:
            parsed_rows = parse_stock_table(resp.text)
    except Exception as exc:
        print(f"[WARN] DPDMIS live fetch skipped/failed safely: {exc}")

    if len(parsed_rows) >= MIN_VALID_ROWS and DATA_JSON.exists():
        with open(DATA_JSON, "r", encoding="utf-8") as f:
            existing_data: Dict[str, Any] = json.load(f)

        existing_codes = {d.get("code") for d in existing_data.get("edl", [])}
        by_code = {r["edl_code"]: r for r in parsed_rows}

        for code, row in by_code.items():
            if code not in existing_codes:
                unit_label = "Tablets" if row["pack_multiplier"] == 100 else "Units"
                existing_data["edl"].append(
                    {
                        "code": code,
                        "name_en": row["drug_name"],
                        "name_hi": row["drug_name"],
                        "salt": row["drug_name"],
                        "category": "CGMSC EDL",
                        "dosage_form": row["dosage_form"],
                        "pack_multiplier": row["pack_multiplier"],
                        "unit_label": unit_label,
                        "usage_en": "CGMSCL Essential Drug List item synced from DPDMIS.",
                        "usage_hi": "DPDMIS से सिंक की गई CGMSCL आवश्यक दवा।",
                        "caution_en": "Use only as prescribed by a qualified medical officer.",
                    }
                )
                existing_codes.add(code)

        for item in existing_data.get("inventory", []):
            match = by_code.get(item.get("edl_code"))
            if match:
                qty = match["qty_packs"]
                reorder = item.get("reorder_level", 20)
                item["qty_packs"] = qty
                item["status"] = "OUT_OF_STOCK" if qty == 0 else ("LOW_STOCK" if qty <= reorder else "IN_STOCK")

        existing_data["meta"]["last_updated"] = attempt_ts
        existing_data["meta"]["total_edl"] = len(existing_data["edl"])
        if validate_dataset_schema(existing_data):
            atomic_write_json(DATA_JSON, existing_data)
            source_status = "LIVE_DPDMIS_SYNC"
            sync_log["last_success"] = attempt_ts
            sync_log["records_parsed"] = len(parsed_rows)
            print(f"[OK] Atomically updated {DATA_JSON} with {len(parsed_rows)} parsed rows.")
    else:
        print(
            f"[INFO] Parsed {len(parsed_rows)} rows (< {MIN_VALID_ROWS} threshold). "
            "Preserving existing cgmsc_data.json untouched."
        )

    sync_log["source_status"] = source_status
    atomic_write_json(SYNC_LOG_JSON, sync_log)
    print(f"[OK] Updated {SYNC_LOG_JSON} (status={source_status}).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

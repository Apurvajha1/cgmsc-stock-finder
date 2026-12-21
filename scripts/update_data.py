#!/usr/bin/env python3
"""
CGMSC Medicine Finder — Live CGMSCHO_API2 JSON Sync Script

Pulls real-time, unauthenticated JSON stock data directly from CGMSCL's
official Aushadhi Darpan API (dpdmis.in/CGMSCHO_API2/api):
  1. Catalog:   GET /HO/CGMSCItemStock?WHID=0&mcatid=1&userid=0&EDLNedl=0&mitemid=0&searchP=0&coll_cmho=0
  2. Warehouse: GET /HO/WarehouseWiseStock?whid=0&mitemid=<itemid>

Safety & observability guarantees:
- Always updates data/sync_log.json with attempt time, status, counts, and error details.
- Matches our 50 EDL catalog items to live CGMSCL `itemid` values by active salt/name,
  dosage form (`itemtypename`), and strength (`strengthH1`).
- Updates all 7 District Drug Warehouses (`type == "WAREHOUSE"`) with exact live
  `readyforissue` stock, `status`, `trend_7d`, and `last_updated_at` IST timestamp.
- Atomically writes data/cgmsc_data.json AND refreshes embedded FALLBACK_DATA in
  assets/js/data.js so both online and offline (file://) modes stay synchronized.
- Preserves existing cgmsc_data.json untouched if the API fails or matches 0 items.
"""

from __future__ import annotations

import datetime as dt
import json
import os
import re
import tempfile
import time
from pathlib import Path
from typing import Any, Dict, List, Optional, Set, Tuple

import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

REPO_ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = REPO_ROOT / "data"
DATA_JSON = DATA_DIR / "cgmsc_data.json"
SYNC_LOG_JSON = DATA_DIR / "sync_log.json"
DATA_JS = REPO_ROOT / "assets" / "js" / "data.js"

API_BASE = "https://dpdmis.in/CGMSCHO_API2/api"
ITEM_CATALOG_URL = (
    f"{API_BASE}/HO/CGMSCItemStock"
    "?WHID=0&mcatid=1&userid=0&EDLNedl=0&mitemid=0&searchP=0&coll_cmho=0"
)
WAREHOUSE_STOCK_URL = f"{API_BASE}/HO/WarehouseWiseStock"

REQUEST_TIMEOUT = 25
POLITE_DELAY_SEC = 0.08
SCRAPER_VERSION = "5.1.0-multi-source"

# Maps district_id in cgmsc_data.json -> lowercase warehouse name substrings from CGMSCHO_API2
DISTRICT_WAREHOUSE_ALIASES: Dict[str, List[str]] = {
    "korba": ["korba"],
    "raipur": ["raipur"],
    "bilaspur": ["bilaspur"],
    "durg": ["durg"],
    "rajnandgaon": ["rajnandgaon"],
    "surguja": ["ambikapur", "surguja"],
    "bastar": ["jagdalpur", "bastar"],
}

DOSAGE_KEYWORDS = (
    "tablet",
    "tab",
    "capsule",
    "cap",
    "syrup",
    "suspension",
    "drop",
    "injection",
    "inj",
    "iv",
    "infusion",
    "sachet",
    "cream",
    "ointment",
    "inhaler",
    "solution",
    "powder",
    "ors",
)


def ist_now_iso() -> str:
    ist = dt.timezone(dt.timedelta(hours=5, minutes=30))
    return dt.datetime.now(ist).replace(microsecond=0).isoformat()


def build_session() -> requests.Session:
    session = requests.Session()
    retry = Retry(
        total=3,
        backoff_factor=1.2,
        status_forcelist=(429, 500, 502, 503, 504),
        allowed_methods=frozenset(["GET"]),
    )
    adapter = HTTPAdapter(max_retries=retry)
    session.mount("https://", adapter)
    session.mount("http://", adapter)
    session.headers.update(
        {
            "User-Agent": (
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
            ),
            "Accept": "application/json, text/plain, */*",
            "Accept-Language": "en-IN,en;q=0.9,hi;q=0.8",
            "Referer": "https://dpdmis.in/mdang/",
        }
    )
    return session


def normalize_text(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", (text or "").lower()).strip()


def extract_numbers(text: str) -> Set[str]:
    return set(re.findall(r"\b\d{1,4}\b", (text or "").lower()))


def parse_int(value: Any) -> int:
    if value is None:
        return 0
    if isinstance(value, (int, float)):
        return max(0, int(round(value)))
    cleaned = re.sub(r"[^0-9.\-]", "", str(value))
    if not cleaned or cleaned in (".", "-", "-."):
        return 0
    try:
        return max(0, int(round(float(cleaned))))
    except ValueError:
        return 0


def score_catalog_match(edl_item: Dict[str, Any], api_item: Dict[str, Any]) -> int:
    """Score how closely a live CGMSCHO_API2 item matches an EDL entry."""
    salt_norm = normalize_text(edl_item.get("salt") or "")
    name_norm = normalize_text(edl_item.get("name_en") or "")
    form_norm = normalize_text(edl_item.get("dosage_form") or "")

    api_name = normalize_text(api_item.get("itemname") or "")
    api_strength = normalize_text(api_item.get("strengthH1") or "")
    api_form = normalize_text(api_item.get("itemtypename") or "")
    api_combined = f"{api_name} {api_strength} {api_form}"
    api_tokens = set(api_combined.split())

    salt_words = [w for w in salt_norm.split() if len(w) >= 3 and w not in ("and", "with", "sodium", "hydrochloride", "hcl", "phosphate", "sulphate", "sulfate")]
    if not salt_words:
        salt_words = [w for w in name_norm.split() if len(w) >= 3][:1]
    if not salt_words:
        return 0

    primary = salt_words[0]
    if primary not in api_tokens and primary not in api_name:
        return 0

    score = 3

    # Full salt phrase or additional salt words (for combinations like Amoxicillin + Clavulanic)
    matched_extra = sum(1 for w in salt_words[1:] if w in api_combined)
    score += matched_extra * 3
    if len(salt_words) > 1 and matched_extra == 0:
        # Penalize single-ingredient match against combination EDL entry
        score -= 2

    # Strength matching (e.g. 500, 250, 125, 40)
    edl_nums = extract_numbers(name_norm)
    api_nums = extract_numbers(f"{api_name} {api_strength}")
    if edl_nums and (edl_nums & api_nums):
        score += 4
    elif edl_nums and api_nums and not (edl_nums & api_nums):
        score -= 1

    # Dosage form agreement
    for kw in DOSAGE_KEYWORDS:
        if kw in form_norm and (kw in api_form or kw in api_name):
            score += 3
            break

    # Prefer EDL items over Non-EDL when tied
    if str(api_item.get("edltype") or "").strip().upper() == "EDL":
        score += 1

    # Slight preference for items with live stock available
    if parse_int(api_item.get("readyforissue")) > 0:
        score += 1

    return score


def map_edl_to_api_items(
    edl_list: List[Dict[str, Any]], catalog: List[Dict[str, Any]]
) -> Dict[str, Dict[str, Any]]:
    """Return {edl_code: best_matching_api_item} for our EDL catalog."""
    matched: Dict[str, Dict[str, Any]] = {}
    for edl_item in edl_list:
        code = edl_item.get("code")
        if not code:
            continue
        best_item: Optional[Dict[str, Any]] = None
        best_score = 0
        for api_item in catalog:
            if not api_item.get("itemid"):
                continue
            sc = score_catalog_match(edl_item, api_item)
            if sc > best_score:
                best_score = sc
                best_item = api_item
        if best_item is not None and best_score >= 6:
            matched[code] = best_item
    return matched


def match_district_for_warehouse(warehousename: str) -> Optional[str]:
    low = (warehousename or "").strip().lower()
    for dist_id, aliases in DISTRICT_WAREHOUSE_ALIASES.items():
        if any(alias in low for alias in aliases):
            return dist_id
    return None


def atomic_write_text(target_path: Path, content: str) -> None:
    target_path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp_name = tempfile.mkstemp(prefix=".tmp_", dir=str(target_path.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as tmp_file:
            tmp_file.write(content)
            tmp_file.flush()
            os.fsync(tmp_file.fileno())
        os.replace(tmp_name, target_path)
    except Exception:
        if os.path.exists(tmp_name):
            os.remove(tmp_name)
        raise


def atomic_write_json(target_path: Path, data: Dict[str, Any]) -> None:
    atomic_write_text(target_path, json.dumps(data, ensure_ascii=False, indent=2))


def rebuild_data_js(dataset: Dict[str, Any]) -> bool:
    """Keep embedded FALLBACK_DATA in assets/js/data.js aligned with cgmsc_data.json."""
    if not DATA_JS.exists():
        return False
    js_text = DATA_JS.read_text(encoding="utf-8")
    start_marker = "var FALLBACK_DATA = "
    end_marker = "\n\n  var STORAGE_KEYS = {"
    start_idx = js_text.find(start_marker)
    end_idx = js_text.find(end_marker)
    if start_idx == -1 or end_idx == -1 or end_idx <= start_idx:
        print("[WARN] Could not locate FALLBACK_DATA markers in assets/js/data.js")
        return False
    json_str = json.dumps(dataset, ensure_ascii=False, indent=2)
    updated_js = js_text[: start_idx + len(start_marker)] + json_str + ";" + js_text[end_idx:]
    atomic_write_text(DATA_JS, updated_js)
    return True


def load_existing_sync_log() -> Dict[str, Any]:
    if SYNC_LOG_JSON.exists():
        try:
            return json.loads(SYNC_LOG_JSON.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {
        "last_attempt": None,
        "last_success": None,
        "source_status": "CACHED_SNAPSHOT",
        "records_parsed": 0,
        "matched_updates": 0,
        "last_error": None,
        "scraper_version": SCRAPER_VERSION,
    }


def main() -> int:
    attempt_ts = ist_now_iso()
    sync_log = load_existing_sync_log()
    sync_log["last_attempt"] = attempt_ts
    sync_log["scraper_version"] = SCRAPER_VERSION
    sync_log["last_error"] = None

    if not DATA_JSON.exists():
        msg = f"Missing dataset file: {DATA_JSON}"
        print(f"[ERROR] {msg}")
        sync_log["last_error"] = msg
        atomic_write_json(SYNC_LOG_JSON, sync_log)
        return 1

    existing_data: Dict[str, Any] = json.loads(DATA_JSON.read_text(encoding="utf-8"))
    edl_list = existing_data.get("edl", [])
    fac_district = {f["id"]: f["district_id"] for f in existing_data.get("facilities", [])}

    session = build_session()
    catalog: List[Dict[str, Any]] = []

    try:
        print(f"[SYNC] Fetching catalog: {ITEM_CATALOG_URL}")
        resp = session.get(ITEM_CATALOG_URL, timeout=REQUEST_TIMEOUT)
        resp.raise_for_status()
        payload = resp.json()
        if isinstance(payload, list):
            catalog = payload
        print(f"[SYNC] Catalog loaded: {len(catalog)} live items from CGMSCHO_API2")
    except Exception as exc:
        err = f"Catalog API failed: {type(exc).__name__}: {exc}"
        print(f"[WARN] {err}")
        sync_log["last_error"] = err
        sync_log["source_status"] = "CACHED_SNAPSHOT"
        atomic_write_json(SYNC_LOG_JSON, sync_log)
        return 0

    matched_map = map_edl_to_api_items(edl_list, catalog)
    print(f"[SYNC] Matched {len(matched_map)}/{len(edl_list)} EDL medicines to CGMSCL itemid values")
    for edl_code, api_item in list(matched_map.items())[:8]:
        print(
            f"[SYNC]   {edl_code} -> itemid={api_item.get('itemid')} "
            f"code={api_item.get('itemcode')} name={str(api_item.get('itemname'))[:45]!r}"
        )

    # Fetch per-warehouse live stock for each matched medicine
    # dist_qty_map[district_id][edl_code] = {"qty": int, "pending": int, "issuedfy": int}
    dist_qty_map: Dict[str, Dict[str, Dict[str, int]]] = {}
    dist_wh_ids: Dict[str, int] = {}
    warehouse_rows_total = 0

    for edl_code, api_item in matched_map.items():
        itemid = api_item.get("itemid")
        try:
            w_resp = session.get(
                WAREHOUSE_STOCK_URL,
                params={"whid": 0, "mitemid": itemid},
                timeout=REQUEST_TIMEOUT,
            )
            w_resp.raise_for_status()
            w_rows = w_resp.json()
            if isinstance(w_rows, list):
                warehouse_rows_total += len(w_rows)
                for row in w_rows:
                    dist_id = match_district_for_warehouse(row.get("warehousename") or "")
                    if not dist_id:
                        continue
                    if row.get("warehouseid") and dist_id not in dist_wh_ids:
                        try:
                            dist_wh_ids[dist_id] = int(row["warehouseid"])
                        except (TypeError, ValueError):
                            pass
                    dist_qty_map.setdefault(dist_id, {})[edl_code] = {
                        "qty": parse_int(row.get("readyforissue")),
                        "pending": parse_int(row.get("pending")),
                        "issuedfy": parse_int(row.get("issuedfy")),
                    }
        except Exception as exc:
            print(f"[WARN] WarehouseWiseStock failed for {edl_code} (itemid={itemid}): {exc}")
        time.sleep(POLITE_DELAY_SEC)

    matched_updates = 0
    updated_districts: Set[str] = set()

    for item in existing_data.get("inventory", []):
        fac_id = item.get("facility_id", "")
        if "-DDW-" not in fac_id:
            continue
        dist_id = fac_district.get(fac_id)
        edl_code = item.get("edl_code")
        if not dist_id or dist_id not in dist_qty_map:
            continue
        live_entry = dist_qty_map[dist_id].get(edl_code)
        if not live_entry:
            continue

        qty = live_entry["qty"]
        reorder = item.get("reorder_level", 20)
        item["qty_packs"] = qty
        item["status"] = "OUT_OF_STOCK" if qty == 0 else ("LOW_STOCK" if qty <= reorder else "IN_STOCK")
        trend = list(item.get("trend_7d") or [])
        if len(trend) >= 7:
            trend = trend[1:] + [qty]
        else:
            trend.append(qty)
        item["trend_7d"] = trend
        item["issued_fy"] = live_entry["issuedfy"]
        item["pending_qc"] = live_entry["pending"]
        matched_updates += 1
        updated_districts.add(dist_id)

    # Secondary probe: check per-facility DHS/DME stock & issuance using discovered warehouse IDs
    facility_issuance_updates = 0
    dhs_probe_url = f"{API_BASE}/HO/getDhsDmeStock"
    fac_by_dist: Dict[str, List[Dict[str, Any]]] = {}
    for f in existing_data.get("facilities", []):
        if f.get("type") != "WAREHOUSE":
            fac_by_dist.setdefault(f.get("district_id", ""), []).append(f)

    if dist_wh_ids and matched_map:
        sample_edl_code, sample_api_item = next(iter(matched_map.items()))
        sample_itemid = sample_api_item.get("itemid")
        sample_dist, sample_whid = next(iter(dist_wh_ids.items()))
        try:
            p_resp = session.get(
                dhs_probe_url,
                params={
                    "whid": sample_whid,
                    "hodid": 2,
                    "distid": 0,
                    "itemid": sample_itemid,
                    "userid": 0,
                    "coll_cmho": 0,
                    "facilityid": 0,
                },
                timeout=15,
            )
            print(f"[SYNC] Probe getDhsDmeStock (whid={sample_whid}, itemid={sample_itemid}) -> HTTP {p_resp.status_code} ({len(p_resp.text)} bytes)")
            if p_resp.status_code == 200:
                p_rows = p_resp.json()
                if isinstance(p_rows, list) and p_rows:
                    print(f"[SYNC]   Sample facility row keys: {list(p_rows[0].keys())[:12]}")
                    # Attempt matching facility names to our 29 non-warehouse hospitals/CHCs/PHCs
                    fac_updated_set = set()
                    for row in p_rows:
                        r_name = normalize_text(str(row.get("facilityname") or row.get("facname") or row.get("name") or ""))
                        if not r_name:
                            continue
                        for f in fac_by_dist.get(sample_dist, []):
                            f_tokens = [w for w in normalize_text(f.get("name_en", "")).split() if w not in ("chc", "phc", "district", "hospital", "medical", "college")]
                            if f_tokens and all(t in r_name for t in f_tokens[:1]):
                                f["data_tier"] = "LIVE_ISSUANCE"
                                f["last_updated_at"] = attempt_ts
                                fac_updated_set.add(f["id"])
                    facility_issuance_updates = len(fac_updated_set)
                    print(f"[SYNC]   Matched {facility_issuance_updates} facility issuance entries in {sample_dist}")
        except Exception as exc:
            print(f"[SYNC] Probe getDhsDmeStock skipped: {type(exc).__name__}: {exc}")

    # Tertiary probe: record reachability of public Facility_Issue_Summary.aspx
    try:
        iss_resp = session.get("https://dpdmis.in/DPDMISStock/FacilityIssue/Facility_Issue_Summary.aspx", timeout=12)
        print(f"[SYNC] Probe Facility_Issue_Summary.aspx -> HTTP {iss_resp.status_code} ({len(iss_resp.text)} bytes)")
    except Exception as exc:
        print(f"[SYNC] Probe Facility_Issue_Summary.aspx skipped: {type(exc).__name__}")

    sync_log["warehouse_ids"] = dist_wh_ids
    sync_log["facility_issuance_updates"] = facility_issuance_updates

    if matched_updates > 0:
        for fac in existing_data.get("facilities", []):
            if fac.get("type") == "WAREHOUSE" and fac.get("district_id") in updated_districts:
                fac["last_updated_at"] = attempt_ts

        existing_data["meta"]["last_updated"] = attempt_ts
        existing_data["meta"]["published_at"] = attempt_ts
        existing_data["meta"]["source"] = "CGMSCL / DPDMIS Live JSON API (dpdmis.in)"
        atomic_write_json(DATA_JSON, existing_data)
        rebuild_data_js(existing_data)

        sync_log["last_success"] = attempt_ts
        sync_log["source_status"] = "LIVE_DPDMIS_SYNC"
        sync_log["records_parsed"] = warehouse_rows_total
        sync_log["matched_edl"] = len(matched_map)
        sync_log["matched_updates"] = matched_updates
        sync_log["updated_districts"] = sorted(updated_districts)
        sync_log["last_error"] = None
        print(
            f"[OK] LIVE SYNC SUCCESS: updated {matched_updates} warehouse stock records "
            f"across {len(updated_districts)} districts ({sorted(updated_districts)})."
        )
    else:
        sync_log["source_status"] = "CACHED_SNAPSHOT"
        sync_log["records_parsed"] = warehouse_rows_total
        sync_log["matched_edl"] = len(matched_map)
        sync_log["matched_updates"] = 0
        sync_log["last_error"] = (
            f"Fetched {len(catalog)} catalog items and {warehouse_rows_total} warehouse rows, "
            f"but updated 0 local warehouse records."
        )
        print(f"[WARN] {sync_log['last_error']} Preserving existing cgmsc_data.json.")

    atomic_write_json(SYNC_LOG_JSON, sync_log)
    print(f"[OK] Updated {SYNC_LOG_JSON} (status={sync_log['source_status']}).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

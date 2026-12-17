#!/usr/bin/env python3
"""
CGMSC Medicine Finder — Polite DPDMIS / CGMSCL Data Sync Script

Fetches public Essential Drug List (EDL) stock reports from CGMSCL's live
public reporting portal (dpdmis.in):
  1. Primary:  https://dpdmis.in/DPDMISStock/Reports/RptWarehouseStockCGMSCL.aspx
  2. Fallback: https://dpdmis.in/DPDMISStock/Reports/DrugWisewarehousesrptCGMSCL.aspx

Safety & observability guarantees:
- Always updates data/sync_log.json with attempt time, status, and error details.
- Dynamically detects ASP.NET WebForms hidden fields and dropdown control names.
- Matches DPDMIS items to existing EDL catalog entries by code OR salt/name + form.
- Atomically writes data/cgmsc_data.json AND refreshes embedded FALLBACK_DATA in
  assets/js/data.js so both online and offline (file://) modes stay synchronized.
- Preserves existing cgmsc_data.json untouched if live fetch fails or yields < 20
  valid rows, while logging clear diagnostics in GitHub Actions output.
"""

from __future__ import annotations

import datetime as dt
import json
import os
import re
import tempfile
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import requests
from bs4 import BeautifulSoup
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

REPO_ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = REPO_ROOT / "data"
DATA_JSON = DATA_DIR / "cgmsc_data.json"
SYNC_LOG_JSON = DATA_DIR / "sync_log.json"
DATA_JS = REPO_ROOT / "assets" / "js" / "data.js"

WAREHOUSE_REPORT_URL = "https://dpdmis.in/DPDMISStock/Reports/RptWarehouseStockCGMSCL.aspx"
DRUGWISE_REPORT_URL = "https://dpdmis.in/DPDMISStock/Reports/DrugWisewarehousesrptCGMSCL.aspx"

MIN_VALID_ROWS = 20
REQUEST_TIMEOUT = 30
SCRAPER_VERSION = "4.0.1"

# Maps district_id in cgmsc_data.json -> warehouse option label substrings on dpdmis.in
DISTRICT_WAREHOUSE_LABELS: Dict[str, List[str]] = {
    "korba": ["korba"],
    "raipur": ["raipur"],
    "bilaspur": ["bilaspur"],
    "durg": ["durg"],
    "rajnandgaon": ["rajnandgaon"],
    "surguja": ["ambikapur", "surguja"],
    "bastar": ["jagdalpur", "bastar"],
}

DOSAGE_KEYWORDS = ("tablet", "capsule", "syrup", "suspension", "drop", "injection", "inj", "iv", "sachet", "cream", "ointment", "inhaler", "solution")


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
                "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
            ),
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-IN,en;q=0.9,hi;q=0.8",
        }
    )
    return session


def extract_form_inputs(soup: BeautifulSoup) -> Dict[str, str]:
    payload: Dict[str, str] = {}
    for inp in soup.find_all("input"):
        name = inp.get("name")
        if not name:
            continue
        itype = (inp.get("type") or "text").lower()
        if itype in ("hidden", "text"):
            payload[name] = str(inp.get("value") or "")
    return payload


def find_warehouse_select(soup: BeautifulSoup) -> Tuple[Optional[str], Dict[str, str]]:
    """Locate the warehouse <select> element and map lowercase label -> option value."""
    for sel in soup.find_all("select"):
        name = sel.get("name")
        if not name:
            continue
        options: Dict[str, str] = {}
        for opt in sel.find_all("option"):
            val = (opt.get("value") or "").strip()
            txt = opt.get_text(strip=True)
            if not txt or "select" in txt.lower():
                continue
            options[txt.lower()] = val or txt
        # Match dropdown containing familiar Chhattisgarh warehouse names
        if any(k in " ".join(options.keys()) for k in ("raipur", "korba", "bilaspur")):
            return name, options
    return None, {}


def find_submit_button(soup: BeautifulSoup) -> Optional[Tuple[str, str]]:
    for btn in soup.find_all(["input", "button"]):
        btype = (btn.get("type") or "").lower()
        name = btn.get("name")
        val = (btn.get("value") or btn.get_text(strip=True) or "").lower()
        if btype == "submit" and name and any(w in val for w in ("show", "submit", "go", "view", "search")):
            return name, str(btn.get("value") or "Show")
    return None


def parse_number(raw: str) -> Optional[int]:
    cleaned = re.sub(r"[^0-9.\-]", "", raw or "")
    if not cleaned or cleaned in (".", "-", "-."):
        return None
    try:
        return max(0, int(round(float(cleaned))))
    except ValueError:
        return None


def parse_stock_rows(html: str, debug_label: str = "") -> List[Dict[str, Any]]:
    """Flexibly extract drug code, drug name, and stock quantity from DPDMIS tables."""
    soup = BeautifulSoup(html, "html.parser")
    rows_out: List[Dict[str, Any]] = []
    printed_debug = False

    for table in soup.find_all("table"):
        header_map: Dict[str, int] = {}
        all_trs = table.find_all("tr")
        for tr in all_trs:
            cells_raw = tr.find_all(["th", "td"])
            texts_low = [c.get_text(" ", strip=True).lower() for c in cells_raw]
            joined_low = " ".join(texts_low)

            # Detect ASP.NET GridView header rows (whether <th> or <td>)
            if (
                tr.find("th")
                or (
                    len(texts_low) >= 4
                    and any(w in joined_low for w in ("item name", "drug name", "item code", "drug code"))
                    and any(w in joined_low for w in ("stock", "qty", "ready", "available", "unit"))
                )
            ):
                if any(w in joined_low for w in ("item", "drug", "stock", "code", "ready")):
                    header_map = {}
                    for idx, h in enumerate(texts_low):
                        if "code" in h and "code" not in header_map:
                            header_map["code"] = idx
                        elif any(k in h for k in ("drug name", "item name", "medicine", "drug", "item")) and "name" not in header_map:
                            header_map["name"] = idx
                        elif any(k in h for k in ("ready", "current stock", "available stock", "stock", "qty")) and "qty" not in header_map:
                            header_map["qty"] = idx
                    if debug_label and not printed_debug:
                        print(f"[SYNC] Header ({debug_label}): {texts_low} -> map={header_map}")
                        printed_debug = True
                    continue

            tds = [c.get_text(" ", strip=True) for c in tr.find_all("td")]
            if len(tds) < 3:
                continue

            code = ""
            name = ""
            qty: Optional[int] = None

            if "name" in header_map and "qty" in header_map:
                if "code" in header_map and header_map["code"] < len(tds):
                    code = tds[header_map["code"]]
                if header_map["name"] < len(tds):
                    name = tds[header_map["name"]]
                if header_map["qty"] < len(tds):
                    qty = parse_number(tds[header_map["qty"]])
            else:
                code_candidate = tds[0] if len(tds[0]) <= 20 else ""
                text_candidates = [c for c in tds if len(c) > 5 and any(ch.isalpha() for ch in c)]
                num_candidates = [parse_number(c) for c in reversed(tds) if parse_number(c) is not None]
                if text_candidates and num_candidates:
                    code = code_candidate if re.match(r"^[A-Za-z0-9\-/]{2,18}$", code_candidate) else ""
                    name = max(text_candidates, key=len)
                    qty = num_candidates[0]

            if not name or qty is None:
                continue
            low_name = name.lower()
            if low_name in ("total", "grand total", "drug name", "item name") or "note:-" in low_name:
                continue

            rows_out.append(
                {
                    "dpdmis_code": code.strip(),
                    "drug_name": name.strip(),
                    "raw_text": " | ".join(tds),
                    "qty_packs": qty,
                }
            )

    if debug_label and rows_out:
        for sample in rows_out[:5]:
            print(f"[SYNC] Sample ({debug_label}): code={sample['dpdmis_code']!r} name={sample['drug_name'][:60]!r} qty={sample['qty_packs']} raw={sample.get('raw_text','')[:90]!r}")

    return rows_out


def normalize_text(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", " ", (text or "").lower()).strip()


def match_edl_item(row: Dict[str, Any], edl_list: List[Dict[str, Any]]) -> Optional[str]:
    """Match a live DPDMIS row to an EDL code in cgmsc_data.json."""
    row_code = (row.get("dpdmis_code") or "").strip().lower()
    row_norm = normalize_text((row.get("drug_name") or "") + " " + (row.get("raw_text") or ""))
    row_tokens = set(row_norm.split())

    # 1. Exact code match (if ever aligned)
    for item in edl_list:
        if row_code and item.get("code", "").lower() == row_code:
            return item["code"]

    # 2. Match by salt/primary ingredient + optional dosage form
    best_code: Optional[str] = None
    best_score = 0

    for item in edl_list:
        salt_norm = normalize_text(item.get("salt") or "")
        name_norm = normalize_text(item.get("name_en") or "")
        form_norm = normalize_text(item.get("dosage_form") or "")
        primary_word = (salt_norm.split() or [""])[0]
        if len(primary_word) < 3:
            continue
        if primary_word not in row_tokens and primary_word not in row_norm:
            continue

        score = 2
        # Bonus if full salt phrase appears
        if salt_norm and salt_norm in row_norm:
            score += 3
        # Bonus if dosage form agrees (tablet vs syrup vs injection)
        for kw in DOSAGE_KEYWORDS:
            if kw in form_norm and kw in row_norm:
                score += 2
                break
        # Bonus if strength digits match (e.g., 500, 250, 125)
        strength_nums = set(re.findall(r"\b\d{2,4}\b", name_norm))
        row_nums = set(re.findall(r"\b\d{2,4}\b", row_norm))
        if strength_nums and (strength_nums & row_nums):
            score += 2

        if score > best_score:
            best_score = score
            best_code = item["code"]

    return best_code if best_score >= 3 else None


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


def fetch_warehouse_stocks(session: requests.Session) -> Tuple[Dict[str, List[Dict[str, Any]]], List[str]]:
    """Fetch per-district warehouse stock from RptWarehouseStockCGMSCL.aspx."""
    notes: List[str] = []
    by_district: Dict[str, List[Dict[str, Any]]] = {}

    resp = session.get(WAREHOUSE_REPORT_URL, timeout=REQUEST_TIMEOUT)
    resp.raise_for_status()
    notes.append(f"GET {WAREHOUSE_REPORT_URL} -> {resp.status_code} ({len(resp.text)} bytes)")

    soup = BeautifulSoup(resp.text, "html.parser")
    select_name, options = find_warehouse_select(soup)
    if not select_name or not options:
        notes.append("Warehouse <select> dropdown not found on RptWarehouseStockCGMSCL.aspx")
        return by_district, notes

    notes.append(f"Found dropdown '{select_name}' with {len(options)} warehouse options")
    base_inputs = extract_form_inputs(soup)
    submit_btn = find_submit_button(soup)

    for district_id, aliases in DISTRICT_WAREHOUSE_LABELS.items():
        matched_val = None
        matched_label = None
        for label, val in options.items():
            if any(alias in label for alias in aliases):
                matched_val = val
                matched_label = label
                break
        if not matched_val:
            notes.append(f"No warehouse option matched district '{district_id}'")
            continue

        payload = dict(base_inputs)
        payload["__EVENTTARGET"] = select_name
        payload["__EVENTARGUMENT"] = ""
        payload[select_name] = matched_val
        if submit_btn:
            payload[submit_btn[0]] = submit_btn[1]

        try:
            post_resp = session.post(WAREHOUSE_REPORT_URL, data=payload, timeout=REQUEST_TIMEOUT)
            post_resp.raise_for_status()
            rows = parse_stock_rows(post_resp.text, debug_label=district_id if district_id == "korba" else "")
            if rows:
                by_district[district_id] = rows
                notes.append(f"Warehouse '{matched_label}' ({district_id}): parsed {len(rows)} rows")
            else:
                notes.append(f"Warehouse '{matched_label}' ({district_id}): 0 rows parsed ({len(post_resp.text)} bytes)")
        except Exception as exc:
            notes.append(f"Warehouse '{matched_label}' ({district_id}) fetch error: {exc}")

    return by_district, notes


def fetch_drugwise_fallback(session: requests.Session) -> Tuple[List[Dict[str, Any]], str]:
    resp = session.get(DRUGWISE_REPORT_URL, timeout=REQUEST_TIMEOUT)
    resp.raise_for_status()
    rows = parse_stock_rows(resp.text)
    return rows, f"GET {DRUGWISE_REPORT_URL} -> {resp.status_code} ({len(resp.text)} bytes, {len(rows)} rows)"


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

    session = build_session()
    source_status = "CACHED_SNAPSHOT"
    total_parsed = 0
    matched_updates = 0
    diagnostics: List[str] = []

    by_district: Dict[str, List[Dict[str, Any]]] = {}
    fallback_rows: List[Dict[str, Any]] = []

    try:
        by_district, wh_notes = fetch_warehouse_stocks(session)
        diagnostics.extend(wh_notes)
        total_parsed = sum(len(v) for v in by_district.values())
    except Exception as exc:
        err_msg = f"Primary warehouse fetch failed: {type(exc).__name__}: {exc}"
        diagnostics.append(err_msg)
        sync_log["last_error"] = err_msg

    if total_parsed < MIN_VALID_ROWS:
        try:
            fallback_rows, fb_note = fetch_drugwise_fallback(session)
            diagnostics.append(fb_note)
            if len(fallback_rows) > total_parsed:
                total_parsed = len(fallback_rows)
        except Exception as exc:
            err_msg = f"Fallback drugwise fetch failed: {type(exc).__name__}: {exc}"
            diagnostics.append(err_msg)
            sync_log["last_error"] = err_msg

    for line in diagnostics:
        print(f"[SYNC] {line}")

    if DATA_JSON.exists() and (sum(len(v) for v in by_district.values()) >= MIN_VALID_ROWS or len(fallback_rows) >= MIN_VALID_ROWS):
        existing_data: Dict[str, Any] = json.loads(DATA_JSON.read_text(encoding="utf-8"))
        edl_list = existing_data.get("edl", [])
        fac_district = {f["id"]: f["district_id"] for f in existing_data.get("facilities", [])}
        updated_districts = set()

        if by_district:
            # Map district -> {edl_code: qty_packs}
            dist_qty_map: Dict[str, Dict[str, int]] = {}
            for dist_id, rows in by_district.items():
                code_map: Dict[str, int] = {}
                for row in rows:
                    edl_code = match_edl_item(row, edl_list)
                    if edl_code:
                        code_map[edl_code] = row["qty_packs"]
                if code_map:
                    dist_qty_map[dist_id] = code_map

            for item in existing_data.get("inventory", []):
                dist_id = fac_district.get(item.get("facility_id", ""))
                fac_id = item.get("facility_id", "")
                if not dist_id or dist_id not in dist_qty_map:
                    continue
                # Update district drug warehouses directly with live warehouse stock
                if "-DDW-" in fac_id and item.get("edl_code") in dist_qty_map[dist_id]:
                    qty = dist_qty_map[dist_id][item["edl_code"]]
                    reorder = item.get("reorder_level", 20)
                    item["qty_packs"] = qty
                    item["status"] = "OUT_OF_STOCK" if qty == 0 else ("LOW_STOCK" if qty <= reorder else "IN_STOCK")
                    trend = list(item.get("trend_7d") or [])
                    if len(trend) >= 7:
                        trend = trend[1:] + [qty]
                    else:
                        trend.append(qty)
                    item["trend_7d"] = trend
                    matched_updates += 1
                    updated_districts.add(dist_id)
        elif fallback_rows:
            global_map: Dict[str, int] = {}
            for row in fallback_rows:
                edl_code = match_edl_item(row, edl_list)
                if edl_code:
                    global_map[edl_code] = row["qty_packs"]
            for item in existing_data.get("inventory", []):
                fac_id = item.get("facility_id", "")
                if "-DDW-" in fac_id and item.get("edl_code") in global_map:
                    qty = global_map[item["edl_code"]]
                    reorder = item.get("reorder_level", 20)
                    item["qty_packs"] = qty
                    item["status"] = "OUT_OF_STOCK" if qty == 0 else ("LOW_STOCK" if qty <= reorder else "IN_STOCK")
                    matched_updates += 1
                    updated_districts.add(fac_district.get(fac_id, ""))

        if matched_updates > 0:
            for fac in existing_data.get("facilities", []):
                if fac.get("type") == "WAREHOUSE" and fac.get("district_id") in updated_districts:
                    fac["last_updated_at"] = attempt_ts

            existing_data["meta"]["last_updated"] = attempt_ts
            existing_data["meta"]["published_at"] = attempt_ts
            existing_data["meta"]["source"] = "CGMSCL / DPDMIS Live Sync (dpdmis.in)"
            atomic_write_json(DATA_JSON, existing_data)
            rebuild_data_js(existing_data)

            source_status = "LIVE_DPDMIS_SYNC"
            sync_log["last_success"] = attempt_ts
            sync_log["records_parsed"] = total_parsed
            sync_log["matched_updates"] = matched_updates
            sync_log["last_error"] = None
            print(f"[OK] Updated {matched_updates} live warehouse stock records across {len(updated_districts)} districts.")
        else:
            sync_log["last_error"] = f"Parsed {total_parsed} rows from dpdmis.in but matched 0 EDL catalog items."
            print(f"[WARN] {sync_log['last_error']} Preserving existing cgmsc_data.json.")
    else:
        if not sync_log.get("last_error"):
            sync_log["last_error"] = f"Parsed {total_parsed} rows (< {MIN_VALID_ROWS} threshold) from dpdmis.in."
        print(f"[INFO] {sync_log['last_error']} Preserving existing cgmsc_data.json untouched.")

    sync_log["source_status"] = source_status
    atomic_write_json(SYNC_LOG_JSON, sync_log)
    print(f"[OK] Updated {SYNC_LOG_JSON} (status={source_status}, parsed={total_parsed}, matched={matched_updates}).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

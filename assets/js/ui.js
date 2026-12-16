(function (global) {
  "use strict";

  var CGMSC = global.CGMSC = global.CGMSC || {};

  var I18N = {
    en: {
      app_title: "CGMSC Citizen Health Portal",
      label_district: "District",
      label_facility: "Facility",
      label_search: "Search Medicine, Salt, or Code",
      label_quick_search: "Quick:",
      label_edl_search: "Search EDL Catalog",
      btn_slip: "OPD Slip",
      btn_saved: "★ Saved",
      btn_print: "Print Slip",
      btn_csv: "Export CSV",
      kpi_medicines: "EDL Medicines Tracked",
      kpi_facilities: "Facilities Covered",
      kpi_availability: "In-Stock Availability",
      kpi_stockouts: "Critical Stock-Outs",
      tab_1: "Medicine & Stock Finder",
      tab_2: "EDL Drug Directory",
      tab_3: "Hospitals & Stock Health",
      tab_4: "Citizen Guide & Helplines",
      empty_stock: "No matching medicine inventory records found for the current filters.",
      guide_helplines_title: "Chhattisgarh Public Health Helplines",
      guide_helplines_desc: "Toll-free 24x7 emergency and citizen grievance numbers across all Chhattisgarh districts:",
      guide_counter_title: "Verifying Free EDL Medicines at Hospital Counters",
      guide_calc_title: "DPDMIS Pack-to-Unit Calculator",
      guide_calc_desc: "DPDMIS warehouses report stock in packs/boxes. Tablets & Capsules multiply by 100 units/pack; Syrups, Drops, Injections & IV fluids count 1:1.",
      disclaimer_text: "Unofficial Citizen Utility — Built for public accessibility using open data from CGMSCL & DPDMIS. Not an official government portal. Always verify critical medicine availability directly at your nearest government hospital or health center.",
      all_districts: "All Districts (Chhattisgarh)",
      all_facilities: "All Facilities in District",
      status_IN_STOCK: "In Stock",
      status_LOW_STOCK: "Low Stock",
      status_OUT_OF_STOCK: "Out of Stock",
      check_stock_btn: "Check Hospital Stock →",
      view_inv_btn: "View Facility Inventory →",
      stock_updated_prefix: "Stock Updated: "
    },
    hi: {
      app_title: "सीजीएमएससी नागरिक स्वास्थ्य पोर्टल",
      label_district: "जिला",
      label_facility: "अस्पताल / केंद्र",
      label_search: "दवा, सॉल्ट या कोड खोजें",
      label_quick_search: "त्वरित:",
      label_edl_search: "दवा सूची खोजें",
      btn_slip: "OPD पर्ची",
      btn_saved: "★ सहेजे गए",
      btn_print: "पर्ची प्रिंट",
      btn_csv: "CSV डाउनलोड",
      kpi_medicines: "कुल EDL दवाएं",
      kpi_facilities: "शामिल स्वास्थ्य केंद्र",
      kpi_availability: "उपलब्धता प्रतिशत",
      kpi_stockouts: "स्टॉक-आउट अलर्ट",
      tab_1: "दवा और स्टॉक खोजें",
      tab_2: "आवश्यक दवा सूची (EDL)",
      tab_3: "अस्पताल व स्टॉक स्वास्थ्य",
      tab_4: "नागरिक गाइड व हेल्पलाइन",
      empty_stock: "वर्तमान फ़िल्टर के लिए कोई दवा स्टॉक रिकॉर्ड नहीं मिला।",
      guide_helplines_title: "छत्तीसगढ़ जन स्वास्थ्य हेल्पलाइन नंबर",
      guide_helplines_desc: "छत्तीसगढ़ के सभी जिलों में 24x7 टोल-फ्री आपातकालीन और शिकायत नंबर:",
      guide_counter_title: "अस्पताल काउंटर पर मुफ्त EDL दवा कैसे प्राप्त करें",
      guide_calc_title: "DPDMIS पैक-से-यूनिट कैलकुलेटर",
      guide_calc_desc: "DPDMIS में स्टॉक पैक में दर्ज होता है। टैबलेट/कैप्सूल × 100 और सिरप/ड्रॉप/इंजेक्शन × 1 के हिसाब से गिने जाते हैं।",
      disclaimer_text: "अनौपचारिक नागरिक उपयोगिता — CGMSCL और DPDMIS के खुले डेटा से जन-सुविधा हेतु निर्मित। यह आधिकारिक सरकारी पोर्टल नहीं है। कृपया नजदीकी सरकारी अस्पताल में स्टॉक की पुष्टि अवश्य करें।",
      all_districts: "सभी जिले (छत्तीसगढ़)",
      all_facilities: "जिले के सभी स्वास्थ्य केंद्र",
      status_IN_STOCK: "उपलब्ध",
      status_LOW_STOCK: "कम स्टॉक",
      status_OUT_OF_STOCK: "स्टॉक समाप्त",
      check_stock_btn: "अस्पताल स्टॉक देखें →",
      view_inv_btn: "केंद्र का स्टॉक देखें →",
      stock_updated_prefix: "स्टॉक अपडेट: "
    }
  };

  var TYPE_LABELS = {
    WAREHOUSE: "Warehouse",
    DIST_HOSPITAL: "Dist. Hospital",
    CHC: "CHC",
    PHC: "PHC"
  };

  var toastTimer = null;

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(lang, key) {
    var dict = I18N[lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  function formatNumber(n) {
    return Number(n || 0).toLocaleString("en-IN");
  }

  function formatIstTimestamp(isoStr) {
    if (!isoStr) return "--";
    try {
      var d = new Date(isoStr);
      if (isNaN(d.getTime())) return String(isoStr);
      return d.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }) + " IST";
    } catch (e) {
      return String(isoStr);
    }
  }

  function showToast(msg) {
    var toast = document.getElementById("toastBanner");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2400);
  }

  function copyText(text, successMsg) {
    if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
      global.navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || "Copied to clipboard");
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg || "Copied to clipboard");
    } catch (e) {
      showToast("Copy not supported on this browser");
    }
  }

  function applyTranslations(lang) {
    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(lang, key);
    });
    var titleEl = document.getElementById("appTitleText");
    if (titleEl) titleEl.textContent = t(lang, "app_title");
  }

  function animateValue(el, target, suffix) {
    if (!el) return;
    var endVal = Number(target) || 0;
    var suf = suffix || "";
    var startVal = parseInt(el.getAttribute("data-val") || "0", 10);
    if (isNaN(startVal)) startVal = 0;
    el.setAttribute("data-val", String(endVal));

    var prefersReduced = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || startVal === endVal) {
      el.textContent = formatNumber(endVal) + suf;
      return;
    }

    var duration = 280;
    var startTime = performance.now();
    function step(now) {
      var progress = Math.min((now - startTime) / duration, 1);
      var current = Math.round(startVal + (endVal - startVal) * progress);
      el.textContent = formatNumber(current) + suf;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  function renderSparkBars(trend) {
    var arr = Array.isArray(trend) && trend.length > 0 ? trend : [0, 0, 0, 0, 0, 0, 0];
    var maxVal = Math.max.apply(null, arr.concat([1]));
    var barsHtml = arr.map(function (v) {
      var h = Math.max(12, Math.round((v / maxVal) * 100));
      return '<span class="spark-bar" style="height:' + h + '%" title="' + escapeHtml(v) + ' packs"></span>';
    }).join("");
    return '<span class="spark-bars" aria-label="7-day stock trend">' + barsHtml + "</span>";
  }

  function renderHealthGauge(pct) {
    var clamped = Math.max(0, Math.min(100, Number(pct) || 0));
    var filled = Math.round(clamped / 10);
    var empty = 10 - filled;
    return "[" + "█".repeat(filled) + "░".repeat(empty) + "] " + clamped + "%";
  }

  function populateDistrictSelect(selectEl, districts, selectedId, lang) {
    if (!selectEl) return;
    var html = '<option value="ALL">' + escapeHtml(t(lang, "all_districts")) + "</option>";
    districts.forEach(function (d) {
      var label = lang === "hi" ? d.name_hi + " (" + d.name_en + ")" : d.name_en;
      var sel = d.id === selectedId ? " selected" : "";
      html += '<option value="' + escapeHtml(d.id) + '"' + sel + ">" + escapeHtml(label) + "</option>";
    });
    selectEl.innerHTML = html;
  }

  function populateFacilitySelect(selectEl, facilities, selectedFacilityId, lang) {
    if (!selectEl) return;
    var html = '<option value="ALL">' + escapeHtml(t(lang, "all_facilities")) + "</option>";
    facilities.forEach(function (f) {
      var label = (lang === "hi" ? f.name_hi : f.name_en) + " [" + (TYPE_LABELS[f.type] || f.type) + "]";
      var sel = f.id === selectedFacilityId ? " selected" : "";
      html += '<option value="' + escapeHtml(f.id) + '"' + sel + ">" + escapeHtml(label) + "</option>";
    });
    selectEl.innerHTML = html;
  }

  function renderSyncStatus(syncInfo, isLive, lang) {
    var badge = document.getElementById("syncStatusBadge");
    var textEl = document.getElementById("syncStatusText");
    var tsEl = document.getElementById("lastSyncedLabel");
    if (badge) {
      badge.classList.toggle("live", Boolean(isLive));
    }
    if (textEl) {
      textEl.textContent = isLive ? "Live DPDMIS Sync" : "Cached Snapshot";
    }
    if (tsEl && syncInfo) {
      var rawTs = syncInfo.last_success || syncInfo.last_attempt || (CGMSC.Data.getMeta().last_updated);
      tsEl.textContent = t(lang || "en", "stock_updated_prefix") + formatIstTimestamp(rawTs);
    }
  }

  function renderTicker(rows, lang) {
    var ticker = document.getElementById("newsTicker");
    if (!ticker) return;
    var outItems = rows.filter(function (r) { return r.status === "OUT_OF_STOCK"; }).slice(0, 5);
    var parts = [
      lang === "hi"
        ? "CGMSCL: सभी सरकारी अस्पतालों में EDL जेनेरिक दवाएं 100% निःशुल्क उपलब्ध"
        : "All Essential Drug List (EDL) generic medicines are 100% free at Govt OPDs"
    ];
    outItems.forEach(function (r) {
      var dName = lang === "hi" ? r.drug.name_hi : r.drug.name_en;
      var fName = lang === "hi" ? r.facility.name_hi : r.facility.name_en;
      parts.push("Alert: " + dName + " Out of Stock at " + fName);
    });
    parts.push("Helpline: 104 Arogya Seva · 108 Sanjeevani");
    ticker.innerHTML = "<span>" + escapeHtml(parts.join("  •  ")) + "</span>";
  }

  function renderKpis(kpis) {
    animateValue(document.getElementById("kpiMedicines"), kpis.medicinesTracked, "");
    animateValue(document.getElementById("kpiFacilities"), kpis.facilitiesCovered, "");
    animateValue(document.getElementById("kpiAvailability"), kpis.availabilityPct, "%");
    animateValue(document.getElementById("kpiStockouts"), kpis.stockOuts, "");
  }

  function renderRescueBanner(rescueList, lang) {
    var banner = document.getElementById("rescueBanner");
    if (!banner) return;
    if (!rescueList || rescueList.length === 0) {
      banner.hidden = true;
      banner.innerHTML = "";
      return;
    }

    var blocks = rescueList.slice(0, 2).map(function (res) {
      var drugName = lang === "hi" ? res.drug.name_hi : res.drug.name_en;
      var altHtml = "";
      if (res.alternatives.length > 0) {
        altHtml += "<div><strong>" + (lang === "hi" ? "जिले में नजदीकी उपलब्ध केंद्र:" : "Nearest In-District Facilities with Stock:") + "</strong><ul>";
        res.alternatives.forEach(function (a) {
          var fn = lang === "hi" ? a.facility.name_hi : a.facility.name_en;
          altHtml += "<li>" + escapeHtml(fn) + " — <strong>" + formatNumber(a.total_units) + " " + escapeHtml(a.drug.unit_label) + "</strong> (" + escapeHtml(a.facility.distance_km_from_hq) + " km from HQ)</li>";
        });
        altHtml += "</ul></div>";
      }
      var saltHtml = "";
      if (res.sameSalt.length > 0) {
        saltHtml += "<div><strong>" + (lang === "hi" ? "समान सॉल्ट विकल्प उपलब्ध (" + escapeHtml(res.drug.salt) + "):" : "Same-Salt Therapeutic Equivalents In Stock (" + escapeHtml(res.drug.salt) + "):") + "</strong><ul>";
        res.sameSalt.forEach(function (s) {
          var dn = lang === "hi" ? s.drug.name_hi : s.drug.name_en;
          var fn = lang === "hi" ? s.facility.name_hi : s.facility.name_en;
          saltHtml += "<li>" + escapeHtml(dn) + " at " + escapeHtml(fn) + " — <strong>" + formatNumber(s.total_units) + " " + escapeHtml(s.drug.unit_label) + "</strong></li>";
        });
        saltHtml += "</ul></div>";
      }
      return '<div class="rescue-item"><h3>⚠ ' + escapeHtml(drugName) + " — Out of Stock Alternatives</h3>" + altHtml + saltHtml + "</div>";
    }).join("");

    banner.innerHTML = blocks;
    banner.hidden = false;
  }

  function renderStockResults(rows, state) {
    var tbody = document.getElementById("stockTableBody");
    var cardsContainer = document.getElementById("stockCardsContainer");
    var emptyState = document.getElementById("stockEmptyState");
    if (!tbody || !cardsContainer || !emptyState) return;

    if (rows.length === 0) {
      tbody.innerHTML = "";
      cardsContainer.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    var lang = state.lang;
    var syncInfo = CGMSC.Data.getSyncInfo();
    var updatedLabel = formatIstTimestamp((syncInfo && (syncInfo.last_success || syncInfo.last_attempt)) || CGMSC.Data.getMeta().last_updated);

    var basketSet = {};
    state.basket.forEach(function (c) { basketSet[c] = true; });
    var watchSet = {};
    state.watchlist.forEach(function (w) { watchSet[w] = true; });

    var maxRender = 150;
    var sliced = rows.slice(0, maxRender);

    var trHtml = "";
    var cardHtml = "";

    sliced.forEach(function (r, idx) {
      var drugName = lang === "hi" ? r.drug.name_hi : r.drug.name_en;
      var facName = lang === "hi" ? r.facility.name_hi : r.facility.name_en;
      var typeLabel = TYPE_LABELS[r.facility.type] || r.facility.type;
      var typeClass = "type-badge type-" + r.facility.type;
      var statusText = t(lang, "status_" + r.status);
      var stockText = formatNumber(r.total_units) + " " + r.drug.unit_label + " (" + formatNumber(r.qty_packs) + " Packs)";
      var inBasket = Boolean(basketSet[r.edl_code]);
      var watchKey = r.facility_id + "::" + r.edl_code;
      var inWatch = Boolean(watchSet[watchKey]);
      var sharePayload = drugName + " (" + r.edl_code + ") — " + statusText + " (" + stockText + ") @ " + facName + " [Updated: " + updatedLabel + "]";
      var delay = Math.min(idx * 10, 200);

      trHtml += '<tr style="animation-delay:' + delay + 'ms">' +
        '<td><strong>' + escapeHtml(drugName) + '</strong><br><small class="card-subtitle">' + escapeHtml(r.edl_code) + " · " + escapeHtml(r.drug.dosage_form) + "</small></td>" +
        '<td><span class="salt-tag">' + escapeHtml(r.drug.salt) + "</span></td>" +
        "<td>" + escapeHtml(facName) + '<span class="' + escapeHtml(typeClass) + '">' + escapeHtml(typeLabel) + '</span><br><small class="card-subtitle">' + escapeHtml(r.facility.block) + " · Updated " + escapeHtml(updatedLabel) + "</small></td>" +
        '<td class="num-col"><strong>' + escapeHtml(stockText) + "</strong></td>" +
        "<td>" + renderSparkBars(r.trend_7d) + "</td>" +
        '<td><span class="status-badge status-' + escapeHtml(r.status) + '">' + escapeHtml(statusText) + "</span></td>" +
        '<td><div class="row-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm slip-btn' + (inBasket ? " active" : "") + '" data-action="toggle-basket" data-code="' + escapeHtml(r.edl_code) + '" title="Pin to OPD Slip">' + (inBasket ? "✓ Slip" : "+ Slip") + "</button>" +
          '<button type="button" class="btn btn-secondary btn-sm star-btn' + (inWatch ? " active" : "") + '" data-action="toggle-watch" data-watch="' + escapeHtml(watchKey) + '" title="Save to Watchlist">' + (inWatch ? "★" : "☆") + "</button>" +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="copy-row" data-copy="' + escapeHtml(sharePayload) + '" title="Copy stock info">📋</button>' +
        "</div></td>" +
      "</tr>";

      cardHtml += '<article class="stock-mobile-card" style="animation-delay:' + delay + 'ms">' +
        '<div class="card-header"><div><strong>' + escapeHtml(drugName) + '</strong><div class="card-subtitle">' + escapeHtml(r.edl_code) + " · " + escapeHtml(r.drug.salt) + '</div></div><span class="status-badge status-' + escapeHtml(r.status) + '">' + escapeHtml(statusText) + "</span></div>" +
        '<div>' + escapeHtml(facName) + '<span class="' + escapeHtml(typeClass) + '">' + escapeHtml(typeLabel) + "</span></div>" +
        '<div class="card-header"><span><strong>' + escapeHtml(stockText) + "</strong></span>" + renderSparkBars(r.trend_7d) + "</div>" +
        '<div class="card-subtitle">Updated: ' + escapeHtml(updatedLabel) + "</div>" +
        '<div class="row-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm slip-btn' + (inBasket ? " active" : "") + '" data-action="toggle-basket" data-code="' + escapeHtml(r.edl_code) + '">' + (inBasket ? "✓ In Slip" : "+ Slip") + "</button>" +
          '<button type="button" class="btn btn-secondary btn-sm star-btn' + (inWatch ? " active" : "") + '" data-action="toggle-watch" data-watch="' + escapeHtml(watchKey) + '">' + (inWatch ? "★ Saved" : "☆ Save") + "</button>" +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="copy-row" data-copy="' + escapeHtml(sharePayload) + '">📋 Copy</button>' +
        "</div>" +
      "</article>";
    });

    tbody.innerHTML = trHtml;
    cardsContainer.innerHTML = cardHtml;
  }

  function renderEdlDirectory(edlList, activeCategory, searchQuery, lang) {
    var pillsEl = document.getElementById("edlCategoryPills");
    var gridEl = document.getElementById("edlGrid");
    if (!pillsEl || !gridEl) return;

    var categories = ["ALL"];
    edlList.forEach(function (d) {
      if (categories.indexOf(d.category) === -1) categories.push(d.category);
    });

    pillsEl.innerHTML = categories.map(function (cat) {
      var active = cat === activeCategory ? " active" : "";
      return '<button type="button" class="pill-btn' + active + '" data-edl-cat="' + escapeHtml(cat) + '">' + escapeHtml(cat) + "</button>";
    }).join("");

    var q = (searchQuery || "").trim().toLowerCase();
    var filtered = edlList.filter(function (d) {
      if (activeCategory !== "ALL" && d.category !== activeCategory) return false;
      if (!q) return true;
      var hay = [d.code, d.name_en, d.name_hi, d.salt, d.category, d.usage_en, d.usage_hi].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (filtered.length === 0) {
      gridEl.innerHTML = '<div class="empty-state">No EDL medicines match your filter.</div>';
      return;
    }

    gridEl.innerHTML = filtered.map(function (d) {
      var name = lang === "hi" ? d.name_hi : d.name_en;
      var usage = lang === "hi" ? d.usage_hi : d.usage_en;
      return '<article class="edl-card">' +
        '<div class="card-header">' +
          '<div><h3 class="card-title">' + escapeHtml(name) + '</h3><div class="card-subtitle">' + escapeHtml(d.code) + " · " + escapeHtml(d.dosage_form) + "</div></div>" +
          '<span class="salt-tag">' + escapeHtml(d.category) + "</span>" +
        "</div>" +
        '<div><strong>Salt:</strong> <span class="salt-tag">' + escapeHtml(d.salt) + "</span></div>" +
        "<p style='margin:0'>" + escapeHtml(usage) + "</p>" +
        '<small class="card-subtitle"><strong>Note:</strong> ' + escapeHtml(d.caution_en) + "</small>" +
        '<div><button type="button" class="btn btn-primary btn-sm" data-action="jump-drug" data-code="' + escapeHtml(d.code) + '">' + escapeHtml(t(lang, "check_stock_btn")) + "</button></div>" +
      "</article>";
    }).join("");
  }

  function renderFacilitiesDirectory(statsList, lang) {
    var gridEl = document.getElementById("facilitiesGrid");
    var summaryEl = document.getElementById("facilityDirectorySummary");
    if (!gridEl) return;

    var syncInfo = CGMSC.Data.getSyncInfo();
    var updatedLabel = formatIstTimestamp((syncInfo && (syncInfo.last_success || syncInfo.last_attempt)) || CGMSC.Data.getMeta().last_updated);

    if (summaryEl) {
      summaryEl.textContent = (lang === "hi" ? "कुल प्रदर्शित स्वास्थ्य केंद्र: " : "Showing tracked public health facilities: ") + statsList.length + " · Stock Updated: " + updatedLabel;
    }

    gridEl.innerHTML = statsList.map(function (st) {
      var fac = st.facility;
      var name = lang === "hi" ? fac.name_hi : fac.name_en;
      var typeLabel = TYPE_LABELS[fac.type] || fac.type;
      var typeClass = "type-badge type-" + fac.type;
      return '<article class="facility-card">' +
        '<div class="card-header">' +
          '<div><h3 class="card-title">' + escapeHtml(name) + '</h3><div class="card-subtitle">Block: ' + escapeHtml(fac.block) + " · " + escapeHtml(fac.distance_km_from_hq) + " km from HQ</div></div>" +
          '<span class="' + escapeHtml(typeClass) + '">' + escapeHtml(typeLabel) + "</span>" +
        "</div>" +
        '<div class="card-subtitle"><strong>OPD Hours:</strong> ' + escapeHtml(fac.opd_hours) + "</div>" +
        '<div class="health-gauge">Stock Health: ' + escapeHtml(renderHealthGauge(st.healthPct)) + "</div>" +
        '<div class="card-subtitle">Tracked: <strong>' + st.totalTracked + "</strong> · In Stock: <strong>" + st.inStock + "</strong> · Low: <strong>" + st.lowStock + "</strong> · Out: <strong>" + st.outStock + "</strong></div>" +
        '<div><button type="button" class="btn btn-primary btn-sm" data-action="jump-facility" data-facility="' + escapeHtml(fac.id) + '">' + escapeHtml(t(lang, "view_inv_btn")) + "</button></div>" +
      "</article>";
    }).join("");
  }

  function renderBasketModal(districtId, basketCodes, lang) {
    var body = document.getElementById("basketModalBody");
    if (!body) return;
    if (!basketCodes || basketCodes.length === 0) {
      body.innerHTML = '<p>Your OPD Slip is empty. Click <strong>+ Slip</strong> on any medicine in Tab 1 to check multi-medicine availability at nearby hospitals.</p>';
      return;
    }

    var pinnedHtml = "<div style='margin-bottom:10px'><strong>Pinned Medicines (" + basketCodes.length + "):</strong><div style='display:flex;flex-wrap:wrap;gap:6px;margin-top:6px'>";
    basketCodes.forEach(function (code) {
      var drug = CGMSC.Data.getEdlByCode(code);
      var label = drug ? (lang === "hi" ? drug.name_hi : drug.name_en) : code;
      pinnedHtml += '<span class="salt-tag">' + escapeHtml(label) + ' <button type="button" class="btn btn-secondary btn-sm" style="min-height:22px;padding:0 6px" data-action="toggle-basket" data-code="' + escapeHtml(code) + '">✕</button></span>';
    });
    pinnedHtml += "</div></div>";

    var ranked = CGMSC.Data.rankFacilitiesForBasket(districtId, basketCodes);
    var rankHtml = ranked.slice(0, 8).map(function (r) {
      var facName = lang === "hi" ? r.facility.name_hi : r.facility.name_en;
      var isFull = r.availableCount === r.totalRequested;
      var missingNames = r.missingItems.map(function (m) {
        return lang === "hi" ? m.name_hi : m.name_en;
      }).join(", ");
      return '<div class="rank-card' + (isFull ? " rank-card-perfect" : "") + '">' +
        '<div><strong>' + r.availableCount + "/" + r.totalRequested + " Medicines Available</strong> at " + escapeHtml(facName) + ' <span class="type-badge type-' + escapeHtml(r.facility.type) + '">' + escapeHtml(TYPE_LABELS[r.facility.type] || r.facility.type) + "</span></div>" +
        (missingNames ? '<div class="card-subtitle">Missing: ' + escapeHtml(missingNames) + "</div>" : '<div class="card-subtitle" style="color:var(--status-ok-fg)">✓ All pinned medicines available at this facility</div>') +
      "</div>";
    }).join("");

    body.innerHTML = pinnedHtml + "<h4>Hospital &amp; CHC Ranking</h4>" + rankHtml;
  }

  function buildBasketShareText(districtId, basketCodes, lang) {
    if (!basketCodes || basketCodes.length === 0) return "";
    var ranked = CGMSC.Data.rankFacilitiesForBasket(districtId, basketCodes);
    var top = ranked[0];
    var lines = ["CGMSC Citizen Health Portal — OPD Slip Check (" + basketCodes.length + " medicines)"];
    basketCodes.forEach(function (c) {
      var d = CGMSC.Data.getEdlByCode(c);
      lines.push("• " + (d ? (lang === "hi" ? d.name_hi : d.name_en) : c));
    });
    if (top) {
      lines.push("Best Match: " + top.facility.name_en + " (" + top.availableCount + "/" + top.totalRequested + " available)");
    }
    return lines.join("\n");
  }

  function renderWatchlistModal(watchlistKeys, lang) {
    var body = document.getElementById("watchlistModalBody");
    if (!body) return;
    if (!watchlistKeys || watchlistKeys.length === 0) {
      body.innerHTML = "<p>No saved watchlist items yet. Click <strong>☆</strong> on any medicine row to bookmark it for quick daily checks.</p>";
      return;
    }

    var allRows = CGMSC.Data.getInventoryEnriched("ALL", "ALL");
    var rowMap = {};
    allRows.forEach(function (r) {
      rowMap[r.facility_id + "::" + r.edl_code] = r;
    });

    body.innerHTML = watchlistKeys.map(function (key) {
      var r = rowMap[key];
      if (!r) return "";
      var drugName = lang === "hi" ? r.drug.name_hi : r.drug.name_en;
      var facName = lang === "hi" ? r.facility.name_hi : r.facility.name_en;
      return '<div class="rank-card" style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
        '<div><strong>' + escapeHtml(drugName) + '</strong><div class="card-subtitle">' + escapeHtml(facName) + " · " + formatNumber(r.total_units) + " " + escapeHtml(r.drug.unit_label) + "</div></div>" +
        '<div style="display:flex;gap:6px;align-items:center">' +
          '<span class="status-badge status-' + escapeHtml(r.status) + '">' + escapeHtml(t(lang, "status_" + r.status)) + "</span>" +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="toggle-watch" data-watch="' + escapeHtml(key) + '">Remove</button>' +
        "</div>" +
      "</div>";
    }).join("");
  }

  function renderPrintSlip(districtId, basketCodes, filteredRows, lang) {
    var sec = document.getElementById("printSlipSection");
    if (!sec) return;
    var dist = districtId === "ALL" ? { name_en: "All Chhattisgarh Districts" } : CGMSC.Data.getDistrictById(districtId);
    var distLabel = dist ? dist.name_en : districtId;
    var syncInfo = CGMSC.Data.getSyncInfo();
    var stockUpdated = formatIstTimestamp((syncInfo && (syncInfo.last_success || syncInfo.last_attempt)) || CGMSC.Data.getMeta().last_updated);

    var rowsToPrint = [];
    if (basketCodes && basketCodes.length > 0) {
      var set = {};
      basketCodes.forEach(function (c) { set[c] = true; });
      rowsToPrint = filteredRows.filter(function (r) { return set[r.edl_code]; });
    }
    if (rowsToPrint.length === 0) {
      rowsToPrint = filteredRows.slice(0, 25);
    }

    var trs = rowsToPrint.map(function (r) {
      return "<tr><td>" + escapeHtml(r.edl_code) + "</td><td>" + escapeHtml(lang === "hi" ? r.drug.name_hi : r.drug.name_en) + "</td><td>" + escapeHtml(r.drug.salt) + "</td><td>" + escapeHtml(r.facility.name_en) + "</td><td>" + formatNumber(r.total_units) + " " + escapeHtml(r.drug.unit_label) + "</td><td>" + escapeHtml(r.status) + "</td></tr>";
    }).join("");

    sec.innerHTML = "<h1>CGMSC Citizen Health Portal — OPD Medicine Availability Slip</h1>" +
      "<p><strong>District:</strong> " + escapeHtml(distLabel) + " · <strong>Stock Updated:</strong> " + escapeHtml(stockUpdated) + " · <strong>Printed:</strong> " + escapeHtml(new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })) + " IST</p>" +
      "<table><thead><tr><th>EDL</th><th>Medicine</th><th>Salt</th><th>Facility</th><th>Stock</th><th>Status</th></tr></thead><tbody>" + trs + "</tbody></table>" +
      "<p><small>Unofficial Citizen Utility using open CGMSCL / DPDMIS data. Verify critical stock at hospital OPD counter.</small></p>";
  }

  function exportCsv(rows) {
    var headers = ["EDL_Code", "Medicine_EN", "Medicine_HI", "Active_Salt", "Facility_ID", "Facility_Name", "Facility_Type", "District", "Qty_Packs", "Converted_Units", "Unit_Label", "Status"];
    var csvLines = [headers.join(",")];
    rows.forEach(function (r) {
      var line = [
        r.edl_code,
        r.drug.name_en,
        r.drug.name_hi,
        r.drug.salt,
        r.facility_id,
        r.facility.name_en,
        r.facility.type,
        r.facility.district_id,
        r.qty_packs,
        r.total_units,
        r.drug.unit_label,
        r.status
      ].map(function (cell) {
        return '"' + String(cell === null || cell === undefined ? "" : cell).replace(/"/g, '""') + '"';
      });
      csvLines.push(line.join(","));
    });
    var blob = new Blob(["\uFEFF" + csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "cgmsc_stock_snapshot.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast("Exported " + rows.length + " rows to CSV");
  }

  CGMSC.UI = {
    escapeHtml: escapeHtml,
    t: t,
    showToast: showToast,
    copyText: copyText,
    applyTranslations: applyTranslations,
    populateDistrictSelect: populateDistrictSelect,
    populateFacilitySelect: populateFacilitySelect,
    renderSyncStatus: renderSyncStatus,
    renderTicker: renderTicker,
    renderKpis: renderKpis,
    renderRescueBanner: renderRescueBanner,
    renderStockResults: renderStockResults,
    renderEdlDirectory: renderEdlDirectory,
    renderFacilitiesDirectory: renderFacilitiesDirectory,
    renderBasketModal: renderBasketModal,
    buildBasketShareText: buildBasketShareText,
    renderWatchlistModal: renderWatchlistModal,
    renderPrintSlip: renderPrintSlip,
    exportCsv: exportCsv
  };
})(window);

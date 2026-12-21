(function (global) {
  "use strict";

  var CGMSC = global.CGMSC = global.CGMSC || {};

  var I18N = {
    en: {
      app_title: "CGMSC Medicine Finder",
      brand_subtitle: "Check free medicines at Chhattisgarh govt hospitals",
      label_district: "Your District",
      label_facility: "Hospital / Center",
      label_sort: "Sort By",
      label_search: "What medicine are you looking for?",
      label_quick_search: "Popular:",
      label_edl_search: "Search Free Medicine List",
      btn_slip: "My Medicine List",
      btn_saved: "★ Saved",
      btn_print: "Print List",
      btn_csv: "Export CSV",
      tab_1: "Find Medicine",
      tab_2: "All 50 Free Drugs",
      tab_3: "Hospitals",
      tab_4: "Helplines & Help",
      empty_stock: "No medicines found for your current search or filters.",
      guide_helplines_title: "Chhattisgarh Public Health Helplines",
      guide_helplines_desc: "Tap any number below to call free 24x7:",
      guide_counter_title: "How to Get Free Medicines at Govt Hospitals",
      guide_calc_title: "Pack-to-Tablet Calculator",
      guide_calc_desc: "Government warehouses count tablets & capsules in packs of 100, while syrups, drops, and injections count 1 per bottle/vial.",
      disclaimer_text: "Unofficial Citizen Utility — Built for public accessibility using open data from CGMSCL & DPDMIS. Not an official government portal. Always verify critical medicine availability directly at your nearest government hospital or health center.",
      all_districts: "All Districts (Chhattisgarh)",
      all_facilities: "All Hospitals in District",
      status_IN_STOCK: "Available",
      status_LOW_STOCK: "Low Stock",
      status_OUT_OF_STOCK: "Out of Stock",
      check_stock_btn: "Check in Hospitals →",
      view_inv_btn: "See Medicines →",
      published_prefix: "Data Published: ",
      facility_updated_prefix: "Facility Updated: ",
      source_live_warehouse: "● Live Sync",
      source_ref_snapshot: "Reference Snapshot",
      source_live_issuance: "● Live Issuance",
      report_stock_btn: "Report",
      issued_fy_prefix: "Issued FY: ",
      source_banner_text: "Live vs. Reference Data: Only the 7 District Drug Warehouses sync live daily from DPDMIS (dpdmis.in). Individual Hospital, CHC, and PHC dispensary counts are Reference Snapshots (live shelf stock requires official DPDMIS login)."
    },
    hi: {
      app_title: "सीजीएमएससी दवा खोजक",
      brand_subtitle: "छत्तीसगढ़ के सरकारी अस्पतालों में मुफ्त दवाएं जांचें",
      label_district: "आपका जिला",
      label_facility: "अस्पताल / स्वास्थ्य केंद्र",
      label_sort: "क्रम",
      label_search: "आपको कौन-सी दवा चाहिए?",
      label_quick_search: "प्रमुख:",
      label_edl_search: "मुफ्त दवा सूची खोजें",
      btn_slip: "मेरी दवा सूची",
      btn_saved: "★ सहेजे गए",
      btn_print: "सूची प्रिंट",
      btn_csv: "CSV डाउनलोड",
      tab_1: "दवा खोजें",
      tab_2: "सभी 50 मुफ्त दवाएं",
      tab_3: "अस्पताल",
      tab_4: "हेल्पलाइन और मदद",
      empty_stock: "वर्तमान खोज या फ़िल्टर के लिए कोई दवा नहीं मिली।",
      guide_helplines_title: "छत्तीसगढ़ जन स्वास्थ्य हेल्पलाइन नंबर",
      guide_helplines_desc: "24x7 मुफ्त कॉल करने के लिए किसी भी नंबर पर टैप करें:",
      guide_counter_title: "सरकारी अस्पताल में मुफ्त दवा कैसे प्राप्त करें",
      guide_calc_title: "पैक-से-टैबलेट कैलकुलेटर",
      guide_calc_desc: "सरकारी भंडार में टैबलेट/कैप्सूल 100 के पैक में गिने जाते हैं, जबकि सिरप, ड्रॉप और इंजेक्शन 1 बोतल/शीशी के हिसाब से गिने जाते हैं।",
      disclaimer_text: "अनौपचारिक नागरिक उपयोगिता — CGMSCL और DPDMIS के खुले डेटा से जन-सुविधा हेतु निर्मित। यह आधिकारिक सरकारी पोर्टल नहीं है। कृपया नजदीकी सरकारी अस्पताल में स्टॉक की पुष्टि अवश्य करें।",
      all_districts: "सभी जिले (छत्तीसगढ़)",
      all_facilities: "जिले के सभी अस्पताल",
      status_IN_STOCK: "उपलब्ध",
      status_LOW_STOCK: "कम स्टॉक",
      status_OUT_OF_STOCK: "स्टॉक समाप्त",
      check_stock_btn: "अस्पतालों में देखें →",
      view_inv_btn: "दवाएं देखें →",
      published_prefix: "डेटा प्रकाशित: ",
      facility_updated_prefix: "अस्पताल अपडेट: ",
      source_live_warehouse: "● लाइव सिंक",
      source_ref_snapshot: "संदर्भ स्नैपशॉट",
      source_live_issuance: "● लाइव वितरण",
      report_stock_btn: "रिपोर्ट",
      issued_fy_prefix: "वितरित (FY): ",
      source_banner_text: "लाइव बनाम संदर्भ डेटा: केवल 7 जिला औषधि भंडार (वेयरहाउस) DPDMIS (dpdmis.in) से प्रतिदिन लाइव सिंक होते हैं। अलग-अलग अस्पताल, CHC और PHC के आंकड़े संदर्भ स्नैपशॉट हैं (लाइव स्टॉक के लिए आधिकारिक DPDMIS लॉगिन आवश्यक है)।"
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

  function isWarehouseLiveSynced(fac) {
    var syncInfo = CGMSC.Data.getSyncInfo();
    var isLive = syncInfo && (syncInfo.source_status === "LIVE_DPDMIS_SYNC" || syncInfo.source_status === "LIVE");
    return Boolean(isLive && fac && fac.type === "WAREHOUSE");
  }

  function buildReportUrl(drugName, facName, districtId, statusText) {
    var title = "[Stock Report] " + drugName + " at " + facName;
    var body = "### Citizen Stock Report\n- **Medicine:** " + drugName +
      "\n- **Hospital / Center:** " + facName +
      "\n- **District:** " + (districtId || "") +
      "\n- **Current App Status:** " + (statusText || "") +
      "\n\n**Actual Status at Counter:** (replace with Available / Low Stock / Out of Stock)\n**Notes / Date Visited:** ";
    return "https://github.com/Apurvajha1/cgmsc-stock-finder/issues/new?title=" +
      encodeURIComponent(title) + "&body=" + encodeURIComponent(body);
  }

  function renderSourceBadge(fac, lang) {
    if (isWarehouseLiveSynced(fac)) {
      return '<span class="source-badge source-live" title="Synced daily from dpdmis.in CGMSCHO_API2">' + escapeHtml(t(lang, "source_live_warehouse")) + "</span>";
    }
    if (fac && fac.data_tier === "LIVE_ISSUANCE") {
      return '<span class="source-badge source-issuance" title="Updated from public DPDMIS warehouse issuance data">' + escapeHtml(t(lang, "source_live_issuance")) + "</span>";
    }
    return '<span class="source-badge source-snapshot" title="Live hospital/CHC/PHC shelf stock requires official DPDMIS login">' + escapeHtml(t(lang, "source_ref_snapshot")) + "</span>";
  }

  function getPublishedTimestampRaw() {
    var syncInfo = CGMSC.Data.getSyncInfo();
    var meta = CGMSC.Data.getMeta();
    return (syncInfo && (syncInfo.last_success || syncInfo.last_attempt)) || meta.published_at || meta.last_updated;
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
      var label = (lang === "hi" ? f.name_hi : f.name_en) + " (" + (TYPE_LABELS[f.type] || f.type) + ")";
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
      textEl.textContent = isLive ? "Live Sync" : "Snapshot";
    }
    if (tsEl) {
      tsEl.textContent = t(lang || "en", "published_prefix") + formatIstTimestamp(getPublishedTimestampRaw());
    }
  }

  function renderTicker() {}
  function renderKpis() {}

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
        altHtml += "<div><strong>" + (lang === "hi" ? "नजदीकी उपलब्ध अस्पताल:" : "Available Nearby in This District:") + "</strong><ul>";
        res.alternatives.forEach(function (a) {
          var fn = lang === "hi" ? a.facility.name_hi : a.facility.name_en;
          altHtml += "<li>" + escapeHtml(fn) + " — <strong>" + formatNumber(a.total_units) + " " + escapeHtml(a.drug.unit_label) + "</strong> (" + escapeHtml(a.facility.distance_km_from_hq) + " km from HQ)</li>";
        });
        altHtml += "</ul></div>";
      }
      var saltHtml = "";
      if (res.sameSalt.length > 0) {
        saltHtml += "<div><strong>" + (lang === "hi" ? "इसी सॉल्ट की दूसरी उपलब्ध दवा (" + escapeHtml(res.drug.salt) + "):" : "Same-Salt Alternative In Stock (" + escapeHtml(res.drug.salt) + "):") + "</strong><ul>";
        res.sameSalt.forEach(function (s) {
          var dn = lang === "hi" ? s.drug.name_hi : s.drug.name_en;
          var fn = lang === "hi" ? s.facility.name_hi : s.facility.name_en;
          saltHtml += "<li>" + escapeHtml(dn) + " at " + escapeHtml(fn) + " — <strong>" + formatNumber(s.total_units) + " " + escapeHtml(s.drug.unit_label) + "</strong></li>";
        });
        saltHtml += "</ul></div>";
      }
      return '<div class="rescue-item"><h3>⚠ ' + escapeHtml(drugName) + " — Out of Stock Nearby</h3>" + altHtml + saltHtml + "</div>";
    }).join("");

    banner.innerHTML = blocks;
    banner.hidden = false;
  }

  function renderStockResults(rows, state) {
    var cardsContainer = document.getElementById("stockCardsContainer");
    var summaryBar = document.getElementById("resultsSummaryBar");
    var emptyState = document.getElementById("stockEmptyState");
    var loadMoreWrap = document.getElementById("loadMoreWrap");
    var loadMoreBtn = document.getElementById("loadMoreBtn");
    if (!cardsContainer || !emptyState) return;

    if (rows.length === 0) {
      cardsContainer.innerHTML = "";
      if (summaryBar) summaryBar.textContent = "";
      if (loadMoreWrap) loadMoreWrap.hidden = true;
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    var lang = state.lang;
    var publishedLabel = formatIstTimestamp(getPublishedTimestampRaw());
    var limit = state.visibleLimit || 8;
    var sliced = rows.slice(0, limit);

    if (summaryBar) {
      summaryBar.textContent = (lang === "hi" ? "दिखाए जा रहे परिणाम: " : "Showing ") + sliced.length + (rows.length > sliced.length ? " of " + rows.length : "") + (lang === "hi" ? " दवा रिकॉर्ड" : " medicine results");
    }

    if (loadMoreWrap && loadMoreBtn) {
      var remaining = rows.length - sliced.length;
      if (remaining > 0) {
        loadMoreWrap.hidden = false;
        loadMoreBtn.textContent = lang === "hi"
          ? "और दिखाएं (" + remaining + " बाकी)"
          : "Show More (" + remaining + " more)";
      } else {
        loadMoreWrap.hidden = true;
      }
    }

    var basketSet = {};
    state.basket.forEach(function (c) { basketSet[c] = true; });
    var watchSet = {};
    state.watchlist.forEach(function (w) { watchSet[w] = true; });

    var cardHtml = "";

    sliced.forEach(function (r, idx) {
      var drugName = lang === "hi" ? r.drug.name_hi : r.drug.name_en;
      var usageText = lang === "hi" ? r.drug.usage_hi : r.drug.usage_en;
      var facName = lang === "hi" ? r.facility.name_hi : r.facility.name_en;
      var typeLabel = TYPE_LABELS[r.facility.type] || r.facility.type;
      var typeClass = "type-badge type-" + r.facility.type;
      var statusText = t(lang, "status_" + r.status);
      var stockText = r.status === "OUT_OF_STOCK"
        ? (lang === "hi" ? "0 उपलब्ध" : "0 left")
        : formatNumber(r.total_units) + " " + r.drug.unit_label;

      var facUpdatedLabel = formatIstTimestamp(r.facility.last_updated_at || getPublishedTimestampRaw());
      var inBasket = Boolean(basketSet[r.edl_code]);
      var watchKey = r.facility_id + "::" + r.edl_code;
      var inWatch = Boolean(watchSet[watchKey]);
      var sharePayload = drugName + " — " + statusText + " (" + stockText + ") at " + facName + "\nFacility Updated: " + facUpdatedLabel + "\nData Published: " + publishedLabel;
      var reportUrl = buildReportUrl(drugName, facName, r.facility.district_id, statusText);
      var issuedMeta = r.issued_fy ? "<span><strong>" + escapeHtml(t(lang, "issued_fy_prefix")) + "</strong>" + formatNumber(r.issued_fy) + "</span>" : "";
      var delay = Math.min(idx * 10, 180);

      cardHtml += '<article class="medicine-card card-status-' + escapeHtml(r.status) + '" style="animation-delay:' + delay + 'ms">' +
        '<div class="card-header">' +
          '<div><h3 class="card-title">' + escapeHtml(drugName) + '</h3><div class="card-subtitle">' + escapeHtml(r.drug.salt) + " · " + escapeHtml(r.edl_code) + "</div></div>" +
          '<span class="status-badge status-' + escapeHtml(r.status) + '">' + escapeHtml(statusText) + "</span>" +
        "</div>" +
        '<p class="card-usage">' + escapeHtml(usageText) + "</p>" +
        '<div class="card-hospital-box">' +
          '<div><strong>' + escapeHtml(facName) + '</strong><span class="' + escapeHtml(typeClass) + '">' + escapeHtml(typeLabel) + '</span>' + renderSourceBadge(r.facility, lang) + '<div class="card-subtitle">' + escapeHtml(r.facility.opd_hours) + "</div></div>" +
          '<div class="card-qty">' + escapeHtml(stockText) + "</div>" +
        "</div>" +
        '<div class="card-timestamps">' +
          "<span><strong>" + escapeHtml(t(lang, "facility_updated_prefix")) + "</strong>" + escapeHtml(facUpdatedLabel) + "</span>" +
          "<span><strong>" + escapeHtml(t(lang, "published_prefix")) + "</strong>" + escapeHtml(publishedLabel) + "</span>" +
          issuedMeta +
        "</div>" +
        '<div class="row-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm slip-btn' + (inBasket ? " active" : "") + '" data-action="toggle-basket" data-code="' + escapeHtml(r.edl_code) + '">' + (inBasket ? "✓ Added" : "+ My List") + "</button>" +
          '<button type="button" class="btn btn-secondary btn-sm star-btn' + (inWatch ? " active" : "") + '" data-action="toggle-watch" data-watch="' + escapeHtml(watchKey) + '">' + (inWatch ? "★ Saved" : "☆ Save") + "</button>" +
          '<button type="button" class="btn btn-secondary btn-sm" data-action="copy-row" data-copy="' + escapeHtml(sharePayload) + '">📋 Share</button>' +
          '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(reportUrl) + '" target="_blank" rel="noopener noreferrer" title="Report actual stock you saw at this counter">✎ ' + escapeHtml(t(lang, "report_stock_btn")) + "</a>" +
        "</div>" +
      "</article>";
    });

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
      gridEl.innerHTML = '<div class="empty-state">No medicines match your search.</div>';
      return;
    }

    gridEl.innerHTML = filtered.map(function (d) {
      var name = lang === "hi" ? d.name_hi : d.name_en;
      var usage = lang === "hi" ? d.usage_hi : d.usage_en;
      return '<article class="edl-card">' +
        '<div class="card-header">' +
          '<div><h3 class="card-title">' + escapeHtml(name) + '</h3><div class="card-subtitle">' + escapeHtml(d.dosage_form) + " · " + escapeHtml(d.code) + "</div></div>" +
          '<span class="salt-tag">' + escapeHtml(d.category) + "</span>" +
        "</div>" +
        "<p style='margin:0'>" + escapeHtml(usage) + "</p>" +
        '<div class="card-subtitle"><strong>Generic Salt:</strong> ' + escapeHtml(d.salt) + "</div>" +
        '<small class="card-subtitle"><strong>Advice:</strong> ' + escapeHtml(d.caution_en) + "</small>" +
        '<div><button type="button" class="btn btn-primary btn-sm" data-action="jump-drug" data-code="' + escapeHtml(d.code) + '">' + escapeHtml(t(lang, "check_stock_btn")) + "</button></div>" +
      "</article>";
    }).join("");
  }

  function renderFacilitiesDirectory(statsList, lang) {
    var gridEl = document.getElementById("facilitiesGrid");
    var summaryEl = document.getElementById("facilityDirectorySummary");
    if (!gridEl) return;

    var publishedLabel = formatIstTimestamp(getPublishedTimestampRaw());

    if (summaryEl) {
      summaryEl.textContent = (lang === "hi" ? "अस्पताल और केंद्र: " : "Hospitals & Health Centers: ") + statsList.length + " · " + t(lang, "published_prefix") + publishedLabel;
    }

    gridEl.innerHTML = statsList.map(function (st) {
      var fac = st.facility;
      var name = lang === "hi" ? fac.name_hi : fac.name_en;
      var typeLabel = TYPE_LABELS[fac.type] || fac.type;
      var typeClass = "type-badge type-" + fac.type;
      var facUpdatedLabel = formatIstTimestamp(fac.last_updated_at || getPublishedTimestampRaw());

      return '<article class="facility-card">' +
        '<div class="card-header">' +
          '<div><h3 class="card-title">' + escapeHtml(name) + '</h3><div class="card-subtitle">Block: ' + escapeHtml(fac.block) + " · " + escapeHtml(fac.distance_km_from_hq) + " km from HQ</div></div>" +
          '<div class="badge-row"><span class="' + escapeHtml(typeClass) + '">' + escapeHtml(typeLabel) + "</span>" + renderSourceBadge(fac, lang) + "</div>" +
        "</div>" +
        '<div class="card-subtitle"><strong>OPD Hours:</strong> ' + escapeHtml(fac.opd_hours) + "</div>" +
        '<div><div class="card-subtitle" style="margin-bottom:4px"><strong>' + st.healthPct + "%</strong> medicines in stock (" + (st.inStock + st.lowStock) + " of " + st.totalTracked + ')</div>' +
        '<div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:' + st.healthPct + '%"></div></div></div>' +
        '<div class="card-timestamps">' +
          "<span><strong>" + escapeHtml(t(lang, "facility_updated_prefix")) + "</strong>" + escapeHtml(facUpdatedLabel) + "</span>" +
          "<span><strong>" + escapeHtml(t(lang, "published_prefix")) + "</strong>" + escapeHtml(publishedLabel) + "</span>" +
        "</div>" +
        '<div class="facility-card-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="jump-facility" data-facility="' + escapeHtml(fac.id) + '">' + escapeHtml(t(lang, "view_inv_btn")) + "</button>" +
          '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(buildReportUrl("General Stock", name, fac.district_id, "Facility Check")) + '" target="_blank" rel="noopener noreferrer">✎ ' + escapeHtml(t(lang, "report_stock_btn")) + "</a>" +
        "</div>" +
      "</article>";
    }).join("");
  }

  function renderBasketModal(districtId, basketCodes, lang) {
    var body = document.getElementById("basketModalBody");
    if (!body) return;
    if (!basketCodes || basketCodes.length === 0) {
      body.innerHTML = '<p>Your Medicine List is empty. Tap <strong>+ My List</strong> on any medicine card to check which nearby hospital has all your medicines in stock at once.</p>';
      return;
    }

    var pinnedHtml = "<div style='margin-bottom:10px'><strong>Your Medicines (" + basketCodes.length + "):</strong><div style='display:flex;flex-wrap:wrap;gap:6px;margin-top:6px'>";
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
        (missingNames ? '<div class="card-subtitle">Missing: ' + escapeHtml(missingNames) + "</div>" : '<div class="card-subtitle" style="color:var(--status-ok-fg)">✓ All your medicines are available here</div>') +
      "</div>";
    }).join("");

    body.innerHTML = pinnedHtml + "<h4>Best Hospitals Nearby</h4>" + rankHtml;
  }

  function buildBasketShareText(districtId, basketCodes, lang) {
    if (!basketCodes || basketCodes.length === 0) return "";
    var ranked = CGMSC.Data.rankFacilitiesForBasket(districtId, basketCodes);
    var top = ranked[0];
    var lines = ["CGMSC Medicine Finder — My Medicine List (" + basketCodes.length + " medicines)"];
    basketCodes.forEach(function (c) {
      var d = CGMSC.Data.getEdlByCode(c);
      lines.push("• " + (d ? (lang === "hi" ? d.name_hi : d.name_en) : c));
    });
    if (top) {
      lines.push("Best Match: " + top.facility.name_en + " (" + top.availableCount + "/" + top.totalRequested + " available)");
    }
    lines.push("Data Published: " + formatIstTimestamp(getPublishedTimestampRaw()));
    return lines.join("\n");
  }

  function renderWatchlistModal(watchlistKeys, lang) {
    var body = document.getElementById("watchlistModalBody");
    if (!body) return;
    if (!watchlistKeys || watchlistKeys.length === 0) {
      body.innerHTML = "<p>No saved medicines yet. Tap <strong>☆ Save</strong> on any medicine card to bookmark it here.</p>";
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
    var publishedLabel = formatIstTimestamp(getPublishedTimestampRaw());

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
      var facUpd = formatIstTimestamp(r.facility.last_updated_at || getPublishedTimestampRaw());
      return "<tr><td>" + escapeHtml(lang === "hi" ? r.drug.name_hi : r.drug.name_en) + "</td><td>" + escapeHtml(r.facility.name_en) + "</td><td>" + formatNumber(r.total_units) + " " + escapeHtml(r.drug.unit_label) + "</td><td>" + escapeHtml(t(lang, "status_" + r.status)) + "</td><td>" + escapeHtml(facUpd) + "</td></tr>";
    }).join("");

    sec.innerHTML = "<h1>CGMSC Medicine Finder — Medicine Availability List</h1>" +
      "<p><strong>District:</strong> " + escapeHtml(distLabel) + " · <strong>Data Published:</strong> " + escapeHtml(publishedLabel) + " · <strong>Printed:</strong> " + escapeHtml(new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })) + " IST</p>" +
      "<table><thead><tr><th>Medicine</th><th>Hospital / Center</th><th>Available Stock</th><th>Status</th><th>Facility Updated</th></tr></thead><tbody>" + trs + "</tbody></table>" +
      "<p><small>Unofficial Citizen Utility using open CGMSCL / DPDMIS data. Verify critical stock at hospital OPD counter.</small></p>";
  }

  function exportCsv(rows) {
    var headers = ["EDL_Code", "Medicine_EN", "Medicine_HI", "Active_Salt", "Facility_ID", "Facility_Name", "Facility_Type", "District", "Qty_Packs", "Converted_Units", "Unit_Label", "Status", "Facility_Updated_IST"];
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
        r.status,
        formatIstTimestamp(r.facility.last_updated_at || getPublishedTimestampRaw())
      ].map(function (cell) {
        return '"' + String(cell === null || cell === undefined ? "" : cell).replace(/"/g, '""') + '"';
      });
      csvLines.push(line.join(","));
    });
    var blob = new Blob(["\uFEFF" + csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "cgmsc_medicine_stock.csv";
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

(function (global) {
  "use strict";

  var CGMSC = global.CGMSC = global.CGMSC || {};

  var state = {
    district: "korba",
    facility: "ALL",
    facilityTypeFilter: "ALL",
    search: "",
    statusFilter: "ALL",
    sortBy: "status",
    sortDir: "asc",
    activeTab: "1",
    edlCategory: "ALL",
    edlSearch: "",
    lang: "en",
    theme: "modern",
    visibleLimit: 8,
    basket: [],
    watchlist: []
  };

  var searchTimer = null;

  function initStateFromStorage() {
    var D = CGMSC.Data;
    state.district = D.safeGetStorage(D.STORAGE_KEYS.district, "korba");
    state.lang = D.safeGetStorage(D.STORAGE_KEYS.lang, "en");
    var savedTheme = D.safeGetStorage(D.STORAGE_KEYS.theme, "modern");
    if (savedTheme === "classic") savedTheme = "modern";
    if (savedTheme === "crt") savedTheme = "dark";
    if (["modern", "dark", "paper"].indexOf(savedTheme) === -1) savedTheme = "modern";
    state.theme = savedTheme;

    state.basket = D.safeGetJson(D.STORAGE_KEYS.basket, []);
    state.watchlist = D.safeGetJson(D.STORAGE_KEYS.watchlist, []);

    if (state.district !== "ALL" && !D.getDistrictById(state.district)) {
      state.district = "korba";
    }
  }

  function applyVisualPreferences() {
    var root = document.documentElement;
    root.setAttribute("data-theme", state.theme);
    root.setAttribute("lang", state.lang === "hi" ? "hi" : "en");

    var themeSelect = document.getElementById("themeSelect");
    if (themeSelect) themeSelect.value = state.theme;

    var langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.textContent = state.lang === "hi" ? "हिं | EN" : "EN | हिं";
    }

    CGMSC.UI.applyTranslations(state.lang);
  }

  function updateCounters() {
    var bEl = document.getElementById("basketCount");
    var wEl = document.getElementById("watchlistCount");
    if (bEl) bEl.textContent = String(state.basket.length);
    if (wEl) wEl.textContent = String(state.watchlist.length);
  }

  function syncQuickChipHighlight() {
    var q = state.search.trim().toLowerCase();
    document.querySelectorAll(".quick-chip").forEach(function (chip) {
      var val = (chip.getAttribute("data-quick-search") || "").toLowerCase();
      chip.classList.toggle("active", q !== "" && q === val);
    });
  }

  function getBaseRows() {
    return CGMSC.Data.getInventoryEnriched(state.district, state.facility);
  }

  function getFilteredAndSortedRows() {
    var rows = getBaseRows();
    var q = state.search.trim().toLowerCase();

    var searched = rows.filter(function (r) {
      if (state.facilityTypeFilter !== "ALL" && r.facility.type !== state.facilityTypeFilter) {
        return false;
      }
      if (!q) return true;
      var hay = [
        r.edl_code,
        r.drug.name_en,
        r.drug.name_hi,
        r.drug.salt,
        r.facility.name_en,
        r.facility.name_hi,
        r.facility.block
      ].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    var counts = { ALL: searched.length, IN_STOCK: 0, LOW_STOCK: 0, OUT_OF_STOCK: 0 };
    searched.forEach(function (r) {
      if (counts[r.status] !== undefined) counts[r.status] += 1;
    });

    var cAll = document.getElementById("countAll");
    var cIn = document.getElementById("countInStock");
    var cLow = document.getElementById("countLowStock");
    var cOut = document.getElementById("countOutStock");
    if (cAll) cAll.textContent = String(counts.ALL);
    if (cIn) cIn.textContent = String(counts.IN_STOCK);
    if (cLow) cLow.textContent = String(counts.LOW_STOCK);
    if (cOut) cOut.textContent = String(counts.OUT_OF_STOCK);

    var filtered = searched.filter(function (r) {
      return state.statusFilter === "ALL" || r.status === state.statusFilter;
    });

    var dir = state.sortDir === "asc" ? 1 : -1;
    filtered.sort(function (a, b) {
      var valA, valB;
      if (state.sortBy === "qty") {
        return (a.total_units - b.total_units) * dir;
      } else if (state.sortBy === "salt") {
        valA = a.drug.salt.toLowerCase();
        valB = b.drug.salt.toLowerCase();
      } else if (state.sortBy === "facility") {
        valA = a.facility.name_en.toLowerCase();
        valB = b.facility.name_en.toLowerCase();
      } else if (state.sortBy === "status") {
        var rank = { IN_STOCK: 1, LOW_STOCK: 2, OUT_OF_STOCK: 3 };
        return ((rank[a.status] || 9) - (rank[b.status] || 9)) * dir;
      } else {
        valA = (state.lang === "hi" ? a.drug.name_hi : a.drug.name_en).toLowerCase();
        valB = (state.lang === "hi" ? b.drug.name_hi : b.drug.name_en).toLowerCase();
      }
      if (valA < valB) return -1 * dir;
      if (valA > valB) return 1 * dir;
      return 0;
    });

    return filtered;
  }

  function refreshTab1() {
    syncQuickChipHighlight();
    var rows = getFilteredAndSortedRows();
    CGMSC.UI.renderStockResults(rows, state);

    var outMatches = rows.filter(function (r) { return r.status === "OUT_OF_STOCK"; });
    var shouldShowRescue = outMatches.length > 0 && (state.search.trim().length > 0 || state.facility !== "ALL");
    if (shouldShowRescue) {
      var seen = {};
      var rescueList = [];
      outMatches.forEach(function (m) {
        if (!seen[m.edl_code]) {
          seen[m.edl_code] = true;
          rescueList.push(CGMSC.Data.findOutOfStockRescue(m.facility.district_id, m.facility_id, m.edl_code));
        }
      });
      CGMSC.UI.renderRescueBanner(rescueList, state.lang);
    } else {
      CGMSC.UI.renderRescueBanner([], state.lang);
    }
  }

  function refreshAllViews() {
    var D = CGMSC.Data;
    var UI = CGMSC.UI;

    var syncInfo = D.getSyncInfo();
    var isLive = syncInfo && (syncInfo.source_status === "LIVE_DPDMIS_SYNC" || syncInfo.source_status === "LIVE");
    UI.renderSyncStatus(syncInfo, isLive, state.lang);

    UI.populateDistrictSelect(document.getElementById("globalDistrictSelect"), D.getDistricts(), state.district, state.lang);
    UI.populateFacilitySelect(document.getElementById("facilityFilterSelect"), D.getFacilitiesByDistrict(state.district), state.facility, state.lang);
    UI.renderKpis(D.computeKpis(state.district));
    UI.renderTicker(D.getInventoryEnriched(state.district, "ALL"), state.lang);
    refreshTab1();
    UI.renderEdlDirectory(D.getEdlList(), state.edlCategory, state.edlSearch, state.lang);
    UI.renderFacilitiesDirectory(D.getFacilityHealthStats(state.district), state.lang);
    updateCounters();
  }

  function switchTab(tabId) {
    state.activeTab = String(tabId);
    document.querySelectorAll(".nav-tab").forEach(function (btn) {
      var active = btn.getAttribute("data-tab") === state.activeTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach(function (panel) {
      var active = panel.id === "panel-" + state.activeTab;
      panel.classList.toggle("active", active);
      panel.hidden = !active;
    });
    CGMSC.Audio.tab();
  }

  function openModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    if (modalId === "basketModal") {
      CGMSC.UI.renderBasketModal(state.district, state.basket, state.lang);
    } else if (modalId === "watchlistModal") {
      CGMSC.UI.renderWatchlistModal(state.watchlist, state.lang);
    }
    modal.hidden = false;
    CGMSC.Audio.click();
  }

  function closeModal(modalId) {
    var modal = document.getElementById(modalId);
    if (modal) modal.hidden = true;
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach(function (m) {
      m.hidden = true;
    });
  }

  function toggleBasket(code) {
    if (!code) return;
    var idx = state.basket.indexOf(code);
    if (idx === -1) {
      if (state.basket.length >= 6) {
        state.basket.shift();
      }
      state.basket.push(code);
      CGMSC.Audio.chime();
      CGMSC.UI.showToast("Added " + code + " to My Medicine List (" + state.basket.length + "/6)");
    } else {
      state.basket.splice(idx, 1);
      CGMSC.Audio.click();
      CGMSC.UI.showToast("Removed " + code + " from My Medicine List");
    }
    CGMSC.Data.safeSetJson(CGMSC.Data.STORAGE_KEYS.basket, state.basket);
    updateCounters();
    refreshTab1();
    var basketModal = document.getElementById("basketModal");
    if (basketModal && !basketModal.hidden) {
      CGMSC.UI.renderBasketModal(state.district, state.basket, state.lang);
    }
  }

  function toggleWatchlist(watchKey) {
    if (!watchKey) return;
    var idx = state.watchlist.indexOf(watchKey);
    if (idx === -1) {
      state.watchlist.push(watchKey);
      CGMSC.Audio.chime();
      CGMSC.UI.showToast("Saved to Watchlist");
    } else {
      state.watchlist.splice(idx, 1);
      CGMSC.Audio.click();
      CGMSC.UI.showToast("Removed from Watchlist");
    }
    CGMSC.Data.safeSetJson(CGMSC.Data.STORAGE_KEYS.watchlist, state.watchlist);
    updateCounters();
    refreshTab1();
    var watchModal = document.getElementById("watchlistModal");
    if (watchModal && !watchModal.hidden) {
      CGMSC.UI.renderWatchlistModal(state.watchlist, state.lang);
    }
  }

  function resetAllTab1Filters() {
    state.visibleLimit = 8;
    state.facility = "ALL";
    state.facilityTypeFilter = "ALL";
    state.statusFilter = "ALL";
    state.search = "";
    var searchInput = document.getElementById("stockSearchInput");
    if (searchInput) searchInput.value = "";
    var facSelect = document.getElementById("facilityFilterSelect");
    if (facSelect) facSelect.value = "ALL";
    document.querySelectorAll("#statusFilterPills .pill-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-status") === "ALL");
    });
    document.querySelectorAll("#typeFilterPills .pill-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-fac-type") === "ALL");
    });
    refreshTab1();
  }

  function updateCalculator() {
    var packsEl = document.getElementById("calcPackInput");
    var formEl = document.getElementById("calcFormSelect");
    var outEl = document.getElementById("calcResult");
    if (!packsEl || !formEl || !outEl) return;
    var packs = Math.max(0, parseInt(packsEl.value || "0", 10) || 0);
    var mult = parseInt(formEl.value || "1", 10) || 1;
    var units = packs * mult;
    var label = mult === 100 ? "Tablets / Capsules" : "Bottles / Vials / Sachets";
    outEl.textContent = units.toLocaleString("en-IN") + " " + label + " (" + packs.toLocaleString("en-IN") + " Packs)";
  }

  function startIstClock() {
    var clockEl = document.getElementById("istClock");
    if (!clockEl) return;
    function tick() {
      try {
        var nowStr = new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        });
        clockEl.textContent = nowStr + " IST";
      } catch (e) {
        clockEl.textContent = "--:--:-- IST";
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  function bindEvents() {
    var distSelect = document.getElementById("globalDistrictSelect");
    if (distSelect) {
      distSelect.addEventListener("change", function (e) {
        state.district = e.target.value || "ALL";
        state.facility = "ALL";
        state.visibleLimit = 8;
        CGMSC.Data.safeSetStorage(CGMSC.Data.STORAGE_KEYS.district, state.district);
        CGMSC.Audio.click();
        refreshAllViews();
      });
    }

    var facSelect = document.getElementById("facilityFilterSelect");
    if (facSelect) {
      facSelect.addEventListener("change", function (e) {
        state.facility = e.target.value || "ALL";
        state.visibleLimit = 8;
        CGMSC.Audio.click();
        refreshTab1();
      });
    }

    var searchInput = document.getElementById("stockSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        var val = e.target.value || "";
        clearTimeout(searchTimer);
        searchTimer = setTimeout(function () {
          state.search = val;
          state.visibleLimit = 8;
          refreshTab1();
        }, 120);
      });
    }

    var sortSelect = document.getElementById("sortSelect");
    if (sortSelect) {
      sortSelect.addEventListener("change", function (e) {
        var parts = (e.target.value || "status:asc").split(":");
        state.sortBy = parts[0] || "status";
        state.sortDir = parts[1] || "asc";
        state.visibleLimit = 8;
        CGMSC.Audio.click();
        refreshTab1();
      });
    }

    var clearSearchBtn = document.getElementById("clearSearchBtn");
    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener("click", function () {
        searchInput.value = "";
        state.search = "";
        state.visibleLimit = 8;
        CGMSC.Audio.click();
        refreshTab1();
      });
    }

    var resetBtn = document.getElementById("resetFiltersBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        CGMSC.Audio.click();
        resetAllTab1Filters();
      });
    }

    var statusPills = document.getElementById("statusFilterPills");
    if (statusPills) {
      statusPills.addEventListener("click", function (e) {
        var btn = e.target.closest(".pill-btn");
        if (!btn) return;
        state.statusFilter = btn.getAttribute("data-status") || "ALL";
        state.visibleLimit = 8;
        statusPills.querySelectorAll(".pill-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        CGMSC.Audio.click();
        refreshTab1();
      });
    }

    var typePills = document.getElementById("typeFilterPills");
    if (typePills) {
      typePills.addEventListener("click", function (e) {
        var btn = e.target.closest(".pill-btn");
        if (!btn) return;
        state.facilityTypeFilter = btn.getAttribute("data-fac-type") || "ALL";
        state.visibleLimit = 8;
        typePills.querySelectorAll(".pill-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        CGMSC.Audio.click();
        refreshTab1();
      });
    }

    document.querySelectorAll(".quick-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var term = chip.getAttribute("data-quick-search") || "";
        if (state.search.trim().toLowerCase() === term.toLowerCase()) {
          state.search = "";
          if (searchInput) searchInput.value = "";
        } else {
          state.search = term;
          if (searchInput) searchInput.value = term;
        }
        state.visibleLimit = 8;
        CGMSC.Audio.click();
        refreshTab1();
      });
    });

    var loadMoreBtn = document.getElementById("loadMoreBtn");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", function () {
        state.visibleLimit += 12;
        CGMSC.Audio.click();
        refreshTab1();
      });
    }

    document.querySelectorAll(".data-table th.sortable").forEach(function (th) {
      th.addEventListener("click", function () {
        var key = th.getAttribute("data-sort");
        if (state.sortBy === key) {
          state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
        } else {
          state.sortBy = key;
          state.sortDir = "asc";
        }
        CGMSC.Audio.click();
        refreshTab1();
      });
    });

    document.querySelectorAll(".nav-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        switchTab(tab.getAttribute("data-tab"));
      });
    });

    var edlSearch = document.getElementById("edlSearchInput");
    if (edlSearch) {
      edlSearch.addEventListener("input", function (e) {
        state.edlSearch = e.target.value || "";
        CGMSC.UI.renderEdlDirectory(CGMSC.Data.getEdlList(), state.edlCategory, state.edlSearch, state.lang);
      });
    }

    var edlCats = document.getElementById("edlCategoryPills");
    if (edlCats) {
      edlCats.addEventListener("click", function (e) {
        var btn = e.target.closest(".pill-btn");
        if (!btn) return;
        state.edlCategory = btn.getAttribute("data-edl-cat") || "ALL";
        CGMSC.Audio.click();
        CGMSC.UI.renderEdlDirectory(CGMSC.Data.getEdlList(), state.edlCategory, state.edlSearch, state.lang);
      });
    }

    document.addEventListener("click", function (e) {
      var actionBtn = e.target.closest("[data-action]");
      if (actionBtn) {
        var act = actionBtn.getAttribute("data-action");
        if (act === "toggle-basket") {
          toggleBasket(actionBtn.getAttribute("data-code"));
        } else if (act === "toggle-watch") {
          toggleWatchlist(actionBtn.getAttribute("data-watch"));
        } else if (act === "copy-row") {
          CGMSC.Audio.click();
          CGMSC.UI.copyText(actionBtn.getAttribute("data-copy") || "", "Stock details copied for WhatsApp/SMS");
        } else if (act === "jump-drug") {
          var code = actionBtn.getAttribute("data-code") || "";
          state.search = code;
          state.visibleLimit = 8;
          state.statusFilter = "ALL";
          if (searchInput) searchInput.value = code;
          switchTab("1");
          refreshTab1();
        } else if (act === "jump-facility") {
          var facId = actionBtn.getAttribute("data-facility") || "ALL";
          state.facility = facId;
          state.visibleLimit = 8;
          state.search = "";
          if (searchInput) searchInput.value = "";
          CGMSC.UI.populateFacilitySelect(facSelect, CGMSC.Data.getFacilitiesByDistrict(state.district), state.facility, state.lang);
          switchTab("1");
          refreshTab1();
        }
      }

      var closeTarget = e.target.closest("[data-close-modal]");
      if (closeTarget) {
        closeModal(closeTarget.getAttribute("data-close-modal"));
        CGMSC.Audio.click();
      }
    });

    var langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        state.lang = state.lang === "en" ? "hi" : "en";
        CGMSC.Data.safeSetStorage(CGMSC.Data.STORAGE_KEYS.lang, state.lang);
        applyVisualPreferences();
        CGMSC.Audio.click();
        refreshAllViews();
      });
    }

    var themeSelect = document.getElementById("themeSelect");
    if (themeSelect) {
      themeSelect.addEventListener("change", function (e) {
        state.theme = e.target.value || "modern";
        CGMSC.Data.safeSetStorage(CGMSC.Data.STORAGE_KEYS.theme, state.theme);
        applyVisualPreferences();
        CGMSC.Audio.click();
      });
    }

    var audioBtn = document.getElementById("audioToggleBtn");
    if (audioBtn) {
      audioBtn.addEventListener("click", function () {
        var on = CGMSC.Audio.toggle();
        audioBtn.textContent = on ? "Sound: On" : "Sound: Off";
        audioBtn.setAttribute("aria-pressed", String(on));
      });
    }

    var basketBtn = document.getElementById("basketBtn");
    if (basketBtn) basketBtn.addEventListener("click", function () { openModal("basketModal"); });

    var watchBtn = document.getElementById("watchlistBtn");
    if (watchBtn) watchBtn.addEventListener("click", function () { openModal("watchlistModal"); });

    var aboutBtn = document.getElementById("aboutProjectBtn");
    if (aboutBtn) aboutBtn.addEventListener("click", function () { openModal("aboutModal"); });

    var clearBasketBtn = document.getElementById("clearBasketBtn");
    if (clearBasketBtn) {
      clearBasketBtn.addEventListener("click", function () {
        state.basket = [];
        CGMSC.Data.safeSetJson(CGMSC.Data.STORAGE_KEYS.basket, []);
        updateCounters();
        refreshTab1();
        CGMSC.UI.renderBasketModal(state.district, state.basket, state.lang);
      });
    }

    var copyBasketBtn = document.getElementById("copyBasketBtn");
    if (copyBasketBtn) {
      copyBasketBtn.addEventListener("click", function () {
        var txt = CGMSC.UI.buildBasketShareText(state.district, state.basket, state.lang);
        if (!txt) {
          CGMSC.UI.showToast("Add medicines to My Medicine List first");
          return;
        }
        CGMSC.Audio.chime();
        CGMSC.UI.copyText(txt, "Medicine List summary copied!");
      });
    }

    var clearWatchBtn = document.getElementById("clearWatchlistBtn");
    if (clearWatchBtn) {
      clearWatchBtn.addEventListener("click", function () {
        state.watchlist = [];
        CGMSC.Data.safeSetJson(CGMSC.Data.STORAGE_KEYS.watchlist, []);
        updateCounters();
        refreshTab1();
        CGMSC.UI.renderWatchlistModal(state.watchlist, state.lang);
      });
    }

    function handlePrint() {
      CGMSC.UI.renderPrintSlip(state.district, state.basket, getFilteredAndSortedRows(), state.lang);
      global.print();
    }

    var printBtn = document.getElementById("printSlipBtn");
    if (printBtn) printBtn.addEventListener("click", handlePrint);

    var printModalBtn = document.getElementById("printModalSlipBtn");
    if (printModalBtn) printModalBtn.addEventListener("click", handlePrint);

    var exportBtn = document.getElementById("exportCsvBtn");
    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        CGMSC.Audio.chime();
        CGMSC.UI.exportCsv(getFilteredAndSortedRows());
      });
    }

    var calcPack = document.getElementById("calcPackInput");
    var calcForm = document.getElementById("calcFormSelect");
    if (calcPack) calcPack.addEventListener("input", updateCalculator);
    if (calcForm) calcForm.addEventListener("change", updateCalculator);

    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      var isTyping = tag === "input" || tag === "textarea" || tag === "select";

      if (e.key === "Escape") {
        closeAllModals();
        return;
      }
      if ((e.key === "/" && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        switchTab("1");
        if (searchInput) searchInput.focus();
        return;
      }
      if (!isTyping && ["1", "2", "3", "4"].indexOf(e.key) !== -1) {
        switchTab(e.key);
      }
    });
  }

  function boot() {
    initStateFromStorage();
    applyVisualPreferences();
    bindEvents();
    startIstClock();
    updateCalculator();
    refreshAllViews();

    CGMSC.Data.loadRemoteData().then(function (res) {
      CGMSC.UI.renderSyncStatus(res.sync, res.isLive, state.lang);
      refreshAllViews();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  CGMSC.App = { getState: function () { return state; } };
})(window);

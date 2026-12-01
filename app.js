/* ============ Weekend Atlas — app logic ============ */

(function () {
  "use strict";

  const STORAGE_KEY = "weekend-atlas-saved";

  const state = {
    view: "explore", // "explore" | "saved"
    search: "",
    filters: { type: "all", time: "all", budget: "all" },
    saved: [],
  };

  /* ---------- Storage (with in-memory fallback) ---------- */

  const memoryStore = new Set();

  function readSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const ids = parsed.filter((id) =>
          ACTIVITIES.some((a) => a.id === id)
        );
        return new Set(ids);
      }
    } catch (err) {
      /* localStorage unavailable or malformed data — fall through */
    }
    return new Set(memoryStore);
  }

  function writeSaved() {
    try {
      if (storageAvailable()) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.saved]));
      }
      memoryStore.clear();
      state.saved.forEach((id) => memoryStore.add(id));
    } catch (err) {
      /* ignore; session-only fallback already holds the data */
    }
  }

  function storageAvailable() {
    try {
      const probe = "__wa_probe__";
      localStorage.setItem(probe, probe);
      localStorage.removeItem(probe);
      return true;
    } catch (err) {
      return false;
    }
  }

  /* ---------- Filtering ---------- */

  function matchingActivities() {
    const q = state.search.trim().toLowerCase();
    return ACTIVITIES.filter((a) => {
      if (state.filters.type !== "all" && a.type !== state.filters.type)
        return false;
      if (state.filters.time !== "all" && a.time !== state.filters.time)
        return false;
      if (state.filters.budget !== "all" && a.budget !== state.filters.budget)
        return false;
      if (q) {
        const haystack = [a.title, a.short, a.location].join(" ").toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  /* ---------- Rendering ---------- */

  const chip = (text, className) =>
    `<span class="chip ${className}">${escapeHTML(text)}</span>`;

  function saveButtonHTML(activity) {
    const isSaved = state.saved.has(activity.id);
    const label = isSaved
      ? `Remove ${activity.title} from saved`
      : `Save ${activity.title}`;
    return `
      <button type="button" class="save-btn${isSaved ? " is-saved" : ""}"
        data-save="${activity.id}" aria-pressed="${isSaved}" aria-label="${label}">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"
          fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
          <path d="M6 3h12v18l-6-4-6 4z"/>
        </svg>
        <span>${isSaved ? "Saved" : "Save"}</span>
      </button>`;
  }

  function cardHTML(activity, opts) {
    const detail = opts && opts.detailOnly ? "" : `data-open="${activity.id}"`;
    return `
      <article class="card type-${activity.type}" ${detail}>
        <div class="card-top">
          ${chip(TYPE_LABELS[activity.type], "chip-type")}
          ${saveButtonHTML(activity)}
        </div>
        <h3 class="card-title">
          <button type="button" class="card-link" data-open="${activity.id}">
            ${escapeHTML(activity.title)}
          </button>
        </h3>
        <p class="card-desc">${escapeHTML(activity.short)}</p>
        <p class="card-meta">
          <span>${escapeHTML(activity.location)}</span>
          <span aria-hidden="true">·</span>
          <span>${TIME_LABELS[activity.time]}</span>
          <span aria-hidden="true">·</span>
          <span>${BUDGET_LABELS[activity.budget]}</span>
        </p>
      </article>`;
  }

  function emptyStateHTML(kind) {
    if (kind === "explore") {
      return `
        <div class="empty-state">
          <h3>No ideas match those filters</h3>
          <p>Loosen something up — or throw the filters out entirely and see everything.</p>
          <button type="button" class="btn btn-outline" data-clear>Clear all filters</button>
        </div>`;
    }
    if (kind === "saved-empty") {
      return `
        <div class="empty-state">
          <h3>Nothing saved yet</h3>
          <p>Browse the ideas and tap <strong>Save</strong> on anything that catches your eye. It will be waiting here — even after you close the tab.</p>
          <button type="button" class="btn" data-nav="explore">Back to Explore</button>
        </div>`;
    }
  }

  function render() {
    const matches = matchingActivities();

    exploreGrid.innerHTML = matches.length
      ? matches.map((a) => cardHTML(a)).join("")
      : emptyStateHTML("explore");
    resultCount.textContent = `Showing ${matches.length} of ${ACTIVITIES.length} ideas`;

    const savedActivities = ACTIVITIES.filter((a) => state.saved.has(a.id));
    savedGrid.innerHTML = savedActivities.length
      ? savedActivities.map((a) => cardHTML(a)).join("")
      : emptyStateHTML("saved-empty");

    syncNav();
    clearBtn.disabled = !(
      state.search.trim() ||
      state.filters.type !== "all" ||
      state.filters.time !== "all" ||
      state.filters.budget !== "all"
    );
  }

  function syncNav() {
    exploreView.hidden = state.view !== "explore";
    introView.hidden = state.view !== "explore";
    savedView.hidden = state.view !== "saved";
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      const active = btn.dataset.nav === state.view;
      btn.setAttribute("aria-current", active ? "page" : "false");
    });
  }

  function setView(view) {
    state.view = view;
    render();
  }

  /* ---------- Modal ---------- */

  const modalOverlay = document.getElementById("modal-overlay");
  const modalBox = document.getElementById("modal-box");
  const modalContent = document.getElementById("modal-content");
  let lastFocused = null;

  function openModal(html) {
    lastFocused = document.activeElement;
    modalContent.innerHTML = html;
    modalOverlay.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modalBox.querySelector("[data-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modalOverlay.hidden = true;
    modalContent.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  function detailHTML(activity, opts) {
    const isSaved = state.saved.has(activity.id);
    const saveLabel = isSaved
      ? `Remove ${activity.title} from saved`
      : `Save ${activity.title}`;
    return `
      <button type="button" class="modal-close" data-close aria-label="Close activity details">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"
          fill="none" stroke="currentColor" stroke-width="2">
          <path d="M6 6l12 12M18 6L6 18"/>
        </svg>
      </button>
      <p class="modal-eyebrow">${TYPE_LABELS[activity.type]} · ${escapeHTML(activity.location)}</p>
      <h2 id="modal-title">${escapeHTML(activity.title)}</h2>
      <p class="modal-chips">
        ${chip(TIME_LABELS[activity.time], "chip-time")}
        ${chip(BUDGET_LABELS[activity.budget], "chip-budget")}
      </p>
      <p class="modal-body">${escapeHTML(activity.description)}</p>
      <h3>What to bring or know</h3>
      <ul class="modal-know">
        ${activity.know.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
      </ul>
      <div class="modal-actions">
        <button type="button" class="btn ${isSaved ? "btn-outline" : ""}"
          data-save="${activity.id}" aria-pressed="${isSaved}" aria-label="${saveLabel}">
          ${isSaved ? "Saved — remove" : "Save this idea"}
        </button>
      </div>`;
  }

  function surpriseHTML() {
    const matches = matchingActivities();
    if (matches.length === 0) {
      return `
        <button type="button" class="modal-close" data-close aria-label="Close surprise idea">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"
            fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 6l12 12M18 6L6 18"/>
          </svg>
        </button>
        <h2 id="modal-title">Nothing to pick from</h2>
        <p class="modal-body">The current search and filters match no activities, so the surprise jar is empty. Clear them and try again?</p>
        <div class="modal-actions">
          <button type="button" class="btn" data-clear>Clear filters</button>
        </div>`;
    }
    const pick = matches[Math.floor(Math.random() * matches.length)];
    return detailHTML(pick) + `
      <div class="modal-actions modal-actions-extra">
        <button type="button" class="btn btn-outline" data-try-another>Try another</button>
      </div>`;
  }

  /* ---------- View switching & events ---------- */

  function clearAllFilters() {
    state.search = "";
    state.filters = { type: "all", time: "all", budget: "all" };
    searchInput.value = "";
    document.querySelectorAll("[data-filter]").forEach(
      (el) => (el.value = "all")
    );
    render();
    searchInput.focus();
  }

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-save], [data-open], [data-close], [data-nav], [data-clear], [data-try-another], #surprise-btn, #cta-find, #brand-link");
    if (!target) return;

    /* the brand wordmark is an <a> that acts as an Explore link */
    if (target.id === "brand-link") event.preventDefault();

    if (target.dataset.save) {
      const id = target.dataset.save;
      if (state.saved.has(id)) state.saved.delete(id);
      else state.saved.add(id);
      writeSaved();
      render();
      /* if a modal is showing, refresh its save button */
      if (!modalOverlay.hidden) {
        const activity = ACTIVITIES.find((a) => a.id === id);
        if (activity) {
          const btn = modalBox.querySelector(`[data-save="${id}"]`);
          if (btn) {
            const isSaved = state.saved.has(id);
            btn.className = `btn ${isSaved ? "" : "btn-outline"}`;
            btn.textContent = isSaved ? "Saved — remove" : "Save this idea";
            btn.setAttribute("aria-pressed", String(isSaved));
            btn.setAttribute(
              "aria-label",
              isSaved
                ? `Remove ${activity.title} from saved`
                : `Save ${activity.title}`
            );
          }
        }
      }
      return;
    }

    if (target.dataset.open) {
      const activity = ACTIVITIES.find((a) => a.id === target.dataset.open);
      if (activity) openModal(detailHTML(activity));
      return;
    }

    if (target.hasAttribute("data-close")) return closeModal();

    if (target.dataset.nav) {
      setView(target.dataset.nav);
      if (target.id === "brand-link") window.scrollTo({ top: 0 });
      return;
    }

    if (target.hasAttribute("data-clear")) {
      clearAllFilters();
      /* if the surprise modal is showing the empty message, refresh it */
      if (!modalOverlay.hidden) {
        modalContent.innerHTML = surpriseHTML();
        const closeBtn = modalBox.querySelector("[data-close]");
        if (closeBtn) closeBtn.focus();
      }
      return;
    }

    if (target.hasAttribute("data-try-another")) {
      modalContent.innerHTML = surpriseHTML();
      const closeBtn = modalBox.querySelector("[data-close]");
      if (closeBtn) closeBtn.focus();
      return;
    }

    if (target.id === "surprise-btn") {
      openModal(surpriseHTML());
      return;
    }

    if (target.id === "cta-find") {
      setView("explore");
      document.getElementById("explore-view").scrollIntoView({
        behavior: reduceMotion() ? "auto" : "smooth",
      });
      return;
    }
  });

  /* backdrop click closes, clicks inside the box do not */
  modalOverlay.addEventListener("click", (event) => {
    if (event.target === modalOverlay) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modalOverlay.hidden) {
      closeModal();
      return;
    }
    if (event.key === "Tab" && !modalOverlay.hidden) {
      trapFocus(event);
    }
  });

  function trapFocus(event) {
    const focusables = modalBox.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function reduceMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  /* ---------- Wire up static controls ---------- */

  const exploreView = document.getElementById("explore-view");
  const introView = document.getElementById("intro-view");
  const savedView = document.getElementById("saved-view");
  const exploreGrid = document.getElementById("explore-grid");
  const savedGrid = document.getElementById("saved-grid");
  const resultCount = document.getElementById("result-count");
  const clearBtn = document.getElementById("clear-btn");
  const searchInput = document.getElementById("search-input");

  searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    render();
  });

  document.querySelectorAll("[data-filter]").forEach((select) => {
    select.addEventListener("change", () => {
      state.filters[select.dataset.filter] = select.value;
      render();
    });
  });

  /* ---------- Init ---------- */

  state.saved = readSaved();
  render();
})();

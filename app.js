/* ==========================================================================
   FlowCraft Studio — Interactive Engine
   Part 7: Bilingual EN/FA Switcher, Live Hero Stage & Bento Controls
   ========================================================================== */

(function () {
  "use strict";

  const I18N = window.FLOWCRAFT_I18N || {};
  const STAGE_ORDER = ["landing", "ai", "data"];
  const STORAGE_LANG_KEY = "fc_lang";
  const STORAGE_ACCENT_KEY = "fc_accent";

  let currentLang = "en";
  let activeStage = "landing";
  let logIndex = 0;
  let stagePaused = false;
  let toastTimer = null;

  function getDict(lang) {
    return I18N[lang] || I18N.en || {};
  }

  function t(path) {
    const parts = path.split(".");
    let cur = getDict(currentLang);
    for (const part of parts) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, part)) {
        cur = cur[part];
      } else {
        return "";
      }
    }
    return typeof cur === "string" ? cur : "";
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast || !message) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  function getLang() {
    return currentLang;
  }

  /* ------------------------------------------------------------------
     Bilingual Engine (EN LTR default <-> FA RTL via ?lang=fa)
     ------------------------------------------------------------------ */
  function renderMarquee(lang) {
    const track = document.getElementById("marqueeTrack");
    const items = getDict(lang).marquee;
    if (!track || !Array.isArray(items) || items.length === 0) return;

    const doubled = items.concat(items);
    const fragment = document.createDocumentFragment();
    doubled.forEach((label) => {
      const span = document.createElement("span");
      span.className = "marquee-item";
      span.textContent = label;
      fragment.appendChild(span);
    });
    track.innerHTML = "";
    track.appendChild(fragment);
  }

  function renderStageLog() {
    const logEl = document.getElementById("stageLogLine");
    if (!logEl) return;
    const logs = getDict(currentLang)?.hero?.logs?.[activeStage];
    if (!Array.isArray(logs) || logs.length === 0) return;

    const line = logs[logIndex % logs.length];
    logEl.style.animation = "none";
    void logEl.offsetWidth; // trigger reflow for smooth re-entry
    logEl.textContent = line;
    logEl.style.animation = "";
  }

  function applyLanguage(lang, syncUrl = true) {
    const nextLang = lang === "fa" ? "fa" : "en";
    currentLang = nextLang;

    const dict = getDict(nextLang);
    const html = document.documentElement;
    html.lang = nextLang;
    html.dir = nextLang === "fa" ? "rtl" : "ltr";

    if (dict.meta?.title) {
      document.title = dict.meta.title;
    }
    const metaDesc = document.getElementById("metaDescription");
    if (metaDesc && dict.meta?.description) {
      metaDesc.setAttribute("content", dict.meta.description);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key);
      if (val) el.setAttribute("placeholder", val);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const val = t(key);
      if (val) el.setAttribute("aria-label", val);
    });

    document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === nextLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderMarquee(nextLang);
    renderStageLog();

    try {
      localStorage.setItem(STORAGE_LANG_KEY, nextLang);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }

    if (syncUrl && window.history?.replaceState) {
      const url = new URL(window.location.href);
      if (nextLang === "fa") {
        url.searchParams.set("lang", "fa");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState({}, "", url.toString());
    }
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("lang");
    if (fromUrl === "fa" || fromUrl === "en") return fromUrl;
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "fa" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage errors
    }
    return "en";
  }

  document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"), true);
    });
  });

  /* ------------------------------------------------------------------
     Hero Interactive Live Studio Stage
     ------------------------------------------------------------------ */
  const stageTabs = document.querySelectorAll("[data-stage-tab]");
  const stagePanels = document.querySelectorAll("[data-stage-panel]");
  const stageShell = document.querySelector(".stage-shell");

  function activateStage(name, isManual = false) {
    if (!STAGE_ORDER.includes(name)) return;
    activeStage = name;
    logIndex = 0;

    stageTabs.forEach((tab) => {
      const active = tab.getAttribute("data-stage-tab") === name;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    stagePanels.forEach((panel) => {
      const active = panel.getAttribute("data-stage-panel") === name;
      panel.classList.toggle("active", active);
    });

    renderStageLog();

    if (isManual) {
      stagePaused = true;
    }
  }

  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activateStage(tab.getAttribute("data-stage-tab"), true);
    });
  });

  if (stageShell) {
    stageShell.addEventListener("mouseenter", () => {
      stagePaused = true;
    });
    stageShell.addEventListener("mouseleave", () => {
      stagePaused = false;
    });
  }

  // Rotate live log lines every 2.8s
  setInterval(() => {
    logIndex += 1;
    renderStageLog();
  }, 2800);

  // Gently cycle Hero stage scenes every 6.5s when idle
  setInterval(() => {
    if (stagePaused) return;
    const nextIdx = (STAGE_ORDER.indexOf(activeStage) + 1) % STAGE_ORDER.length;
    activateStage(STAGE_ORDER[nextIdx], false);
  }, 6500);

  /* ------------------------------------------------------------------
     Bento 1: Timed Responsive Auto-Morph (Desktop -> Tablet -> Mobile)
     ------------------------------------------------------------------ */
  const morphPills = document.querySelectorAll("#morphIndicators .morph-pill[data-viewport]");
  const morphDevice = document.getElementById("morphDevice");
  const MORPH_ORDER = ["desktop", "tablet", "mobile"];
  let morphIdx = 0;

  function setMorphViewport(vp) {
    if (morphDevice) morphDevice.setAttribute("data-viewport", vp);
    morphPills.forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-viewport") === vp);
    });
  }

  if (morphDevice) {
    setMorphViewport(MORPH_ORDER[0]);
    setInterval(() => {
      morphIdx = (morphIdx + 1) % MORPH_ORDER.length;
      setMorphViewport(MORPH_ORDER[morphIdx]);
    }, 2200);
  }

  /* ------------------------------------------------------------------
     Navbar Compact Theme Switcher Menu (Live Accent + Backdrop)
     ------------------------------------------------------------------ */
  const themeMenu = document.getElementById("themeMenu");
  const themeMenuBtn = document.getElementById("themeMenuBtn");
  const themeOptions = document.querySelectorAll(".theme-option[data-accent]");

  function closeThemeMenu() {
    if (!themeMenu || !themeMenuBtn) return;
    themeMenu.classList.remove("open");
    themeMenuBtn.setAttribute("aria-expanded", "false");
  }

  function applyAccent(key, silent = false) {
    const target = Array.from(themeOptions).find(
      (opt) => opt.getAttribute("data-accent") === key
    );
    if (!target) return;

    const hex = target.getAttribute("data-hex");
    const rgb = target.getAttribute("data-rgb");
    if (!hex || !rgb) return;

    document.documentElement.style.setProperty("--accent", hex);
    document.documentElement.style.setProperty("--accent-rgb", rgb);
    document.documentElement.setAttribute("data-theme", key);

    themeOptions.forEach((opt) => {
      const active = opt === target;
      opt.classList.toggle("active", active);
      opt.setAttribute("aria-checked", String(active));
    });

    try {
      localStorage.setItem(STORAGE_ACCENT_KEY, key);
    } catch (_) {
      // Ignore storage errors
    }

    if (!silent) {
      const prefix = t("messages.accentChanged") || "Theme accent updated to";
      showToast(`${prefix} ${target.textContent.trim()}`);
    }
  }

  if (themeMenu && themeMenuBtn) {
    themeMenuBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = !themeMenu.classList.contains("open");
      themeMenu.classList.toggle("open", willOpen);
      themeMenuBtn.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (event) => {
      if (!themeMenu.contains(event.target)) {
        closeThemeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeThemeMenu();
    });
  }

  themeOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      applyAccent(opt.getAttribute("data-accent"), false);
      closeThemeMenu();
    });
  });

  try {
    const savedAccent = localStorage.getItem(STORAGE_ACCENT_KEY);
    applyAccent(savedAccent || "emerald", true);
  } catch (_) {
    document.documentElement.setAttribute("data-theme", "emerald");
  }

  // Expose shared helpers for Part 8
  window.FCApp = { getLang, t, showToast };

  // Initialize active language immediately
  applyLanguage(detectInitialLang(), false);
})();

/* ==========================================================================
   Part 8: Spotlight, Scroll Progress, Filters, FAQ, Reveals & Brief Builder
   ========================================================================== */

(function () {
  "use strict";

  const api = window.FCApp || {};
  const t = api.t || (() => "");
  const showToast = api.showToast || (() => {});
  const OWNER_EMAIL = "amin.m1818@gmail.com";

  /* ------------------------------------------------------------------
     Pointer Spotlight Tracking (--mx, --my on .spotlight-card)
     ------------------------------------------------------------------ */
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
    });
  });

  /* ------------------------------------------------------------------
     Scroll Progress Hairline & Sticky Navbar State
     ------------------------------------------------------------------ */
  const progressBar = document.getElementById("scrollProgress");
  const navbar = document.getElementById("navbar");
  let scrollTicking = false;

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollTop > 18);
    }
    scrollTicking = false;
  }

  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUI);
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------ */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  function closeMobileNav() {
    if (!navToggle || !navLinks) return;
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMobileNav();
    });
  }

  /* ------------------------------------------------------------------
     Demo Category Filter (4 per category; random 1+1+1 trio in All Demos)
     ------------------------------------------------------------------ */
  const demosGrid = document.getElementById("demosGrid");
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const demoCards = Array.from(document.querySelectorAll(".demo-card[data-category]"));
  const DEMO_CATEGORIES = ["web", "ai", "data"];
  let lastTrioKey = "";

  function pickRandomTrio() {
    const picked = new Set();
    let comboKey = "";
    let attempts = 0;

    do {
      picked.clear();
      const parts = [];
      DEMO_CATEGORIES.forEach((cat) => {
        const pool = demoCards.filter((card) => card.getAttribute("data-category") === cat);
        if (pool.length === 0) return;
        const choice = pool[Math.floor(Math.random() * pool.length)];
        picked.add(choice);
        parts.push(demoCards.indexOf(choice));
      });
      comboKey = parts.join("-");
      attempts += 1;
    } while (comboKey === lastTrioKey && attempts < 6);

    lastTrioKey = comboKey;
    return picked;
  }

  function applyDemoFilter(filter) {
    filterBtns.forEach((b) =>
      b.classList.toggle("active", b.getAttribute("data-filter") === filter)
    );

    if (filter === "all") {
      const trio = pickRandomTrio();
      if (demosGrid) demosGrid.classList.add("is-trio");
      demoCards.forEach((card) => {
        const show = trio.has(card);
        card.classList.toggle("hidden", !show);
        if (show) card.classList.add("is-visible");
      });
    } else {
      if (demosGrid) demosGrid.classList.remove("is-trio");
      demoCards.forEach((card) => {
        const show = card.getAttribute("data-category") === filter;
        card.classList.toggle("hidden", !show);
        if (show) card.classList.add("is-visible");
      });
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyDemoFilter(btn.getAttribute("data-filter"));
    });
  });

  if (demoCards.length > 0) {
    applyDemoFilter("all");
  }

  /* ------------------------------------------------------------------
     FAQ Accordion
     ------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (!question) return;

    question.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");

      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove("open");
          const otherBtn = other.querySelector(".faq-question");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        }
      });

      item.classList.toggle("open", willOpen);
      question.setAttribute("aria-expanded", String(willOpen));
    });
  });

  /* ------------------------------------------------------------------
     IntersectionObserver Scroll Reveal (triggers .speed-card SVG rings)
     ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------
     Clipboard Helper & Copy Email
     ------------------------------------------------------------------ */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fallback below
      }
    }

    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const ok = await copyText(OWNER_EMAIL);
      showToast(ok ? t("messages.emailCopied") || OWNER_EMAIL : t("messages.copyFallback"));
    });
  }

  /* ------------------------------------------------------------------
     Bilingual Project Brief Builder (#briefForm)
     ------------------------------------------------------------------ */
  const briefForm = document.getElementById("briefForm");
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const formStatus = document.getElementById("formStatus");

  function getSelectedLabel(selectEl) {
    if (!selectEl) return "";
    const opt = selectEl.options[selectEl.selectedIndex];
    return opt ? opt.textContent.trim() : selectEl.value;
  }

  function setStatus(message, isError = false) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.toggle("error", isError);
  }

  function readAndValidateBrief() {
    const name = (document.getElementById("clientName")?.value || "").trim();
    const email = (document.getElementById("clientEmail")?.value || "").trim();
    const service = getSelectedLabel(document.getElementById("serviceType"));
    const budget = getSelectedLabel(document.getElementById("budgetRange"));
    const timeline = getSelectedLabel(document.getElementById("timeline"));
    const details = (document.getElementById("projectDetails")?.value || "").trim();

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !emailValid || !details) {
      const msg = t("messages.missingFields") || "Please complete all required fields.";
      setStatus(msg, true);
      showToast(msg);
      return null;
    }

    setStatus("", false);
    const body = [
      t("messages.briefHeader") || "New FlowCraft Studio Project Brief",
      "----------------------------------------",
      `${t("messages.briefName") || "Name"}: ${name}`,
      `${t("messages.briefEmail") || "Email"}: ${email}`,
      `${t("messages.briefService") || "Service"}: ${service}`,
      `${t("messages.briefBudget") || "Budget"}: ${budget}`,
      `${t("messages.briefTimeline") || "Timeline"}: ${timeline}`,
      "",
      `${t("messages.briefDetails") || "Details"}:`,
      details
    ].join("\n");

    const subject = `${t("messages.briefSubject") || "Project Brief — "}${name}`;
    return { subject, body };
  }

  if (briefForm) {
    briefForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const brief = readAndValidateBrief();
      if (!brief) return;

      const msg = t("messages.briefMailReady") || "Opening email app...";
      setStatus(msg, false);
      showToast(msg);

      const mailto = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(brief.subject)}&body=${encodeURIComponent(brief.body)}`;
      window.location.href = mailto;
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener("click", async () => {
      const brief = readAndValidateBrief();
      if (!brief) return;

      const fullText = `${brief.subject}\n\n${brief.body}`;
      const ok = await copyText(fullText);
      const msg = ok ? t("messages.briefCopied") : t("messages.copyFallback");
      setStatus(msg, !ok);
      showToast(msg);
    });
  }

  /* ------------------------------------------------------------------
     Dynamic Footer Year
     ------------------------------------------------------------------ */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

(() => {
  const OWNER_EMAIL = "amin.m1818@gmail.com";

  // Year stamp
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // Clipboard helper with fallback
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
      return true;
    } catch {
      showToast("Could not copy automatically. Please copy manually.");
      return false;
    }
  }

  // Mobile navigation
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Hero stack preview tabs
  const previewTabs = document.querySelectorAll(".preview-tab");
  const tabPanels = document.querySelectorAll(".tab-panel");
  previewTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      previewTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.panel === target);
      });
    });
  });

  // Demo category filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const demoCards = document.querySelectorAll(".demo-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      demoCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // FAQ accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      faqItems.forEach((other) => {
        other.classList.remove("open");
        const ob = other.querySelector(".faq-question");
        if (ob) ob.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Copy email button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      copyText(OWNER_EMAIL, "Email copied to clipboard");
    });
  }

  // Project brief builder
  const briefForm = document.getElementById("briefForm");
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const formStatus = document.getElementById("formStatus");

  function getBriefData() {
    const name = document.getElementById("clientName")?.value.trim() || "";
    const email = document.getElementById("clientEmail")?.value.trim() || "";
    const service = document.getElementById("serviceType")?.value || "";
    const budget = document.getElementById("budgetRange")?.value || "";
    const timeline = document.getElementById("timeline")?.value || "";
    const details = document.getElementById("projectDetails")?.value.trim() || "";
    return { name, email, service, budget, timeline, details };
  }

  function formatBrief(data) {
    return [
      `Hi FlowCraft Studio,`,
      ``,
      `I would like to discuss a new project.`,
      ``,
      `Name: ${data.name || "—"}`,
      `Email: ${data.email || "—"}`,
      `Service: ${data.service}`,
      `Budget: ${data.budget}`,
      `Timeline: ${data.timeline}`,
      ``,
      `Project Details:`,
      data.details || "—",
    ].join("\n");
  }

  function setStatus(message, isError = false) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.toggle("error", isError);
  }

  if (briefForm) {
    briefForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = getBriefData();
      if (!data.name || !data.email || !data.details) {
        setStatus("Please fill in your name, email, and project details.", true);
        return;
      }
      const subject = `Project Inquiry: ${data.service} (${data.budget})`;
      const body = formatBrief(data);
      const mailto = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      setStatus("Email draft opened! If your mail app didn't launch, click 'Copy Formatted Brief'.");
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener("click", async () => {
      const data = getBriefData();
      if (!data.details && !data.name) {
        setStatus("Add a few project details first, then copy the brief.", true);
        return;
      }
      const ok = await copyText(formatBrief(data), "Formatted brief copied!");
      if (ok) setStatus(`Copied! Paste it into an email to ${OWNER_EMAIL}.`);
    });
  }

  // Subtle scroll reveal with immediate fallback
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("pre-reveal");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.classList.add("pre-reveal");
        observer.observe(el);
      }
    });
  }
})();

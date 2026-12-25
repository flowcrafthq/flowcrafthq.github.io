(() => {
  // Feature tabs with sliding indicator & live micro-simulations
  const ftabs = document.querySelectorAll(".ftab");
  const fpanels = document.querySelectorAll(".fpanel");
  const ftabIndicator = document.getElementById("ftabIndicator");
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let activeFeatureTab = "builder";

  function positionIndicator(tabEl) {
    if (!ftabIndicator || !tabEl) return;
    ftabIndicator.style.width = `${tabEl.offsetWidth}px`;
    ftabIndicator.style.transform = `translateX(${tabEl.offsetLeft}px)`;
  }

  // Workflow packet simulation
  const simWorkflowBtn = document.getElementById("simWorkflowBtn");
  const wfRunCountEl = document.getElementById("wfRunCount");
  const wfResultBar = document.getElementById("wfResultBar");
  let wfRuns = 1428;
  let wfRunning = false;

  async function runWorkflowSim() {
    if (wfRunning || !simWorkflowBtn) return;
    wfRunning = true;
    simWorkflowBtn.disabled = true;

    const rows = document.querySelectorAll("[data-wf-step]");
    const lines = document.querySelectorAll("[data-wf-line]");
    const latencies = [118, 240, 95];

    rows.forEach((r) => r.classList.remove("is-active", "is-done"));
    lines.forEach((l) => l.classList.remove("is-flowing"));
    [1, 2, 3].forEach((i) => {
      const chip = document.querySelector(`[data-wf-latency="${i}"]`);
      if (chip) chip.textContent = "Queued";
    });
    if (wfResultBar) {
      wfResultBar.classList.remove("success");
      wfResultBar.textContent = "Processing incoming Stripe webhook event...";
    }

    for (let i = 1; i <= 3; i++) {
      const row = document.querySelector(`[data-wf-step="${i}"]`);
      const chip = document.querySelector(`[data-wf-latency="${i}"]`);
      if (row) row.classList.add("is-active");
      if (chip) chip.textContent = "Running...";
      await sleep(360);
      if (row) {
        row.classList.remove("is-active");
        row.classList.add("is-done");
      }
      if (chip) chip.textContent = `${latencies[i - 1]}ms`;

      const line = document.querySelector(`[data-wf-line="${i}"]`);
      if (line) {
        line.classList.remove("is-flowing");
        void line.offsetWidth;
        line.classList.add("is-flowing");
        await sleep(340);
      }
    }

    wfRuns += 1;
    if (wfRunCountEl) wfRunCountEl.textContent = wfRuns.toLocaleString("en-US");
    if (wfResultBar) {
      wfResultBar.classList.add("success");
      wfResultBar.textContent = `✓ Delivered in 453ms — Deal synced to HubSpot & posted to #revenue-wins.`;
    }
    simWorkflowBtn.disabled = false;
    wfRunning = false;
  }

  if (simWorkflowBtn) simWorkflowBtn.addEventListener("click", runWorkflowSim);

  // AI Triage animated score bars & count-up
  const simTriageBtn = document.getElementById("simTriageBtn");
  const triageLatencyEl = document.getElementById("triageLatency");
  const baseScores = [94, 78, 61];

  function animateCount(el, target, duration = 620) {
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function runTriageSim(randomize = false) {
    const items = document.querySelectorAll("[data-triage-idx]");
    if (triageLatencyEl) {
      const lat = randomize ? 390 + Math.floor(Math.random() * 190) : 480;
      triageLatencyEl.textContent = `${lat}ms`;
    }
    items.forEach((item, idx) => {
      const delta = randomize ? Math.floor(Math.random() * 7) - 3 : 0;
      const score = Math.min(99, Math.max(42, baseScores[idx] + delta));
      const fill = item.querySelector(".conf-fill");
      const num = item.querySelector(".score-num");
      if (fill) {
        fill.style.width = "0%";
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            fill.style.width = `${score}%`;
          });
        });
      }
      if (num) animateCount(num, score);
    });
  }

  if (simTriageBtn) simTriageBtn.addEventListener("click", () => runTriageSim(true));

  // Real-time Alerts sparkline & test alert feed
  const sparkSvg = document.getElementById("alertSparkline");
  const sparkLatencyVal = document.getElementById("sparkLatencyVal");
  const simAlertBtn = document.getElementById("simAlertBtn");
  const alertFeed = document.getElementById("alertFeed");
  let sparkPoints = [190, 210, 205, 240, 225, 260, 218, 202, 232, 214, 198, 222, 208, 214];
  let sparkTimer = null;

  function renderSparkline() {
    if (!sparkSvg) return;
    const w = 360;
    const h = 52;
    const min = 150;
    const max = 340;
    const step = w / (sparkPoints.length - 1);
    const coords = sparkPoints.map((v, i) => {
      const x = (i * step).toFixed(1);
      const y = (h - 6 - ((v - min) / (max - min)) * (h - 12)).toFixed(1);
      return `${x},${y}`;
    });
    const last = coords[coords.length - 1].split(",");
    const areaPath = `M0,${h} L${coords.join(" L")} L${w},${h} Z`;
    sparkSvg.innerHTML = `
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.32" />
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#sparkGrad)" />
      <polyline points="${coords.join(" ")}" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="${last[0]}" cy="${last[1]}" r="3.5" fill="#10b981" />
    `;
    if (sparkLatencyVal) sparkLatencyVal.textContent = `${sparkPoints[sparkPoints.length - 1]}ms`;
  }

  function startSparkline() {
    renderSparkline();
    if (sparkTimer) return;
    sparkTimer = setInterval(() => {
      if (activeFeatureTab !== "alerts") return;
      const last = sparkPoints[sparkPoints.length - 1];
      const next = Math.min(320, Math.max(170, last + Math.round((Math.random() - 0.5) * 44)));
      sparkPoints = [...sparkPoints.slice(1), next];
      renderSparkline();
    }, 950);
  }

  const testAlerts = [
    { cls: "info", title: "New High-Value Signup · Just now", body: "OrbitTech ($18k ARR) started trial · Routed to #enterprise-leads" },
    { cls: "ok", title: "Auto-Retry Recovered · Just now", body: "CRM sync succeeded on attempt 2/3 — 0 records dropped" },
    { cls: "warn", title: "Latency Burst Detected · Just now", body: "p95 briefly reached 298ms on webhook-ingest · Normalized" },
  ];
  let testAlertIdx = 0;

  if (simAlertBtn && alertFeed) {
    simAlertBtn.addEventListener("click", () => {
      const a = testAlerts[testAlertIdx % testAlerts.length];
      testAlertIdx += 1;
      const el = document.createElement("div");
      el.className = `alert-box ${a.cls} is-new`;
      el.innerHTML = `<strong>${a.title}</strong><span>${a.body}</span>`;
      alertFeed.prepend(el);
      while (alertFeed.children.length > 3) alertFeed.lastElementChild.remove();
      sparkPoints = [...sparkPoints.slice(1), a.cls === "warn" ? 298 : 205];
      renderSparkline();
    });
  }

  ftabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.ftab;
      activeFeatureTab = id;
      ftabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      fpanels.forEach((p) => {
        p.classList.toggle("active", p.dataset.fpanel === id);
      });
      positionIndicator(tab);

      if (id === "builder") runWorkflowSim();
      if (id === "triage") runTriageSim(false);
      if (id === "alerts") startSparkline();
    });
  });

  const initialTab = document.querySelector(".ftab.active");
  positionIndicator(initialTab);
  window.addEventListener("resize", () => positionIndicator(document.querySelector(".ftab.active")));
  renderSparkline();

  // ROI calculator
  const teamSize = document.getElementById("teamSize");
  const hoursPerWeek = document.getElementById("hoursPerWeek");
  const hourlyRate = document.getElementById("hourlyRate");

  function updateROI() {
    const team = Number(teamSize.value);
    const hrs = Number(hoursPerWeek.value);
    const rate = Number(hourlyRate.value);
    const efficiency = 0.7;

    const weeklySaved = team * hrs * efficiency;
    const monthlySaved = Math.round(weeklySaved * 4.33);
    const annualSavings = Math.round(weeklySaved * 52 * rate);
    const paybackDays = Math.max(1, Math.round((149 / Math.max(1, annualSavings / 12)) * 30));

    document.getElementById("teamSizeVal").textContent = `${team} ${team === 1 ? "person" : "people"}`;
    document.getElementById("hoursPerWeekVal").textContent = `${hrs} hrs`;
    document.getElementById("hourlyRateVal").textContent = `$${rate} / hr`;
    document.getElementById("annualSavings").textContent = `$${annualSavings.toLocaleString("en-US")}`;
    document.getElementById("monthlyHours").textContent = `${monthlySaved} hrs`;
    document.getElementById("paybackPeriod").textContent = `${paybackDays} ${paybackDays === 1 ? "day" : "days"}`;
  }

  [teamSize, hoursPerWeek, hourlyRate].forEach((el) => {
    if (el) el.addEventListener("input", updateROI);
  });
  updateROI();

  // Pricing toggle
  const billBtns = document.querySelectorAll(".bill-btn");
  const priceSpans = document.querySelectorAll(".price-amount span[data-monthly]");
  billBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.billing;
      billBtns.forEach((b) => b.classList.toggle("active", b === btn));
      priceSpans.forEach((span) => {
        span.textContent = span.dataset[mode];
      });
    });
  });

  // Modal
  const modal = document.getElementById("demoModal");
  const openBtns = document.querySelectorAll("[data-open-modal]");
  const closeModalBtn = document.getElementById("closeModal");
  const doneModalBtn = document.getElementById("doneModalBtn");
  const modalFormWrap = document.getElementById("modalFormWrap");
  const modalSuccess = document.getElementById("modalSuccess");
  const bookForm = document.getElementById("bookForm");
  const successMsg = document.getElementById("successMsg");

  function openModal() {
    modalFormWrap.hidden = false;
    modalSuccess.hidden = true;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  openBtns.forEach((btn) => btn.addEventListener("click", openModal));
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (doneModalBtn) doneModalBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  if (bookForm) {
    bookForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("leadName").value.trim() || "there";
      const email = document.getElementById("leadEmail").value.trim();
      successMsg.textContent = `Thanks, ${name}! In production, a calendar invite would be sent to ${email}.`;
      modalFormWrap.hidden = true;
      modalSuccess.hidden = false;
      bookForm.reset();
    });
  }
})();

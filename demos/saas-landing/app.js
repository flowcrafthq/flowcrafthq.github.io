(() => {
  // Feature tabs
  const ftabs = document.querySelectorAll(".ftab");
  const fpanels = document.querySelectorAll(".fpanel");
  ftabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.ftab;
      ftabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      fpanels.forEach((p) => {
        p.classList.toggle("active", p.dataset.fpanel === id);
      });
    });
  });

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

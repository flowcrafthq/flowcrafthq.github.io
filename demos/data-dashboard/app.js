(() => {
  const DEALS = [
    { client: "Northstar Labs", quarter: "Q1", month: "Jan", date: "2026-01-14", region: "North America", channel: "Organic", revenue: 18500, margin: 34, conv: 4.8 },
    { client: "CloudMetrics", quarter: "Q1", month: "Jan", date: "2026-01-27", region: "Europe", channel: "Outbound", revenue: 14200, margin: 29, conv: 3.1 },
    { client: "BrightCart", quarter: "Q1", month: "Feb", date: "2026-02-10", region: "North America", channel: "Paid Ads", revenue: 21000, margin: 27, conv: 2.9 },
    { client: "Kairo Studio", quarter: "Q1", month: "Feb", date: "2026-02-22", region: "APAC", channel: "Partners", revenue: 16400, margin: 36, conv: 5.2 },
    { client: "Apex Ops", quarter: "Q1", month: "Mar", date: "2026-03-08", region: "Europe", channel: "Organic", revenue: 24800, margin: 35, conv: 4.6 },
    { client: "FlowStack", quarter: "Q1", month: "Mar", date: "2026-03-21", region: "North America", channel: "Outbound", revenue: 19600, margin: 30, conv: 3.4 },

    { client: "Velox SaaS", quarter: "Q2", month: "Apr", date: "2026-04-06", region: "North America", channel: "Paid Ads", revenue: 26500, margin: 28, conv: 3.2 },
    { client: "Nordic Data", quarter: "Q2", month: "Apr", date: "2026-04-19", region: "Europe", channel: "Partners", revenue: 17900, margin: 37, conv: 5.5 },
    { client: "Harbor Freight AI", quarter: "Q2", month: "May", date: "2026-05-05", region: "APAC", channel: "Organic", revenue: 22100, margin: 33, conv: 4.7 },
    { client: "Pulse Media", quarter: "Q2", month: "May", date: "2026-05-24", region: "North America", channel: "Outbound", revenue: 15800, margin: 31, conv: 3.5 },
    { client: "Cobalt Retail", quarter: "Q2", month: "Jun", date: "2026-06-11", region: "Europe", channel: "Paid Ads", revenue: 28400, margin: 29, conv: 3.0 },
    { client: "Orbit Analytics", quarter: "Q2", month: "Jun", date: "2026-06-28", region: "APAC", channel: "Partners", revenue: 19300, margin: 35, conv: 5.0 },

    { client: "Metricly", quarter: "Q3", month: "Jul", date: "2026-07-09", region: "North America", channel: "Organic", revenue: 31200, margin: 36, conv: 5.1 },
    { client: "Berlin Commerce", quarter: "Q3", month: "Jul", date: "2026-07-23", region: "Europe", channel: "Outbound", revenue: 20500, margin: 30, conv: 3.6 },
    { client: "Zenith Logistics", quarter: "Q3", month: "Aug", date: "2026-08-12", region: "APAC", channel: "Paid Ads", revenue: 23700, margin: 26, conv: 2.8 },
    { client: "Peak Agency", quarter: "Q3", month: "Aug", date: "2026-08-26", region: "North America", channel: "Partners", revenue: 27900, margin: 38, conv: 5.7 },
    { client: "SignalHQ", quarter: "Q3", month: "Sep", date: "2026-09-10", region: "Europe", channel: "Organic", revenue: 29400, margin: 34, conv: 4.9 },
    { client: "Delta Cloud", quarter: "Q3", month: "Sep", date: "2026-09-25", region: "North America", channel: "Paid Ads", revenue: 25600, margin: 28, conv: 3.3 },

    { client: "Atlas Fintech", quarter: "Q4", month: "Oct", date: "2026-10-08", region: "Europe", channel: "Partners", revenue: 33400, margin: 37, conv: 5.4 },
    { client: "ClearDesk", quarter: "Q4", month: "Oct", date: "2026-10-20", region: "North America", channel: "Outbound", revenue: 22800, margin: 31, conv: 3.8 },
    { client: "Pacific AI", quarter: "Q4", month: "Nov", date: "2026-11-07", region: "APAC", channel: "Organic", revenue: 30100, margin: 35, conv: 5.0 },
    { client: "Lumen Growth", quarter: "Q4", month: "Nov", date: "2026-11-19", region: "North America", channel: "Paid Ads", revenue: 27400, margin: 29, conv: 3.2 },
    { client: "Helios Ops", quarter: "Q4", month: "Dec", date: "2026-12-04", region: "Europe", channel: "Outbound", revenue: 24900, margin: 32, conv: 3.9 },
    { client: "Vanguard Labs", quarter: "Q4", month: "Dec", date: "2026-12-18", region: "North America", channel: "Organic", revenue: 35800, margin: 38, conv: 5.6 },
  ];

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const CHANNELS = ["Organic", "Paid Ads", "Outbound", "Partners"];

  const quarterEl = document.getElementById("quarterFilter");
  const regionEl = document.getElementById("regionFilter");
  const channelEl = document.getElementById("channelFilter");
  const searchEl = document.getElementById("searchInput");
  const resetBtn = document.getElementById("resetFiltersBtn");
  const exportBtn = document.getElementById("exportCsvBtn");
  const summaryEl = document.getElementById("filterSummary");
  const trendChart = document.getElementById("trendChart");
  const tooltip = document.getElementById("chartTooltip");
  const channelChart = document.getElementById("channelChart");
  const dealsTbody = document.getElementById("dealsTbody");

  let sortKey = "date";
  let sortDir = "desc";
  let filteredDeals = [];

  const fmtMoney = (n) => "$" + Math.round(n).toLocaleString("en-US");

  function getFiltered() {
    const q = quarterEl.value;
    const r = regionEl.value;
    const c = channelEl.value;
    const term = searchEl.value.trim().toLowerCase();

    return DEALS.filter((d) => {
      if (q !== "all" && d.quarter !== q) return false;
      if (r !== "all" && d.region !== r) return false;
      if (c !== "all" && d.channel !== c) return false;
      if (term && !`${d.client} ${d.region} ${d.channel} ${d.quarter}`.toLowerCase().includes(term)) return false;
      return true;
    }).sort((a, b) => {
      const mul = sortDir === "asc" ? 1 : -1;
      if (sortKey === "date") return a.date.localeCompare(b.date) * mul;
      return (a[sortKey] - b[sortKey]) * mul;
    });
  }

  function renderKPIs(rows) {
    const totalRev = rows.reduce((s, d) => s + d.revenue, 0);
    const totalProfit = rows.reduce((s, d) => s + (d.revenue * d.margin) / 100, 0);
    const marginPct = totalRev ? (totalProfit / totalRev) * 100 : 0;
    const avgConv = rows.length ? rows.reduce((s, d) => s + d.conv, 0) / rows.length : 0;
    const avgDeal = rows.length ? totalRev / rows.length : 0;

    document.getElementById("kpiRevenue").textContent = fmtMoney(totalRev);
    document.getElementById("kpiMargin").textContent = `${marginPct.toFixed(1)}%`;
    document.getElementById("kpiConv").textContent = `${avgConv.toFixed(1)}%`;
    document.getElementById("kpiDeal").textContent = fmtMoney(avgDeal);
    document.getElementById("kpiDealCount").textContent = `${rows.length} closed deal${rows.length === 1 ? "" : "s"}`;
    summaryEl.textContent = `Showing ${rows.length} of ${DEALS.length} deals`;
  }

  function renderTrendChart(rows) {
    const byMonth = {};
    MONTHS.forEach((m) => { byMonth[m] = { rev: 0, prof: 0 }; });
    rows.forEach((d) => {
      byMonth[d.month].rev += d.revenue;
      byMonth[d.month].prof += (d.revenue * d.margin) / 100;
    });

    const activeMonths = MONTHS.filter((m) => byMonth[m].rev > 0);
    const labels = activeMonths.length ? activeMonths : MONTHS.slice(0, 6);
    const maxVal = Math.max(1000, ...labels.map((m) => byMonth[m].rev));

    const padL = 48;
    const padR = 16;
    const padT = 18;
    const padB = 34;
    const W = 640;
    const H = 240;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const slotW = plotW / labels.length;
    const barW = Math.min(20, slotW * 0.32);

    let svg = "";
    // Horizontal grid lines
    for (let i = 0; i <= 4; i++) {
      const y = padT + (plotH / 4) * i;
      const val = maxVal * (1 - i / 4);
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.06)" />`;
      svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#64748b" font-size="10" font-family="JetBrains Mono, monospace">${Math.round(val / 1000)}k</text>`;
    }

    labels.forEach((m, idx) => {
      const cx = padL + idx * slotW + slotW / 2;
      const revH = (byMonth[m].rev / maxVal) * plotH;
      const profH = (byMonth[m].prof / maxVal) * plotH;
      const revY = padT + plotH - revH;
      const profY = padT + plotH - profH;

      svg += `<g class="bar-group" data-month="${m}" data-rev="${Math.round(byMonth[m].rev)}" data-prof="${Math.round(byMonth[m].prof)}" style="cursor:pointer">`;
      svg += `<rect x="${cx - barW - 2}" y="${revY}" width="${barW}" height="${revH}" rx="4" fill="#10b981" />`;
      svg += `<rect x="${cx + 2}" y="${profY}" width="${barW}" height="${profH}" rx="4" fill="#06b6d4" />`;
      svg += `<text x="${cx}" y="${H - 12}" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="Inter, sans-serif">${m}</text>`;
      svg += `</g>`;
    });

    trendChart.innerHTML = svg;
    trendChart.querySelectorAll(".bar-group").forEach((g) => {
      g.addEventListener("mouseenter", () => {
        tooltip.textContent = `${g.dataset.month}: Rev ${fmtMoney(Number(g.dataset.rev))} · Profit ${fmtMoney(Number(g.dataset.prof))}`;
        tooltip.hidden = false;
      });
      g.addEventListener("mouseleave", () => { tooltip.hidden = true; });
    });
  }

  function renderChannelChart(rows) {
    const totals = {};
    CHANNELS.forEach((c) => { totals[c] = 0; });
    rows.forEach((d) => { totals[d.channel] += d.revenue; });
    const grand = Object.values(totals).reduce((s, v) => s + v, 0);

    channelChart.innerHTML = CHANNELS.map((c) => {
      const val = totals[c];
      const pct = grand ? (val / grand) * 100 : 0;
      return `
        <div class="ch-row">
          <div class="ch-top">
            <span>${c}</span>
            <strong>${fmtMoney(val)} (${pct.toFixed(1)}%)</strong>
          </div>
          <div class="ch-track">
            <div class="ch-fill" style="width:${pct.toFixed(1)}%"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderTable(rows) {
    if (!rows.length) {
      dealsTbody.innerHTML = `<tr><td colspan="7" class="empty-cell">No deals match your current filters.</td></tr>`;
      return;
    }
    dealsTbody.innerHTML = rows.map((d) => `
      <tr>
        <td><strong>${d.client}</strong></td>
        <td>${d.quarter}</td>
        <td>${d.region}</td>
        <td>${d.channel}</td>
        <td class="num">${fmtMoney(d.revenue)}</td>
        <td class="num">${d.margin}%</td>
        <td class="num">${d.date}</td>
      </tr>
    `).join("");
  }

  function updateSortIndicators() {
    ["revenue", "margin", "date"].forEach((k) => {
      const el = document.getElementById(`sort-${k}`);
      if (!el) return;
      el.textContent = sortKey === k ? (sortDir === "asc" ? "↑" : "↓") : "↕";
    });
  }

  function render() {
    filteredDeals = getFiltered();
    renderKPIs(filteredDeals);
    renderTrendChart(filteredDeals);
    renderChannelChart(filteredDeals);
    renderTable(filteredDeals);
    updateSortIndicators();
  }

  [quarterEl, regionEl, channelEl].forEach((el) => el.addEventListener("change", render));
  searchEl.addEventListener("input", render);

  document.querySelectorAll(".sort-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.sort;
      if (sortKey === key) {
        sortDir = sortDir === "asc" ? "desc" : "asc";
      } else {
        sortKey = key;
        sortDir = "desc";
      }
      render();
    });
  });

  resetBtn.addEventListener("click", () => {
    quarterEl.value = "all";
    regionEl.value = "all";
    channelEl.value = "all";
    searchEl.value = "";
    sortKey = "date";
    sortDir = "desc";
    render();
  });

  exportBtn.addEventListener("click", () => {
    if (!filteredDeals.length) return;
    const header = ["Client", "Quarter", "Month", "Region", "Channel", "Revenue (USD)", "Margin (%)", "Conversion (%)", "Close Date"];
    const rows = filteredDeals.map((d) => [d.client, d.quarter, d.month, d.region, d.channel, d.revenue, d.margin, d.conv, d.date]);
    const csv = [header, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "metricgrid-revops-export.csv";
    a.click();
    URL.revokeObjectURL(url);
  });

  render();
})();

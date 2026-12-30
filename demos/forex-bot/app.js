(() => {
  const START_EQUITY = 10000;
  const PAIR_META = {
    "EUR/USD": { base: 1.0842, pip: 0.0001, digits: 5, step: 0.0028 },
    "GBP/USD": { base: 1.2685, pip: 0.0001, digits: 5, step: 0.0036 },
    "XAU/USD": { base: 2345.5, pip: 0.1, digits: 2, step: 14.5 },
  };

  const PYTHON_SNIPPET = `import MetaTrader5 as mt5
import pandas as pd

def ema_crossover_signal(symbol="EURUSD", fast=12, slow=48, tf=mt5.TIMEFRAME_H1):
    rates = mt5.copy_rates_from_pos(symbol, tf, 0, slow + 50)
    df = pd.DataFrame(rates)
    df["ema_fast"] = df["close"].ewm(span=fast).mean()
    df["ema_slow"] = df["close"].ewm(span=slow).mean()

    if df["ema_fast"].iloc[-2] <= df["ema_slow"].iloc[-2] and df["ema_fast"].iloc[-1] > df["ema_slow"].iloc[-1]:
        return "BUY"
    if df["ema_fast"].iloc[-2] >= df["ema_slow"].iloc[-2] and df["ema_fast"].iloc[-1] < df["ema_slow"].iloc[-1]:
        return "SELL"
    return "HOLD"

def calc_lot_size(balance, risk_pct, sl_pips, pip_value=10.0):
    risk_usd = balance * (risk_pct / 100.0)
    return round(max(0.01, risk_usd / (sl_pips * pip_value)), 2)`;

  const PINE_SNIPPET = `//@version=5
strategy("TradeFlow FX — EMA Crossover", overlay=true, initial_capital=10000)

fastLen = input.int(12, "Fast EMA")
slowLen = input.int(48, "Slow EMA")
rrRatio = input.float(2.0, "Reward : Risk")

fastEma = ta.ema(close, fastLen)
slowEma = ta.ema(close, slowLen)

if ta.crossover(fastEma, slowEma)
    strategy.entry("Long", strategy.long, comment='{"action":"BUY","pair":"EURUSD"}')

if ta.crossunder(fastEma, slowEma)
    strategy.entry("Short", strategy.short, comment='{"action":"SELL","pair":"EURUSD"}')

plot(fastEma, color=color.new(#10b981, 0), title="Fast EMA")
plot(slowEma, color=color.new(#06b6d4, 0), title="Slow EMA")`;

  const pairEl = document.getElementById("pairSelect");
  const tfEl = document.getElementById("tfSelect");
  const fastEl = document.getElementById("fastEma");
  const slowEl = document.getElementById("slowEma");
  const riskEl = document.getElementById("riskPct");
  const rrEl = document.getElementById("rrRatio");
  const runBtn = document.getElementById("runBacktestBtn");
  const exportBtn = document.getElementById("exportLogBtn");
  const equitySvg = document.getElementById("equityChart");
  const eqTooltip = document.getElementById("eqTooltip");
  const tradeTbody = document.getElementById("tradeTbody");
  const curveMeta = document.getElementById("curveMeta");
  const outTabs = document.querySelectorAll(".out-tab");
  const outPanels = document.querySelectorAll(".out-panel");
  const copyCodeBtn = document.getElementById("copyCodeBtn");

  document.getElementById("pythonCode").textContent = PYTHON_SNIPPET;
  document.getElementById("pineCode").textContent = PINE_SNIPPET;

  let currentTrades = [];
  let currentTab = "log";

  // Deterministic seeded PRNG
  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const fmtMoney = (n) => (n < 0 ? "-$" : "$") + Math.abs(Math.round(n)).toLocaleString("en-US");

  function updateReadouts() {
    document.getElementById("fastEmaVal").textContent = fastEl.value;
    document.getElementById("slowEmaVal").textContent = slowEl.value;
    document.getElementById("riskPctVal").textContent = `${Number(riskEl.value).toFixed(1)}%`;
    document.getElementById("rrRatioVal").textContent = `1 : ${Number(rrEl.value).toFixed(1)}`;
  }

  function runBacktest() {
    updateReadouts();
    const pair = pairEl.value;
    const tf = tfEl.value;
    const fast = Number(fastEl.value);
    const slow = Number(slowEl.value);
    const riskPct = Number(riskEl.value);
    const rr = Number(rrEl.value);
    const meta = PAIR_META[pair];

    const seed = hashSeed(`${pair}|${tf}|${fast}|${slow}|${riskPct}|${rr}`);
    const rand = mulberry32(seed);

    // Slight realistic edge influenced by EMA separation and RR ratio
    const baseWinProb = Math.min(0.62, Math.max(0.36, 0.56 - (rr - 1.5) * 0.085 + (slow - fast > 20 ? 0.03 : -0.02)));

    let balance = START_EQUITY;
    let peak = START_EQUITY;
    let maxDD = 0;
    let grossProfit = 0;
    let grossLoss = 0;
    let wins = 0;
    const curve = [balance];
    const trades = [];

    for (let i = 1; i <= 32; i++) {
      const side = rand() > 0.48 ? "BUY" : "SELL";
      const isWin = rand() < baseWinProb;
      const riskAmt = balance * (riskPct / 100);
      const rMult = isWin ? rr : -1;
      const pnl = isWin ? riskAmt * rr : -riskAmt;
      balance += pnl;

      if (isWin) {
        wins++;
        grossProfit += pnl;
      } else {
        grossLoss += Math.abs(pnl);
      }

      if (balance > peak) peak = balance;
      const dd = ((peak - balance) / peak) * 100;
      if (dd > maxDD) maxDD = dd;

      const drift = (rand() - 0.5) * meta.step * 4;
      const entry = meta.base + drift;
      const move = meta.step * (isWin ? rr * 0.65 : -0.55) * (side === "BUY" ? 1 : -1);
      const exit = entry + move;

      trades.push({
        id: i,
        pair,
        side,
        entry: entry.toFixed(meta.digits),
        exit: exit.toFixed(meta.digits),
        rMult: isWin ? `+${rMult.toFixed(1)}R` : `-1.0R`,
        pnl,
        balance,
      });
      curve.push(balance);
    }

    currentTrades = trades;
    const netRetPct = ((balance - START_EQUITY) / START_EQUITY) * 100;
    const winRate = (wins / trades.length) * 100;
    const pf = grossLoss > 0 ? grossProfit / grossLoss : grossProfit > 0 ? 9.99 : 0;

    curveMeta.textContent = `${pair} · ${tf} · EMA ${fast} / ${slow}`;
    const retEl = document.getElementById("kpiReturn");
    retEl.textContent = `${netRetPct >= 0 ? "+" : ""}${netRetPct.toFixed(1)}%`;
    retEl.classList.toggle("emerald", netRetPct >= 0);
    retEl.classList.toggle("rose", netRetPct < 0);

    document.getElementById("kpiEquity").textContent = `Start $10,000 → ${fmtMoney(balance)}`;
    document.getElementById("kpiWinRate").textContent = `${winRate.toFixed(1)}%`;
    document.getElementById("kpiWinLoss").textContent = `${wins}W / ${trades.length - wins}L trades`;
    document.getElementById("kpiPF").textContent = pf.toFixed(2);
    document.getElementById("kpiDD").textContent = `-${maxDD.toFixed(1)}%`;

    renderEquityCurve(curve);
    renderTradeTable(trades);
  }

  function renderEquityCurve(points) {
    const W = 760;
    const H = 240;
    const padL = 56;
    const padR = 18;
    const padT = 18;
    const padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const minV = Math.min(START_EQUITY, ...points) * 0.985;
    const maxV = Math.max(START_EQUITY, ...points) * 1.015;
    const span = Math.max(100, maxV - minV);

    const xOf = (i) => padL + (i / (points.length - 1)) * plotW;
    const yOf = (v) => padT + plotH - ((v - minV) / span) * plotH;

    const coords = points.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`);
    const baseY = yOf(START_EQUITY).toFixed(1);
    const areaD = `M${xOf(0).toFixed(1)},${(padT + plotH).toFixed(1)} L${coords.join(" L")} L${xOf(points.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

    let grid = "";
    for (let i = 0; i <= 4; i++) {
      const y = padT + (plotH / 4) * i;
      const val = maxV - (span / 4) * i;
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.06)" />`;
      grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#64748b" font-size="10" font-family="JetBrains Mono, monospace">$${(val / 1000).toFixed(1)}k</text>`;
    }

    const nodes = points
      .map(
        (v, i) =>
          `<circle class="eq-node" cx="${xOf(i).toFixed(1)}" cy="${yOf(v).toFixed(1)}" r="5" fill="transparent" data-idx="${i}" data-bal="${Math.round(v)}" style="cursor:pointer" />`
      )
      .join("");

    const strokeColor = points[points.length - 1] >= START_EQUITY ? "#10b981" : "#f43f5e";

    equitySvg.innerHTML = `
      <defs>
        <linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.28" />
          <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0" />
        </linearGradient>
      </defs>
      ${grid}
      <line x1="${padL}" y1="${baseY}" x2="${W - padR}" y2="${baseY}" stroke="rgba(148,163,184,0.4)" stroke-dasharray="4 4" />
      <path d="${areaD}" fill="url(#eqGrad)" />
      <polyline id="eqLine" points="${coords.join(" ")}" fill="none" stroke="${strokeColor}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      ${nodes}
    `;

    // Smooth draw animation
    const line = document.getElementById("eqLine");
    if (line && typeof line.getTotalLength === "function") {
      const len = line.getTotalLength();
      line.style.strokeDasharray = `${len}`;
      line.style.strokeDashoffset = `${len}`;
      line.getBoundingClientRect();
      line.style.transition = "stroke-dashoffset 0.75s cubic-bezier(0.22, 1, 0.36, 1)";
      line.style.strokeDashoffset = "0";
    }

    equitySvg.querySelectorAll(".eq-node").forEach((c) => {
      c.addEventListener("mouseenter", () => {
        c.setAttribute("fill", strokeColor);
        const idx = Number(c.dataset.idx);
        eqTooltip.textContent = idx === 0 ? `Start: $10,000` : `After Trade #${idx}: ${fmtMoney(Number(c.dataset.bal))}`;
        eqTooltip.hidden = false;
      });
      c.addEventListener("mouseleave", () => {
        c.setAttribute("fill", "transparent");
        eqTooltip.hidden = true;
      });
    });
  }

  function renderTradeTable(trades) {
    tradeTbody.innerHTML = trades
      .map(
        (t) => `
      <tr>
        <td class="num">#${t.id}</td>
        <td><strong>${t.pair}</strong></td>
        <td class="${t.side === "BUY" ? "side-buy" : "side-sell"}">${t.side}</td>
        <td class="num">${t.entry}</td>
        <td class="num">${t.exit}</td>
        <td class="num ${t.pnl >= 0 ? "pnl-pos" : "pnl-neg"}">${t.rMult}</td>
        <td class="num ${t.pnl >= 0 ? "pnl-pos" : "pnl-neg"}">${t.pnl >= 0 ? "+" : ""}${fmtMoney(t.pnl)}</td>
        <td class="num">${fmtMoney(t.balance)}</td>
      </tr>
    `
      )
      .join("");
  }

  // Events
  [pairEl, tfEl, fastEl, slowEl, riskEl, rrEl].forEach((el) => {
    el.addEventListener("input", runBacktest);
    el.addEventListener("change", runBacktest);
  });
  runBtn.addEventListener("click", runBacktest);

  exportBtn.addEventListener("click", () => {
    const header = ["Trade#", "Pair", "Side", "Entry", "Exit", "R_Multiple", "PnL_USD", "Balance_USD"];
    const rows = currentTrades.map((t) => [t.id, t.pair, t.side, t.entry, t.exit, t.rMult, Math.round(t.pnl), Math.round(t.balance)]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tradeflow-fx-backtest.csv";
    a.click();
    URL.revokeObjectURL(url);
  });

  outTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentTab = tab.dataset.otab;
      outTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      outPanels.forEach((p) => p.classList.toggle("active", p.dataset.opanel === currentTab));
      copyCodeBtn.hidden = currentTab === "log";
    });
  });

  copyCodeBtn.addEventListener("click", async () => {
    const text = currentTab === "python" ? PYTHON_SNIPPET : PINE_SNIPPET;
    try {
      await navigator.clipboard.writeText(text);
      copyCodeBtn.textContent = "Copied!";
      setTimeout(() => { copyCodeBtn.textContent = "Copy Code"; }, 1600);
    } catch {
      copyCodeBtn.textContent = "Copy manually";
    }
  });

  runBacktest();
})();

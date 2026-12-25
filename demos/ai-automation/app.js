(() => {
  const PRESETS = {
    saas: [
      "Sarah Chen,  SARAH@FLOWSTACK.IO , FlowStack, Founder, Hiring automation engineer",
      "Marcus Reid, marcus@cloudmetrics.co, CloudMetrics, Head of Ops, Scaling HubSpot workflows",
      "Sarah Chen, sarah@flowstack.io, FlowStack, Founder, Duplicate form submission",
      "Elena Novak, elena@novaklabs.io, NovakLabs, CTO, Looking for AI lead triage",
      "David Park, david@tinyapps.dev, TinyApps, Solo Builder, Asked about pricing PDF",
      "Priya Nair,  PRIYA@REVOPSHQ.COM, RevOpsHQ, VP Revenue, Needs weekly Excel-to-Slack digest",
    ].join("\n"),
    ecom: [
      "Hannah Brooks, HANNAH@BRANDLIFT.CO, BrandLift, Agency Owner, Needs Shopify reporting bot",
      "Lucas Meyer, lucas@cartboost.de, CartBoost, Operations Lead, Manual CSV cleaning takes 8 hrs/wk",
      "Hannah Brooks, hannah@brandlift.co, BrandLift, Agency Owner, Duplicate webhook",
      "Sofia Rossi, sofia@studioverdi.it, StudioVerdi, Creative Director, Wants landing page refresh",
      "Noah Kim, noah@pixelcart.io, PixelCart, Growth Manager, Automating Meta Ads alerts",
    ].join("\n"),
  };

  const PYTHON_SNIPPET = `import pandas as pd
import requests

def run_lead_pipeline(input_csv: str, output_csv: str):
    # 1. Load & deduplicate messy leads
    df = pd.read_csv(input_csv, names=["name", "email", "company", "role", "signal"])
    df["email"] = df["email"].astype(str).str.strip().str.lower()
    df["name"] = df["name"].astype(str).str.strip()
    df = df.drop_duplicates(subset=["email"]).reset_index(drop=True)

    # 2. Score ICP fit & draft personalized outreach
    results = []
    for _, row in df.iterrows():
        score = score_lead_with_llm(row["role"], row["signal"])
        priority = "High" if score >= 85 else "Medium" if score >= 70 else "Low"
        draft = draft_outreach_email(row["name"], row["company"], row["signal"])
        results.append({**row.to_dict(), "icp_score": score, "priority": priority, "draft": draft})

    # 3. Export cleaned CSV & push high-priority leads to webhook
    out = pd.DataFrame(results).sort_values("icp_score", ascending=False)
    out.to_csv(output_csv, index=False)
    return out`;

  const N8N_SNIPPET = `{
  "name": "LeadPulse AI — Lead Enrichment & Outreach",
  "nodes": [
    { "id": "1", "name": "Webhook Trigger", "type": "n8n-nodes-base.webhook" },
    { "id": "2", "name": "Python Clean & Dedupe", "type": "n8n-nodes-base.code" },
    { "id": "3", "name": "AI ICP Scorer (LLM)", "type": "@n8n/n8n-nodes-langchain.chainLlm" },
    { "id": "4", "name": "Draft Outreach Email", "type": "@n8n/n8n-nodes-langchain.chainLlm" },
    { "id": "5", "name": "CRM & Slack Export", "type": "n8n-nodes-base.httpRequest" }
  ],
  "active": true
}`;

  const rawInput = document.getElementById("rawInput");
  const presetBtns = document.querySelectorAll(".preset-btn");
  const runBtn = document.getElementById("runPipelineBtn");
  const exportBtn = document.getElementById("exportCsvBtn");
  const runStatus = document.getElementById("runStatus");
  const consoleBox = document.getElementById("consoleBox");
  const leadsTbody = document.getElementById("leadsTbody");
  const draftViewer = document.getElementById("draftViewer");
  const draftTitle = document.getElementById("draftTitle");
  const draftBody = document.getElementById("draftBody");
  const closeDraftBtn = document.getElementById("closeDraftBtn");
  const outTabs = document.querySelectorAll(".out-tab");
  const outPanels = document.querySelectorAll(".out-panel");
  const copyCodeBtn = document.getElementById("copyCodeBtn");

  document.getElementById("pythonCode").textContent = PYTHON_SNIPPET;
  document.getElementById("n8nCode").textContent = N8N_SNIPPET;

  rawInput.value = PRESETS.saas;
  let enrichedLeads = [];
  let isRunning = false;

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.toggle("active", b === btn));
      rawInput.value = PRESETS[btn.dataset.preset];
      logLine(`Loaded preset: ${btn.textContent}`, "info");
    });
  });

  function logLine(text, cls = "") {
    const now = new Date().toLocaleTimeString([], { hour12: false });
    const div = document.createElement("div");
    div.className = `log-line ${cls}`;
    div.textContent = `[${now}] ${text}`;
    consoleBox.appendChild(div);
    consoleBox.scrollTop = consoleBox.scrollHeight;
  }

  function setNodeState(step, state, badgeText) {
    const node = document.querySelector(`.p-node[data-step="${step}"]`);
    if (!node) return;
    node.classList.remove("running", "done");
    if (state) node.classList.add(state);
    node.querySelector(".p-badge").textContent = badgeText;
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function computeScore(role, signal) {
    const text = `${role} ${signal}`.toLowerCase();
    let score = 62;
    if (/founder|owner|cto|vp|head/.test(text)) score += 16;
    if (/automation|workflow|ai|bot|hiring|hubspot|excel|csv|shopify/.test(text)) score += 15;
    if (/pdf|solo/.test(text)) score -= 8;
    return Math.min(98, Math.max(54, score));
  }

  function makeDraft(lead) {
    return [
      `Subject: Quick idea for ${lead.company}`,
      ``,
      `Hi ${lead.name.split(" ")[0]},`,
      ``,
      `Saw your note about "${lead.signal}" — teams in your stage usually save 6–10 hours/week by automating that flow with a lightweight Python + n8n pipeline.`,
      ``,
      `Happy to share a quick 2-minute walkthrough or prototype built around ${lead.company}'s stack. Open to taking a look this week?`,
      ``,
      `Best,`,
      `Amin Mohammadzadeh`,
    ].join("\n");
  }

  function renderTable() {
    leadsTbody.innerHTML = "";
    enrichedLeads.forEach((lead, idx) => {
      const tr = document.createElement("tr");
      const priClass = lead.priority === "High" ? "high" : lead.priority === "Medium" ? "med" : "low";
      tr.innerHTML = `
        <td><strong>${escapeHtml(lead.name)}</strong></td>
        <td class="email-mono">${escapeHtml(lead.email)}</td>
        <td>${escapeHtml(lead.company)} &middot; <span style="color:#94a3b8">${escapeHtml(lead.role)}</span></td>
        <td><strong>${lead.score}</strong>/100</td>
        <td><span class="pill-pri ${priClass}">${lead.priority}</span></td>
        <td><button type="button" class="draft-btn" data-draft-idx="${idx}">View Draft</button></td>
      `;
      leadsTbody.appendChild(tr);
    });

    leadsTbody.querySelectorAll("[data-draft-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lead = enrichedLeads[Number(btn.dataset.draftIdx)];
        draftTitle.textContent = `AI Outreach Draft — ${lead.name} (${lead.company})`;
        draftBody.textContent = lead.draft;
        draftViewer.hidden = false;
      });
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  async function runPipeline() {
    if (isRunning) return;
    isRunning = true;
    runBtn.disabled = true;
    exportBtn.disabled = true;
    draftViewer.hidden = true;
    consoleBox.innerHTML = "";
    for (let i = 1; i <= 5; i++) setNodeState(i, "", "Idle");

    runStatus.textContent = "Status: Running...";

    // Step 1: Ingest
    setNodeState(1, "running", "Running");
    const rawLines = rawInput.value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    logLine(`Node 01: Parsed ${rawLines.length} raw CSV rows.`, "info");
    await sleep(420);
    setNodeState(1, "done", "Done");

    // Step 2: Python dedupe & clean
    setNodeState(2, "running", "Running");
    const seen = new Set();
    const cleaned = [];
    let dupes = 0;
    rawLines.forEach((line) => {
      const parts = line.split(",").map((p) => p.trim());
      if (parts.length < 2) return;
      const email = (parts[1] || "").toLowerCase();
      if (!email || seen.has(email)) {
        dupes++;
        return;
      }
      seen.add(email);
      cleaned.push({
        name: parts[0] || "Unknown",
        email,
        company: parts[2] || "—",
        role: parts[3] || "—",
        signal: parts[4] || "Inbound inquiry",
      });
    });
    logLine(`Node 02: Normalized emails & removed ${dupes} duplicate row(s). ${cleaned.length} unique leads remain.`, "ok");
    await sleep(480);
    setNodeState(2, "done", "Done");

    // Step 3: AI ICP scoring
    setNodeState(3, "running", "Running");
    enrichedLeads = cleaned.map((lead) => {
      const score = computeScore(lead.role, lead.signal);
      const priority = score >= 85 ? "High" : score >= 70 ? "Medium" : "Low";
      return { ...lead, score, priority, draft: "" };
    }).sort((a, b) => b.score - a.score);
    const highCount = enrichedLeads.filter((l) => l.priority === "High").length;
    logLine(`Node 03: Scored ${enrichedLeads.length} leads (${highCount} High Priority).`, "info");
    await sleep(500);
    setNodeState(3, "done", "Done");

    // Step 4: Draft outreach
    setNodeState(4, "running", "Running");
    enrichedLeads.forEach((lead) => { lead.draft = makeDraft(lead); });
    logLine(`Node 04: Generated ${enrichedLeads.length} personalized outreach drafts.`, "ok");
    await sleep(460);
    setNodeState(4, "done", "Done");

    // Step 5: Export
    setNodeState(5, "running", "Running");
    renderTable();
    logLine(`Node 05: Pipeline complete! Ready for CRM webhook or CSV export.`, "ok");
    await sleep(320);
    setNodeState(5, "done", "Done");

    runStatus.textContent = `Status: Completed (${enrichedLeads.length} leads ready)`;
    runBtn.disabled = false;
    exportBtn.disabled = enrichedLeads.length === 0;
    isRunning = false;
  }

  runBtn.addEventListener("click", runPipeline);
  closeDraftBtn.addEventListener("click", () => { draftViewer.hidden = true; });

  // Export CSV
  exportBtn.addEventListener("click", () => {
    if (!enrichedLeads.length) return;
    const header = ["Name", "Email", "Company", "Role", "Signal", "ICP Score", "Priority"];
    const rows = enrichedLeads.map((l) => [l.name, l.email, l.company, l.role, l.signal, l.score, l.priority]);
    const csv = [header, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "leadpulse-enriched-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
    logLine("Downloaded leadpulse-enriched-leads.csv", "info");
  });

  // Output tabs
  let currentTab = "leads";
  outTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentTab = tab.dataset.otab;
      outTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      outPanels.forEach((p) => p.classList.toggle("active", p.dataset.opanel === currentTab));
      copyCodeBtn.hidden = currentTab === "leads";
    });
  });

  copyCodeBtn.addEventListener("click", async () => {
    const text = currentTab === "python" ? PYTHON_SNIPPET : N8N_SNIPPET;
    try {
      await navigator.clipboard.writeText(text);
      copyCodeBtn.textContent = "Copied!";
      setTimeout(() => { copyCodeBtn.textContent = "Copy Code"; }, 1600);
    } catch {
      copyCodeBtn.textContent = "Copy manually";
    }
  });
})();

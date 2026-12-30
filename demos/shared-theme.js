/* ==========================================================================
   FlowCraft Studio — Shared Theme, Backdrop & Full EN/FA Sync for All 4 Demos
   Shares localStorage keys (fc_accent, fc_lang) with the main portfolio site
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_LANG_KEY = "fc_lang";
  const STORAGE_ACCENT_KEY = "fc_accent";

  const THEMES = {
    emerald: { hex: "#25cd82", rgb: "37, 205, 130", en: "Emerald", fa: "زمردی" },
    cyan: { hex: "#2cc8e8", rgb: "44, 200, 232", en: "Cyan", fa: "فیروزه‌ای" },
    violet: { hex: "#8b5cff", rgb: "139, 92, 255", en: "Violet", fa: "بنفش" },
    amber: { hex: "#f08a3c", rgb: "240, 138, 60", en: "Amber", fa: "کهربایی" }
  };

  const DEMO_COPY = {
    en: {
      back: "← Back to FlowCraft Studio",
      footerBack: "Return to Portfolio",
      accentToast: "Theme accent updated to",
      notes: {
        saas: "Interactive Demo 1 · B2B SaaS Landing Page",
        ai: "Interactive Demo 2 · AI Automation & Python Pipeline",
        data: "Interactive Demo 3 · Excel / RevOps KPI Dashboard",
        fx: "Interactive Demo 4 · Algorithmic Trading & Backtesting"
      },
      selectors: {
        saas: [
          [".hero h1", "Stop losing hours to manual SaaS ops & spreadsheets."],
          [".hero .lead", "PulseFlow connects billing, CRM, support, and Slack into reliable automated pipelines—so lean teams scale faster without extra headcount."],
          [".hero .pill", "New · AI Workflow Engine v2.4"],
          [".hero-stats > div:nth-child(1) span", "Saved / week per team"],
          [".hero-stats > div:nth-child(2) span", "Workflow uptime SLA"],
          [".hero-stats > div:nth-child(3) span", "Average setup time"],
          [".nav-links a[href='#features']", "Features"],
          [".nav-links a[href='#roi']", "ROI Calculator"],
          [".nav-links a[href='#pricing']", "Pricing"],
          [".nav-cta .btn-primary", "Book a Demo"],
          [".hero-actions .btn-primary", "Start Free 14-Day Trial"],
          [".hero-actions .btn-ghost", "Calculate Your ROI"],
          ["#features .section-head .eyebrow", "Platform"],
          ["#features .section-head h2", "One calm workspace for every operational trigger"],
          ["#features .section-head p", "Switch tabs below to preview how PulseFlow handles routing, AI triage, and instant alerts."],
          [".ftab[data-ftab='builder']", "Workflow Builder"],
          [".ftab[data-ftab='triage']", "AI Triage"],
          [".ftab[data-ftab='alerts']", "Real-Time Alerts"],
          [".fpanel[data-fpanel='builder'] .fcopy h3", "Visual triggers with zero brittle glue code"],
          [".fpanel[data-fpanel='builder'] .fcopy p", "Connect Stripe, HubSpot, Notion, and Slack with built-in retries, conditional branching, and versioned snapshots."],
          [".fpanel[data-fpanel='builder'] .fcopy li:nth-child(1)", "Drag-free keyboard-friendly rule builder"],
          [".fpanel[data-fpanel='builder'] .fcopy li:nth-child(2)", "Automatic webhook retry & dead-letter queue"],
          [".fpanel[data-fpanel='builder'] .fcopy li:nth-child(3)", "One-click rollback for every workflow change"],
          ["#simWorkflowBtn", "▶ Simulate Event"],
          [".wf-row[data-wf-step='1'] strong", "Stripe: Invoice Paid ($1,200+)"],
          [".wf-row[data-wf-step='2'] strong", "Update HubSpot Deal → Closed Won"],
          [".wf-row[data-wf-step='3'] strong", "Post summary in #revenue-wins"],
          ["#wfResultBar", 'Click "Simulate Event" to watch a live invoice trigger flow through each node.'],
          [".fpanel[data-fpanel='triage'] .fcopy h3", "Classify tickets & leads in under 700ms"],
          [".fpanel[data-fpanel='triage'] .fcopy p", "Score urgency, detect churn signals, and route high-value accounts straight to your senior team before they wait."],
          [".fpanel[data-fpanel='triage'] .fcopy li:nth-child(1)", "Custom ICP & sentiment scoring prompts"],
          [".fpanel[data-fpanel='triage'] .fcopy li:nth-child(2)", "Auto-drafted reply suggestions in Slack"],
          [".fpanel[data-fpanel='triage'] .fcopy li:nth-child(3)", "Full audit log for every AI decision"],
          ["#simTriageBtn", "↻ Re-score Queue"],
          [".triage-item[data-triage-idx='0'] .triage-top strong", "Enterprise renewal question"],
          [".triage-item[data-triage-idx='1'] .triage-top strong", "API rate limit inquiry"],
          [".triage-item[data-triage-idx='2'] .triage-top strong", "Billing PDF download request"],
          [".fpanel[data-fpanel='alerts'] .fcopy h3", "Catch anomalies before customers notice"],
          [".fpanel[data-fpanel='alerts'] .fcopy p", "Get structured Slack or email digests whenever conversion drops, webhooks spike, or onboarding stalls."],
          [".fpanel[data-fpanel='alerts'] .fcopy li:nth-child(1)", "Smart thresholds that suppress alert fatigue"],
          [".fpanel[data-fpanel='alerts'] .fcopy li:nth-child(2)", "Daily morning executive KPI digest"],
          [".fpanel[data-fpanel='alerts'] .fcopy li:nth-child(3)", "Direct links to the affected customer record"],
          ["#simAlertBtn", "⚡ Trigger Test Alert"],
          [".sparkline-head span", "Webhook p95 Latency (live)"],
          ["#alertFeed .alert-box.warn strong", "Webhook Latency Spike"],
          ["#alertFeed .alert-box.warn span", "p95 rose to 1.8s on checkout-sync · Auto-retried 14/14 events"],
          ["#alertFeed .alert-box.ok strong", "Daily Digest Sent · 09:00 UTC"],
          ["#alertFeed .alert-box.ok span", "+12% trial activations, 0 failed renewals, 41 hrs automated"],
          ["#roi .section-head .eyebrow", "ROI Calculator"],
          ["#roi .section-head h2", "Estimate how much time & budget you save"],
          ["#roi .section-head p", "Adjust the sliders to model your team's weekly automation impact."],
          ["label[for='teamSize']", "Team Members"],
          ["label[for='hoursPerWeek']", "Manual Hours / Person / Week"],
          ["label[for='hourlyRate']", "Blended Hourly Cost"],
          { sel: ".roi-note", html: "Model assumes a conservative <strong>70%</strong> reduction in repetitive operational tasks." },
          [".roi-card.featured > span", "Estimated Annual Savings"],
          [".roi-card-row .roi-card:nth-child(1) > span", "Hours Saved / Month"],
          [".roi-card-row .roi-card:nth-child(2) > span", "Est. Payback Period"],
          [".roi-results .btn-primary", "Lock In Your Savings"],
          ["#pricing .section-head .eyebrow", "Pricing"],
          ["#pricing .section-head h2", "Simple, predictable plans"],
          [".bill-btn[data-billing='monthly']", "Monthly"],
          { sel: ".bill-btn[data-billing='annual']", firstText: "Annual " },
          [".save-badge", "Save 20%"],
          [".pop-badge", "Most Popular"],
          [".price-card:nth-child(1) h3", "Starter"],
          [".price-card:nth-child(1) .price-desc", "For solo founders automating core ops."],
          [".price-card:nth-child(1) li:nth-child(1)", "Up to 5,000 workflow runs/mo"],
          [".price-card:nth-child(1) li:nth-child(2)", "10 active automations"],
          [".price-card:nth-child(1) li:nth-child(3)", "Email & Slack alerts"],
          [".price-card:nth-child(1) button", "Choose Starter"],
          [".price-card:nth-child(2) h3", "Growth"],
          [".price-card:nth-child(2) .price-desc", "For scaling SaaS & agency teams."],
          [".price-card:nth-child(2) li:nth-child(1)", "Up to 50,000 workflow runs/mo"],
          [".price-card:nth-child(2) li:nth-child(2)", "Unlimited automations"],
          [".price-card:nth-child(2) li:nth-child(3)", "AI Triage & priority webhooks"],
          [".price-card:nth-child(2) li:nth-child(4)", "Dedicated onboarding session"],
          [".price-card:nth-child(2) button", "Start Free Trial"],
          [".price-card:nth-child(3) h3", "Scale"],
          [".price-card:nth-child(3) .price-desc", "For high-volume multi-region ops."],
          [".price-card:nth-child(3) li:nth-child(1)", "250,000+ workflow runs/mo"],
          [".price-card:nth-child(3) li:nth-child(2)", "SSO, audit logs & SLA"],
          [".price-card:nth-child(3) li:nth-child(3)", "Custom Python webhook nodes"],
          [".price-card:nth-child(3) button", "Contact Sales"],
          [".footer-inner > span", "PulseFlow — Interactive SaaS Demo built by FlowCraft Studio"],
          ["#modalTitle", "Book a 15-min PulseFlow Walkthrough"],
          ["#modalFormWrap > p", "Demo mode: submit the form to preview the interactive confirmation state."],
          ["label[for='leadName']", "Full Name"],
          { sel: "#leadName", placeholder: "Jamie Carter" },
          ["label[for='leadEmail']", "Work Email"],
          { sel: "#leadEmail", placeholder: "jamie@acme.io" },
          ["label[for='leadCompany']", "Company"],
          { sel: "#leadCompany", placeholder: "Acme SaaS" },
          ["#bookForm button[type='submit']", "Confirm Walkthrough"],
          ["#modalSuccess h3", "Walkthrough Requested!"],
          ["#successMsg", "We'll send a calendar invite shortly."],
          ["#doneModalBtn", "Back to Demo"]
        ],
        ai: [
          [".intro h1", "Turn messy raw leads into scored, outreach-ready records."],
          [".intro p", "Pick a sample dataset (or edit the CSV lines below), then click Run Pipeline to watch the 5-node Python + n8n + LLM workflow execute step by step."],
          ["#exportCsvBtn", "Export Cleaned CSV"],
          ["#runPipelineBtn", "▶ Run Pipeline"],
          ["main > section:nth-of-type(2) .panel-head h2", "1. Raw Input Dataset"],
          [".preset-btn[data-preset='saas']", "B2B SaaS Founders"],
          [".preset-btn[data-preset='ecom']", "E-Commerce Agencies"],
          { sel: ".hint", html: "Format: <code>Name, Email, Company, Role, Signal</code> (duplicates, uppercase emails, and whitespace are automatically cleaned by Node 02)." },
          ["main > section:nth-of-type(3) .panel-head h2", "2. Live 5-Node Workflow"],
          ["#runStatus", "Status: Ready"],
          [".p-node[data-step='1'] h3", "Ingest & Parse"],
          [".p-node[data-step='1'] p", "Read CSV rows & validate column schema."],
          [".p-node[data-step='2'] h3", "Python Dedupe"],
          [".p-node[data-step='2'] p", "Lowercase emails, trim spaces, drop dupes."],
          [".p-node[data-step='3'] h3", "AI ICP Scoring"],
          [".p-node[data-step='3'] p", "Score buyer intent & assign priority tier."],
          [".p-node[data-step='4'] h3", "Outreach Draft"],
          [".p-node[data-step='4'] p", "Generate tailored cold email per lead."],
          [".p-node[data-step='5'] h3", "CRM Export"],
          [".p-node[data-step='5'] p", "Prepare webhook payload & CSV download."],
          [".out-tab[data-otab='leads']", "Enriched Leads Table"],
          [".out-tab[data-otab='python']", "Python Script"],
          [".out-tab[data-otab='n8n']", "n8n Workflow JSON"],
          ["#copyCodeBtn", "Copy Code"],
          ["thead th:nth-child(1)", "Lead"],
          ["thead th:nth-child(2)", "Cleaned Email"],
          ["thead th:nth-child(3)", "Company & Role"],
          ["thead th:nth-child(4)", "ICP Score"],
          ["thead th:nth-child(5)", "Priority"],
          ["thead th:nth-child(6)", "AI Draft"],
          [".empty-cell", "Run the pipeline to inspect enriched leads and AI-drafted emails."],
          ["#draftTitle", "AI-Drafted Email Preview"],
          ["#closeDraftBtn", "Close"],
          [".footer-inner > span", "LeadPulse AI — Interactive Automation Demo by FlowCraft Studio"]
        ],
        data: [
          ["#resetFiltersBtn", "Reset Filters"],
          ["#exportCsvBtn", "Export Filtered CSV"],
          ["label[for='quarterFilter']", "Quarter"],
          ["#quarterFilter option[value='all']", "All Year (2026)"],
          ["#quarterFilter option[value='Q1']", "Q1 (Jan–Mar)"],
          ["#quarterFilter option[value='Q2']", "Q2 (Apr–Jun)"],
          ["#quarterFilter option[value='Q3']", "Q3 (Jul–Sep)"],
          ["#quarterFilter option[value='Q4']", "Q4 (Oct–Dec)"],
          ["label[for='regionFilter']", "Region"],
          ["#regionFilter option[value='all']", "All Regions"],
          ["#regionFilter option[value='North America']", "North America"],
          ["#regionFilter option[value='Europe']", "Europe"],
          ["#regionFilter option[value='APAC']", "APAC"],
          ["label[for='channelFilter']", "Channel"],
          ["#channelFilter option[value='all']", "All Channels"],
          ["#channelFilter option[value='Organic']", "Organic"],
          ["#channelFilter option[value='Paid Ads']", "Paid Ads"],
          ["#channelFilter option[value='Outbound']", "Outbound"],
          ["#channelFilter option[value='Partners']", "Partners"],
          [".kpi-card:nth-child(1) .kpi-label", "Total Revenue"],
          ["#kpiRevDelta", "+18.4% vs target"],
          [".kpi-card:nth-child(2) .kpi-label", "Net Profit Margin"],
          ["#kpiMarginDelta", "Healthy margin"],
          [".kpi-card:nth-child(3) .kpi-label", "Conversion Rate"],
          ["#kpiConvDelta", "Weighted avg"],
          [".kpi-card:nth-child(4) .kpi-label", "Avg Deal Size"],
          [".chart-panel .panel-head h2", "Monthly Revenue & Profit Trend"],
          { sel: ".legend span:nth-child(1)", html: '<i class="swatch rev"></i>Revenue' },
          { sel: ".legend span:nth-child(2)", html: '<i class="swatch prof"></i>Profit' },
          [".charts-grid > article:nth-child(2) .panel-head h2", "Revenue by Channel"],
          [".charts-grid > article:nth-child(2) .panel-note", "Share of filtered total"],
          ["main > section:last-of-type .panel-head h2", "Closed Deals Ledger"],
          { sel: "#searchInput", placeholder: "Search client, region, or channel..." },
          ["thead th:nth-child(1)", "Client"],
          ["thead th:nth-child(2)", "Quarter"],
          ["thead th:nth-child(3)", "Region"],
          ["thead th:nth-child(4)", "Channel"],
          { sel: ".sort-btn[data-sort='revenue']", firstText: "Revenue " },
          { sel: ".sort-btn[data-sort='margin']", firstText: "Margin " },
          { sel: ".sort-btn[data-sort='date']", firstText: "Close Date " },
          [".footer-inner > span", "MetricGrid — Interactive RevOps Dashboard Demo by FlowCraft Studio"]
        ],
        fx: [
          [".disclaimer-pill", "Strategy Backtesting Simulator · Demo Data Only (Not Financial Advice)"],
          [".intro h1", "Test EMA crossover & position-sizing logic before deploying live."],
          [".intro p", "Adjust pair, timeframe, moving averages, and risk parameters below to simulate an automated MetaTrader 5 / TradingView webhook strategy across 32 sample trades."],
          ["#exportLogBtn", "Export Trade Log CSV"],
          ["#runBacktestBtn", "▶ Run Backtest"],
          ["label[for='pairSelect']", "Instrument"],
          ["label[for='tfSelect']", "Timeframe"],
          ["label[for='fastEma']", "Fast EMA"],
          ["label[for='slowEma']", "Slow EMA"],
          ["label[for='riskPct']", "Risk / Trade"],
          ["label[for='rrRatio']", "Reward : Risk"],
          [".kpi-card:nth-child(1) .kpi-label", "Net Return & Final Equity"],
          [".kpi-card:nth-child(2) .kpi-label", "Win Rate"],
          [".kpi-card:nth-child(3) .kpi-label", "Profit Factor"],
          [".kpi-card:nth-child(3) .kpi-sub", "Gross Profit / Gross Loss"],
          [".kpi-card:nth-child(4) .kpi-label", "Max Drawdown"],
          [".kpi-card:nth-child(4) .kpi-sub", "Peak-to-trough equity dip"],
          ["main > section:nth-of-type(4) .panel-head h2", "Simulated Equity Curve (Start: $10,000)"],
          [".out-tab[data-otab='log']", "Simulated Trade Log"],
          [".out-tab[data-otab='python']", "Python (MT5) Bot"],
          [".out-tab[data-otab='pine']", "Pine Script v5"],
          ["#copyCodeBtn", "Copy Code"],
          ["thead th:nth-child(1)", "#"],
          ["thead th:nth-child(2)", "Pair"],
          ["thead th:nth-child(3)", "Side"],
          ["thead th:nth-child(4)", "Entry"],
          ["thead th:nth-child(5)", "Exit"],
          ["thead th:nth-child(6)", "R Multiple"],
          ["thead th:nth-child(7)", "P&L (USD)"],
          ["thead th:nth-child(8)", "Balance"],
          [".cta-eyebrow", "Custom Trading Automation"],
          [".cta-head h2", "Automate your own strategy — or deploy our in-house setups"],
          [".cta-opt:nth-child(1) .cta-badge", "Option 01"],
          [".cta-opt:nth-child(1) h3", "Your Strategy, Automated"],
          { sel: ".cta-opt:nth-child(1) p", html: "Send us your entry/exit rules, indicators, or TradingView alerts. We build a clean, production-ready bot for <strong>MT4/MT5 (MQL4/MQL5), Python, or TradingView webhooks</strong> with custom lot sizing, drawdown guardrails, and Telegram notifications." },
          [".cta-opt:nth-child(2) .cta-badge", "Option 02"],
          [".cta-opt:nth-child(2) h3", "Our Tested In-House Strategies"],
          { sel: ".cta-opt:nth-child(2) p", html: "Don't have a codified system yet? Start with <strong>FlowCraft Studio's in-house algorithmic strategies</strong>, tailored to your preferred pairs, broker, and risk tolerance — delivered with clear setup documentation." },
          { sel: ".cta-footer a", firstText: "Request a Custom Bot →", href: "../../index.html#contact" },
          [".cta-note", "Replies within 4 hours · Fixed-scope USD / USDT milestones"],
          [".footer-inner > span", "TradeFlow FX — Algorithmic Backtesting Demo by FlowCraft Studio"]
        ]
      }
    },
    fa: {
      back: "→ بازگشت به استودیو FlowCraft",
      footerBack: "بازگشت به پورتفولیو",
      accentToast: "رنگ تم تغییر کرد به",
      notes: {
        saas: "دموی تعاملی ۱ · لندینگ‌پیج SaaS",
        ai: "دموی تعاملی ۲ · اتوماسیون هوش مصنوعی و پایتون",
        data: "دموی تعاملی ۳ · داشبورد تحلیلی داده و اکسل",
        fx: "دموی تعاملی ۴ · ربات معاملاتی و بک‌تست"
      },
      selectors: {
        saas: [
          [".hero h1", "زمانت را برای کارهای دستی SaaS و اکسل‌های شلوغ هدر نده."],
          [".hero .lead", "PulseFlow پرداخت، CRM، پشتیبانی و Slack را به یک پایپ‌لاین خودکار و مطمئن متصل می‌کند تا تیم‌های چابک سریع‌تر رشد کنند."],
          [".hero .pill", "جدید · موتور ورکفلو هوش مصنوعی نسخه ۲.۴"],
          [".hero-stats > div:nth-child(1) span", "صرفه‌جویی هفتگی هر تیم"],
          [".hero-stats > div:nth-child(2) span", "آپتایم تضمین‌شده ورکفلو"],
          [".hero-stats > div:nth-child(3) span", "میانگین زمان راه‌اندازی"],
          [".nav-links a[href='#features']", "امکانات"],
          [".nav-links a[href='#roi']", "ماشین‌حساب ROI"],
          [".nav-links a[href='#pricing']", "قیمت‌گذاری"],
          [".nav-cta .btn-primary", "رزرو دمو"],
          [".hero-actions .btn-primary", "شروع تست ۱۴ روزه رایگان"],
          [".hero-actions .btn-ghost", "محاسبه بازگشت سرمایه"],
          ["#features .section-head .eyebrow", "پلتفرم"],
          ["#features .section-head h2", "یک فضای کاری یکپارچه برای تمام تریگرهای عملیاتی"],
          ["#features .section-head p", "روی تب‌های زیر بزنید تا نحوه مسیریابی، تریاژ هوش مصنوعی و هشدار لحظه‌ای را ببینید."],
          [".ftab[data-ftab='builder']", "سازنده ورکفلو"],
          [".ftab[data-ftab='triage']", "تریاژ هوش مصنوعی"],
          [".ftab[data-ftab='alerts']", "هشدار لحظه‌ای"],
          [".fpanel[data-fpanel='builder'] .fcopy h3", "تریگرهای بصری بدون کدنویسی شکننده"],
          [".fpanel[data-fpanel='builder'] .fcopy p", "اتصال Stripe، HubSpot، Notion و Slack همراه با تلاش مجدد خودکار، شرط‌گذاری و نسخه‌بندی دقیق."],
          [".fpanel[data-fpanel='builder'] .fcopy li:nth-child(1)", "ساخت سریع قوانین با کیبورد و بدون پیچیدگی"],
          [".fpanel[data-fpanel='builder'] .fcopy li:nth-child(2)", "ارسال مجدد خودکار وب‌هوک در صورت خطا"],
          [".fpanel[data-fpanel='builder'] .fcopy li:nth-child(3)", "بازگشت با یک کلیک به نسخه قبلی هر ورکفلو"],
          ["#simWorkflowBtn", "▶ شبیه‌سازی رویداد"],
          [".wf-row[data-wf-step='1'] strong", "Stripe: پرداخت فاکتور (+$1,200)"],
          [".wf-row[data-wf-step='2'] strong", "به‌روزرسانی معامله در HubSpot ← موفق"],
          [".wf-row[data-wf-step='3'] strong", "ارسال خلاصه در کانال #revenue-wins"],
          ["#wfResultBar", "روی «شبیه‌سازی رویداد» کلیک کنید تا جریان زنده یک فاکتور را در هر مرحله ببینید."],
          [".fpanel[data-fpanel='triage'] .fcopy h3", "دسته‌بندی تیکت‌ها و لیدها زیر ۷۰۰ میلی‌ثانیه"],
          [".fpanel[data-fpanel='triage'] .fcopy p", "اولویت را امتیازدهی کنید، سیگنال ریزش مشتری را شناسایی کنید و حساب‌های مهم را مستقیم به تیم ارشد بفرستید."],
          [".fpanel[data-fpanel='triage'] .fcopy li:nth-child(1)", "پرامپت‌های اختصاصی امتیازدهی و تحلیل لحن"],
          [".fpanel[data-fpanel='triage'] .fcopy li:nth-child(2)", "پیش‌نویس خودکار پاسخ پیشنهادی در Slack"],
          [".fpanel[data-fpanel='triage'] .fcopy li:nth-child(3)", "گزارش کامل ممیزی برای هر تصمیم هوش مصنوعی"],
          ["#simTriageBtn", "↻ امتیازدهی مجدد صف"],
          [".triage-item[data-triage-idx='0'] .triage-top strong", "سوال تمدید قرارداد سازمانی"],
          [".triage-item[data-triage-idx='1'] .triage-top strong", "سوال درباره محدودیت نرخ API"],
          [".triage-item[data-triage-idx='2'] .triage-top strong", "درخواست دانلود PDF صورت‌حساب"],
          [".fpanel[data-fpanel='alerts'] .fcopy h3", "کشف ناهنجاری‌ها قبل از اینکه مشتری متوجه شود"],
          [".fpanel[data-fpanel='alerts'] .fcopy p", "دریافت گزارش ساختاریافته در Slack یا ایمیل هنگام افت نرخ تبدیل، جهش تاخیر وب‌هوک یا توقف آنبوردینگ."],
          [".fpanel[data-fpanel='alerts'] .fcopy li:nth-child(1)", "آستانه‌های هوشمند برای جلوگیری از هشدارهای اضافی"],
          [".fpanel[data-fpanel='alerts'] .fcopy li:nth-child(2)", "خلاصه مدیریتی صبحگاهی شاخص‌های کلیدی (KPI)"],
          [".fpanel[data-fpanel='alerts'] .fcopy li:nth-child(3)", "لینک مستقیم به پرونده مشتری تحت تاثیر"],
          ["#simAlertBtn", "⚡ ارسال هشدار آزمایشی"],
          [".sparkline-head span", "تاخیر زنده وب‌هوک (p95)"],
          ["#alertFeed .alert-box.warn strong", "جهش تاخیر در وب‌هوک"],
          ["#alertFeed .alert-box.warn span", "تاخیر p95 به ۱.۸ ثانیه رسید · ارسال مجدد ۱۴/۱۴ رویداد انجام شد"],
          ["#alertFeed .alert-box.ok strong", "گزارش روزانه ارسال شد · 09:00 UTC"],
          ["#alertFeed .alert-box.ok span", "۱۲٪+ فعال‌سازی تست، ۰ تمدید ناموفق، ۴۱ ساعت اتوماسیون"],
          ["#roi .section-head .eyebrow", "ماشین‌حساب ROI"],
          ["#roi .section-head h2", "محاسبه میزان صرفه‌جویی زمان و بودجه"],
          ["#roi .section-head p", "اسلایدرها را تنظیم کنید تا اثر هفتگی اتوماسیون روی تیم خود را ببینید."],
          ["label[for='teamSize']", "تعداد اعضای تیم"],
          ["label[for='hoursPerWeek']", "ساعت کار دستی هر نفر در هفته"],
          ["label[for='hourlyRate']", "هزینه میانگین هر ساعت کاری"],
          { sel: ".roi-note", html: "این مدل یک کاهش محافظه‌کارانه <strong>۷۰ درصدی</strong> در کارهای تکراری را فرض می‌کند." },
          [".roi-card.featured > span", "برآورد صرفه‌جویی سالانه"],
          [".roi-card-row .roi-card:nth-child(1) > span", "ساعت صرفه‌جویی در ماه"],
          [".roi-card-row .roi-card:nth-child(2) > span", "دوره بازگشت سرمایه"],
          [".roi-results .btn-primary", "ثبت و شروع صرفه‌جویی"],
          ["#pricing .section-head .eyebrow", "قیمت‌گذاری"],
          ["#pricing .section-head h2", "پلن‌های ساده و قابل پیش‌بینی"],
          [".bill-btn[data-billing='monthly']", "ماهانه"],
          { sel: ".bill-btn[data-billing='annual']", firstText: "سالانه " },
          [".save-badge", "۲۰٪ تخفیف"],
          [".pop-badge", "محبوب‌ترین"],
          [".price-card:nth-child(1) h3", "استارتر"],
          [".price-card:nth-child(1) .price-desc", "مناسب بنیان‌گذاران مستقل برای اتوماسیون پایه."],
          [".price-card:nth-child(1) li:nth-child(1)", "تا ۵,۰۰۰ اجرای ورکفلو در ماه"],
          [".price-card:nth-child(1) li:nth-child(2)", "۱۰ اتوماسیون فعال"],
          [".price-card:nth-child(1) li:nth-child(3)", "هشدارهای ایمیل و Slack"],
          [".price-card:nth-child(1) button", "انتخاب استارتر"],
          [".price-card:nth-child(2) h3", "رشد (Growth)"],
          [".price-card:nth-child(2) .price-desc", "مناسب تیم‌های SaaS و آژانس‌های در حال رشد."],
          [".price-card:nth-child(2) li:nth-child(1)", "تا ۵۰,۰۰۰ اجرای ورکفلو در ماه"],
          [".price-card:nth-child(2) li:nth-child(2)", "تعداد نامحدود اتوماسیون"],
          [".price-card:nth-child(2) li:nth-child(3)", "تریاژ هوش مصنوعی و وب‌هوک اولویت‌دار"],
          [".price-card:nth-child(2) li:nth-child(4)", "جلسه اختصاصی راه‌اندازی"],
          [".price-card:nth-child(2) button", "شروع تست رایگان"],
          [".price-card:nth-child(3) h3", "سازمانی (Scale)"],
          [".price-card:nth-child(3) .price-desc", "مناسب عملیات پرترافیک چندمنطقه‌ای."],
          [".price-card:nth-child(3) li:nth-child(1)", "بیش از ۲۵۰,۰۰۰ اجرای ورکفلو در ماه"],
          [".price-card:nth-child(3) li:nth-child(2)", "SSO، لاگ ممیزی و SLA اختصاصی"],
          [".price-card:nth-child(3) li:nth-child(3)", "نودهای اختصاصی وب‌هوک با پایتون"],
          [".price-card:nth-child(3) button", "تماس با بخش فروش"],
          [".footer-inner > span", "PulseFlow — دموی تعاملی SaaS ساخته‌شده توسط استودیو FlowCraft"],
          ["#modalTitle", "رزرو جلسه ۱۵ دقیقه‌ای معرفی PulseFlow"],
          ["#modalFormWrap > p", "حالت نمایشی: فرم را ثبت کنید تا پیام تایید تعاملی نمایش داده شود."],
          ["label[for='leadName']", "نام و نام خانوادگی"],
          { sel: "#leadName", placeholder: "مثلاً علی رضایی" },
          ["label[for='leadEmail']", "ایمیل کاری"],
          { sel: "#leadEmail", placeholder: "ali@company.com" },
          ["label[for='leadCompany']", "نام شرکت"],
          { sel: "#leadCompany", placeholder: "نام شرکت یا تیم" },
          ["#bookForm button[type='submit']", "تایید رزرو جلسه"],
          ["#modalSuccess h3", "درخواست جلسه ثبت شد!"],
          ["#successMsg", "دعوت‌نامه تقویم به‌زودی برایتان ارسال می‌شود."],
          ["#doneModalBtn", "بازگشت به دمو"]
        ],
        ai: [
          [".intro h1", "لیدهای خام و نامرتب را به رکوردهای امتیازدهی‌شده و آماده ارسال تبدیل کن."],
          [".intro p", "یک دیتاست نمونه انتخاب کنید (یا خطوط CSV پایین را ویرایش کنید) و روی اجرای پایپ‌لاین بزنید تا اجرای ۵ مرحله‌ای پایتون + n8n + LLM را ببینید."],
          ["#exportCsvBtn", "خروجی CSV پاکسازی‌شده"],
          ["#runPipelineBtn", "▶ اجرای پایپ‌لاین"],
          ["main > section:nth-of-type(2) .panel-head h2", "۱. دیتاست ورودی خام"],
          [".preset-btn[data-preset='saas']", "بنیان‌گذاران SaaS"],
          [".preset-btn[data-preset='ecom']", "آژانس‌های فروشگاهی"],
          { sel: ".hint", html: "فرمت: <code>Name, Email, Company, Role, Signal</code> (موارد تکراری، حروف بزرگ ایمیل و فاصله‌های اضافی در مرحله ۰۲ خودکار پاکسازی می‌شوند)." },
          ["main > section:nth-of-type(3) .panel-head h2", "۲. ورکفلو زنده ۵ مرحله‌ای"],
          ["#runStatus", "وضعیت: آماده"],
          [".p-node[data-step='1'] h3", "دریافت و پارس داده"],
          [".p-node[data-step='1'] p", "خواندن ردیف‌های CSV و اعتبارسنجی ستون‌ها."],
          [".p-node[data-step='2'] h3", "حذف تکراری با پایتون"],
          [".p-node[data-step='2'] p", "یکسان‌سازی ایمیل، حذف فاصله و موارد تکراری."],
          [".p-node[data-step='3'] h3", "امتیازدهی هوش مصنوعی"],
          [".p-node[data-step='3'] p", "محاسبه قصد خرید و تعیین سطح اولویت لید."],
          [".p-node[data-step='4'] h3", "پیش‌نویس ایمیل"],
          [".p-node[data-step='4'] p", "تولید متن ایمیل شخصی‌سازی‌شده برای هر لید."],
          [".p-node[data-step='5'] h3", "خروجی CRM و CSV"],
          [".p-node[data-step='5'] p", "آماده‌سازی پیلود وب‌هوک و فایل دانلود CSV."],
          [".out-tab[data-otab='leads']", "جدول لیدهای غنی‌شده"],
          [".out-tab[data-otab='python']", "اسکریپت پایتون"],
          [".out-tab[data-otab='n8n']", "کد JSON ورکفلو n8n"],
          ["#copyCodeBtn", "کپی کد"],
          ["thead th:nth-child(1)", "نام لید"],
          ["thead th:nth-child(2)", "ایمیل پاکسازی‌شده"],
          ["thead th:nth-child(3)", "شرکت و سمت"],
          ["thead th:nth-child(4)", "امتیاز ICP"],
          ["thead th:nth-child(5)", "اولویت"],
          ["thead th:nth-child(6)", "پیش‌نویس ایمیل"],
          [".empty-cell", "پایپ‌لاین را اجرا کنید تا لیدهای پاکسازی‌شده و پیش‌نویس ایمیل‌ها نمایش داده شوند."],
          ["#draftTitle", "پیش‌نمایش ایمیل ساخته‌شده با هوش مصنوعی"],
          ["#closeDraftBtn", "بستن"],
          [".footer-inner > span", "LeadPulse AI — دموی تعاملی اتوماسیون ساخته‌شده توسط استودیو FlowCraft"]
        ],
        data: [
          ["#resetFiltersBtn", "پاک کردن فیلترها"],
          ["#exportCsvBtn", "خروجی CSV فیلترشده"],
          ["label[for='quarterFilter']", "فصل"],
          ["#quarterFilter option[value='all']", "کل سال (۲۰۲۶)"],
          ["#quarterFilter option[value='Q1']", "فصل ۱ (ژانویه تا مارس)"],
          ["#quarterFilter option[value='Q2']", "فصل ۲ (آوریل تا ژوئن)"],
          ["#quarterFilter option[value='Q3']", "فصل ۳ (ژوئیه تا سپتامبر)"],
          ["#quarterFilter option[value='Q4']", "فصل ۴ (اکتبر تا دسامبر)"],
          ["label[for='regionFilter']", "منطقه"],
          ["#regionFilter option[value='all']", "همه مناطق"],
          ["#regionFilter option[value='North America']", "آمریکای شمالی"],
          ["#regionFilter option[value='Europe']", "اروپا"],
          ["#regionFilter option[value='APAC']", "آسیا و اقیانوسیه"],
          ["label[for='channelFilter']", "کانال جذب"],
          ["#channelFilter option[value='all']", "همه کانال‌ها"],
          ["#channelFilter option[value='Organic']", "ارگانیک"],
          ["#channelFilter option[value='Paid Ads']", "تبلیغات پولی"],
          ["#channelFilter option[value='Outbound']", "فروش مستقیم (Outbound)"],
          ["#channelFilter option[value='Partners']", "همکاران تجاری"],
          [".kpi-card:nth-child(1) .kpi-label", "کل درآمد"],
          ["#kpiRevDelta", "۱۸.۴٪+ نسبت به هدف"],
          [".kpi-card:nth-child(2) .kpi-label", "حاشیه سود خالص"],
          ["#kpiMarginDelta", "حاشیه سود سالم"],
          [".kpi-card:nth-child(3) .kpi-label", "نرخ تبدیل"],
          ["#kpiConvDelta", "میانگین وزنی"],
          [".kpi-card:nth-child(4) .kpi-label", "میانگین ارزش معامله"],
          [".chart-panel .panel-head h2", "روند ماهانه درآمد و سود"],
          { sel: ".legend span:nth-child(1)", html: '<i class="swatch rev"></i>درآمد' },
          { sel: ".legend span:nth-child(2)", html: '<i class="swatch prof"></i>سود' },
          [".charts-grid > article:nth-child(2) .panel-head h2", "درآمد به تفکیک کانال"],
          [".charts-grid > article:nth-child(2) .panel-note", "سهم از کل فیلترشده"],
          ["main > section:last-of-type .panel-head h2", "دفتر معاملات بسته‌شده"],
          { sel: "#searchInput", placeholder: "جستجوی مشتری، منطقه یا کانال..." },
          ["thead th:nth-child(1)", "مشتری"],
          ["thead th:nth-child(2)", "فصل"],
          ["thead th:nth-child(3)", "منطقه"],
          ["thead th:nth-child(4)", "کانال"],
          { sel: ".sort-btn[data-sort='revenue']", firstText: "درآمد " },
          { sel: ".sort-btn[data-sort='margin']", firstText: "حاشیه سود " },
          { sel: ".sort-btn[data-sort='date']", firstText: "تاریخ بسته‌شدن " },
          [".footer-inner > span", "MetricGrid — دموی تعاملی داشبورد مدیریتی ساخته‌شده توسط استودیو FlowCraft"]
        ],
        fx: [
          [".disclaimer-pill", "شبیه‌ساز بک‌تست استراتژی · فقط داده نمایشی (پیشنهاد مالی نیست)"],
          [".intro h1", "منطق تقاطع EMA و مدیریت ریسک را قبل از اجرای واقعی تست کن."],
          [".intro p", "جفت‌ارز، تایم‌فریم، میانگین‌های متحرک و ریسک هر معامله را تنظیم کنید تا استراتژی خودکار MT5 و TradingView روی ۳۲ معامله نمونه شبیه‌سازی شود."],
          ["#exportLogBtn", "خروجی CSV تاریخچه معاملات"],
          ["#runBacktestBtn", "▶ اجرای بک‌تست"],
          ["label[for='pairSelect']", "نماد معاملاتی"],
          ["label[for='tfSelect']", "تایم‌فریم"],
          ["label[for='fastEma']", "EMA سریع"],
          ["label[for='slowEma']", "EMA کند"],
          ["label[for='riskPct']", "ریسک هر معامله"],
          ["label[for='rrRatio']", "نسبت ریوارد به ریسک"],
          [".kpi-card:nth-child(1) .kpi-label", "بازده خالص و موجودی نهایی"],
          [".kpi-card:nth-child(2) .kpi-label", "نرخ برد (Win Rate)"],
          [".kpi-card:nth-child(3) .kpi-label", "ضریب سود (Profit Factor)"],
          [".kpi-card:nth-child(3) .kpi-sub", "سود ناخالص تقسیم بر ضرر ناخالص"],
          [".kpi-card:nth-child(4) .kpi-label", "حداکثر افت سرمایه"],
          [".kpi-card:nth-child(4) .kpi-sub", "بیشترین افت از سقف تا کف سرمایه"],
          ["main > section:nth-of-type(4) .panel-head h2", "منحنی شبیه‌سازی‌شده سرمایه (شروع: $10,000)"],
          [".out-tab[data-otab='log']", "تاریخچه معاملات شبیه‌سازی‌شده"],
          [".out-tab[data-otab='python']", "ربات پایتون (MT5)"],
          [".out-tab[data-otab='pine']", "اسکریپت TradingView (Pine v5)"],
          ["#copyCodeBtn", "کپی کد"],
          ["thead th:nth-child(1)", "#"],
          ["thead th:nth-child(2)", "نماد"],
          ["thead th:nth-child(3)", "جهت"],
          ["thead th:nth-child(4)", "ورود"],
          ["thead th:nth-child(5)", "خروج"],
          ["thead th:nth-child(6)", "ضریب R"],
          ["thead th:nth-child(7)", "سود/زیان (USD)"],
          ["thead th:nth-child(8)", "موجودی"],
          [".cta-eyebrow", "اتوماسیون معاملاتی سفارشی"],
          [".cta-head h2", "استراتژی خودت را خودکار کن — یا از ستاپ‌های آماده ما استفاده کن"],
          [".cta-opt:nth-child(1) .cta-badge", "گزینه ۰۱"],
          [".cta-opt:nth-child(1) h3", "اتوماسیون استراتژی اختصاصی شما"],
          { sel: ".cta-opt:nth-child(1) p", html: "قوانین ورود و خروج، اندیکاتورها یا آلرت‌های TradingView را بفرستید. ما یک ربات تمیز و آماده اجرا برای <strong>MT4/MT5 (MQL4/MQL5)، پایتون یا وب‌هوک تریدینگ‌ویو</strong> با مدیریت حجم، کنترل افت سرمایه و اعلان تلگرام می‌سازیم." },
          [".cta-opt:nth-child(2) .cta-badge", "گزینه ۰۲"],
          [".cta-opt:nth-child(2) h3", "استراتژی‌های تست‌شده داخلی ما"],
          { sel: ".cta-opt:nth-child(2) p", html: "هنوز استراتژی کدنویسی‌شده ندارید؟ با <strong>استراتژی‌های الگوریتمی داخلی استودیو FlowCraft</strong> شروع کنید که متناسب با جفت‌ارز، بروکر و سطح ریسک شما تنظیم و با راهنمای کامل تحویل می‌شوند." },
          { sel: ".cta-footer a", firstText: "درخواست ربات اختصاصی ←", href: "../../index.html?lang=fa#contact" },
          [".cta-note", "پاسخ زیر ۴ ساعت · تحویل مرحله‌ای (ریالی و ارزی USD / USDT)"],
          [".footer-inner > span", "TradeFlow FX — دموی تعاملی بک‌تست ساخته‌شده توسط استودیو FlowCraft"]
        ]
      }
    }
  };

  let currentLang = "en";
  let currentTheme = "emerald";
  let toastTimer = null;

  function detectLang() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("lang");
    if (fromUrl === "fa" || fromUrl === "en") return fromUrl;
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "fa" || saved === "en") return saved;
    } catch (_) {}
    return "en";
  }

  function detectTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_ACCENT_KEY);
      if (saved && THEMES[saved]) return saved;
    } catch (_) {}
    return "emerald";
  }

  function showToast(msg) {
    const el = document.getElementById("fcToast");
    if (!el || !msg) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function applyEntry(entry) {
    if (Array.isArray(entry)) {
      const el = document.querySelector(entry[0]);
      if (el) el.textContent = entry[1];
      return;
    }
    if (!entry || !entry.sel) return;
    const el = document.querySelector(entry.sel);
    if (!el) return;
    if (entry.placeholder !== undefined) el.setAttribute("placeholder", entry.placeholder);
    if (entry.html !== undefined) el.innerHTML = entry.html;
    if (entry.href !== undefined) el.setAttribute("href", entry.href);
    if (entry.firstText !== undefined) {
      const textNode = Array.from(el.childNodes).find((n) => n.nodeType === Node.TEXT_NODE);
      if (textNode) {
        textNode.nodeValue = entry.firstText;
      } else {
        el.prepend(document.createTextNode(entry.firstText));
      }
    }
  }

  function injectChrome() {
    if (!document.querySelector(".theme-backdrop")) {
      const bd = document.createElement("div");
      bd.className = "theme-backdrop";
      bd.setAttribute("aria-hidden", "true");
      bd.innerHTML =
        '<div class="backdrop-layer" data-bg="emerald"></div>' +
        '<div class="backdrop-layer" data-bg="cyan"></div>' +
        '<div class="backdrop-layer" data-bg="violet"></div>' +
        '<div class="backdrop-layer" data-bg="amber"></div>' +
        '<div class="backdrop-vignette"></div>';
      document.body.prepend(bd);
    }

    if (!document.getElementById("scrollProgress")) {
      const bar = document.createElement("div");
      bar.id = "scrollProgress";
      bar.setAttribute("aria-hidden", "true");
      document.body.prepend(bar);
    }

    if (!document.getElementById("fcToast")) {
      const toast = document.createElement("div");
      toast.id = "fcToast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    const bannerInner = document.querySelector(".demo-banner .banner-inner");
    if (bannerInner && !bannerInner.querySelector(".fc-banner-controls")) {
      const ctrl = document.createElement("div");
      ctrl.className = "fc-banner-controls";
      ctrl.innerHTML =
        '<div class="lang-switcher" role="group" aria-label="Language switcher">' +
        '  <button class="lang-btn" type="button" data-lang="en" aria-pressed="false">EN</button>' +
        '  <button class="lang-btn" type="button" data-lang="fa" aria-pressed="false">فا</button>' +
        '</div>' +
        '<div class="theme-menu" id="themeMenu">' +
        '  <button class="theme-trigger" id="themeMenuBtn" type="button" aria-label="Theme color switcher" aria-haspopup="menu" aria-expanded="false" aria-controls="themePopover">' +
        '    <span class="theme-dot" aria-hidden="true"></span>' +
        '    <svg class="theme-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '  </button>' +
        '  <div class="theme-popover" id="themePopover" role="menu">' +
        Object.entries(THEMES)
          .map(
            ([key, val]) =>
              `<button class="theme-option" type="button" role="menuitemradio" aria-checked="false" data-accent="${key}" style="--orb:${val.hex}"><span class="theme-opt-dot" aria-hidden="true"></span><span class="theme-opt-label" data-label-key="${key}">${val.en}</span></button>`
          )
          .join("") +
        "  </div>" +
        "</div>";
      bannerInner.appendChild(ctrl);
    }
  }

  function applyTheme(key, silent = false) {
    const theme = THEMES[key] || THEMES.emerald;
    currentTheme = THEMES[key] ? key : "emerald";
    document.documentElement.style.setProperty("--fc-accent", theme.hex);
    document.documentElement.style.setProperty("--fc-accent-rgb", theme.rgb);
    document.documentElement.setAttribute("data-theme", currentTheme);

    document.querySelectorAll(".theme-option[data-accent]").forEach((opt) => {
      const active = opt.getAttribute("data-accent") === currentTheme;
      opt.classList.toggle("active", active);
      opt.setAttribute("aria-checked", String(active));
    });

    try {
      localStorage.setItem(STORAGE_ACCENT_KEY, currentTheme);
    } catch (_) {}

    if (!silent) {
      const prefix = DEMO_COPY[currentLang].accentToast;
      const label = theme[currentLang] || theme.en;
      showToast(`${prefix} ${label}`);
    }
  }

  function applyLang(lang, syncUrl = true) {
    currentLang = lang === "fa" ? "fa" : "en";
    const copy = DEMO_COPY[currentLang];
    const demoKey = document.body.getAttribute("data-demo") || "";

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "fa" ? "rtl" : "ltr";

    document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll(".theme-opt-label[data-label-key]").forEach((lbl) => {
      const k = lbl.getAttribute("data-label-key");
      if (THEMES[k]) lbl.textContent = THEMES[k][currentLang];
    });

    const backLink = document.querySelector(".demo-banner .back-link");
    if (backLink) {
      backLink.textContent = copy.back;
      backLink.setAttribute(
        "href",
        currentLang === "fa" ? "../../index.html?lang=fa#demos" : "../../index.html#demos"
      );
    }

    const footerBack = document.querySelector(".footer-inner a");
    if (footerBack) {
      footerBack.textContent = copy.footerBack;
      footerBack.setAttribute(
        "href",
        currentLang === "fa" ? "../../index.html?lang=fa#demos" : "../../index.html#demos"
      );
    }

    const note = document.querySelector(".demo-banner .banner-note");
    if (note && copy.notes[demoKey]) {
      note.textContent = copy.notes[demoKey];
    }

    const entries = copy.selectors[demoKey] || [];
    entries.forEach(applyEntry);

    try {
      localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    } catch (_) {}

    if (syncUrl && window.history?.replaceState) {
      const url = new URL(window.location.href);
      if (currentLang === "fa") {
        url.searchParams.set("lang", "fa");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState({}, "", url.toString());
    }
  }

  function wireInteractions() {
    document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.getAttribute("data-lang"), true));
    });

    const themeMenu = document.getElementById("themeMenu");
    const themeMenuBtn = document.getElementById("themeMenuBtn");
    const closeMenu = () => {
      if (!themeMenu || !themeMenuBtn) return;
      themeMenu.classList.remove("open");
      themeMenuBtn.setAttribute("aria-expanded", "false");
    };

    if (themeMenu && themeMenuBtn) {
      themeMenuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !themeMenu.classList.contains("open");
        themeMenu.classList.toggle("open", willOpen);
        themeMenuBtn.setAttribute("aria-expanded", String(willOpen));
      });
      document.addEventListener("click", (e) => {
        if (!themeMenu.contains(e.target)) closeMenu();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMenu();
      });
    }

    document.querySelectorAll(".theme-option[data-accent]").forEach((opt) => {
      opt.addEventListener("click", () => {
        applyTheme(opt.getAttribute("data-accent"), false);
        closeMenu();
      });
    });

    // Pointer spotlight on glass cards
    document
      .querySelectorAll(".panel, .kpi-card, .p-node, .pricing-card, .price-card, .cta-opt, .feature-stage")
      .forEach((card) => {
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        });
      });

    // Scroll progress bar
    const progressBar = document.getElementById("scrollProgress");
    const updateScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const pct = height > 0 ? Math.min(100, Math.max(0, (top / height) * 100)) : 0;
      if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    updateScroll();
  }

  injectChrome();
  applyTheme(detectTheme(), true);
  applyLang(detectLang(), false);
  wireInteractions();
})();

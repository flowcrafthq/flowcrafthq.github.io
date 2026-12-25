# Amin Mohammadzadeh — Global Freelance Portfolio

Fast, zero-dependency, single-page English freelancer portfolio with 3 self-contained live interactive demos, ready for free static hosting on **GitHub Pages**, **Cloudflare Pages**, or **Vercel**.

## Project Structure

```text
global-freelance-portfolio/
├── index.html                  # Main English portfolio
├── styles.css
├── app.js
├── demos/
│   ├── saas-landing/           # Demo 1: PulseFlow (B2B SaaS landing page)
│   ├── ai-automation/          # Demo 2: LeadPulse AI (5-node n8n/Python simulator)
│   └── data-dashboard/         # Demo 3: MetricGrid (RevOps & Excel KPI dashboard)
├── outreach/                   # Phase 2: Direct client acquisition kit
│   ├── reddit-templates.md
│   ├── x-indiehackers-templates.md
│   ├── linkedin-agency-templates.md
│   ├── daily-30min-workflow.md
│   └── tracker.csv
├── .gitignore
├── PROJECT_BRIEF.md
└── README.md
```

All internal links use strictly relative paths (`./...` and `../../...`), so the site works on both root domains and repository subpaths.

## Local Preview

Using Python:

```bash
python -m http.server 8080
```

Or using Node:

```bash
npx serve .
```

Then open `http://localhost:8080`.

## Before Your First Git Commit

Global `git config` is not set in this environment yet. Set your name and email once:

```bash
git config --global user.name "Amin Mohammadzadeh"
git config --global user.email "amin.m1818@gmail.com"
```

Initialize and push:

```bash
git init
git add .
git commit -m "Initial portfolio and 3 interactive demos"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Free Static Hosting Options

### 1. GitHub Pages
1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<your-repo>/`.

### 2. Cloudflare Pages
1. Push this repo to GitHub.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository.
4. Leave **Build command** empty and **Build output directory** as `/`.
5. Click **Save and Deploy**.

### 3. Vercel
1. Push this repo to GitHub.
2. Go to **vercel.com → Add New → Project** and import the repository.
3. Keep Framework Preset as **Other** (static site) with no build command.
4. Click **Deploy**.

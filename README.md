# Regional Product report cards — platform template (v5)

A product-report hub for **all Regional Product squads** (Shopee Supply Chain). This first cut publishes five products across the **Network**, **Line Haul** and **Cross-domain** modules, with reported outcomes, product phases, the 18 Dec 2026 squad plan, RACI, KPIs, knowledge base and owners.

## Live links

- **Site (GitHub Pages, live):** https://andyyu6227.github.io/regional-product-hub/
- **Streamlit wrapper:** **not created yet** — Streamlit Community Cloud has no CLI/API for creating a new app, so the first app must be created in the web UI with the repo owner's GitHub login (one click; see below). Suggested URL after deploy: https://regional-product-hub.streamlit.app/. Use the GitHub Pages link for now.

The Streamlit app embeds the GitHub Pages site full-screen. Direct deep links (for example a product page, market coverage or the 2027 plan) should use the GitHub Pages URL.

## What is in this repo

- `docs/` — the built static site served by GitHub Pages: Home, Products, Team, 2027 plan, Knowledge base, Data notes, five product report cards, redirect aliases, self-hosted fonts and assets. Latest build: **v5, 22 Dec 2026** (`SITE_VERSION=20261222a`; sheet sync 18 Dec 2026).
- `streamlit_app.py` — Streamlit Community Cloud shell that displays the site edge-to-edge.
- `requirements.txt`, `.streamlit/config.toml` — Streamlit Cloud settings.

The editable source (`build.py`, `content.py`, `content_sheet.py`, audit and review records) lives in the internal work-assistant deliverable; this repo carries the built site for public sharing.

## What is in v5

- **For all Regional Product squads:** removed “Middle Mile Optimisation”, “Five products in one planning chain” and Portfolio watch/The portfolio. Home/Team/plan/data notes state that this is the first published squad cut and the structure is open to other squads.
- **Squad Lead:** “Huaian Yu” is replaced by **Squad Lead** everywhere; the personal email is removed. The squad is reachable through the product owners (email links on each product page and Team) or on SeaTalk. Product owners keep their work emails.
- **Audience-centric Why:** Bring broader value (reuse real solutions across markets), Feedback channel (direct email feedback route), Track impact clearly (reported outcomes strip on Products).
- **Our product phases:** **Pilot / Active / Maintenance / Retired**, with definitions and counts. Current mapping: Active — Network Optimization Toolbox, LH Trips Optimizer, LH Fleet Optimizer, LH Copilot; Pilot — E2E Simulator; Maintenance — 0; Retired — 0. Market stage is separate and shown on product pages and the market coverage table.
- **Product modules by SPX domain:** Network / Line Haul / Cross-domain (E2E Simulator, which spans FM/LH/LM) / Shared. Cards show only product name, domain, phase and problem statement.
- **Products page:** phase filter and search; reported outcomes strip (US$6.35M Fleet BR, 44.5% Trips ID, US$0.32M Network ID, 25 Copilot BR SOCs scale only; not a total); market coverage table for BR/ID/TH/PH/MY; 2027 direction.
- **Search:** default scope is **Products & outcomes**; an **Everything** toggle adds the 2027 plan, projects, KPIs, assets and opportunities.
- **Team/leadership:** RACI uses Squad Lead; current asks/gates (18 Dec sync) with owners and dates; the three 1 Dec decisions are marked past due with status not recorded.

## Content and dates

- **Outcome metrics:** latest monthly record 24 Sep 2026 (September month-to-date); reported, not finance-confirmed.
- **Plan, progress, RACI, KPIs, knowledge index:** master Google Sheet sync 18 Dec 2026 (workbook modified 21 Dec 2026); v5 built 22 Dec 2026.
- 2027 target scope, KPI targets and expected value are plans, not reported outcomes or commitments.
- Copilot is shown at scale only; E2E has no reported outcome yet; savings are capability/market-specific and not additive.
- Reader-facing workspace paths replace legacy internal workspace labels with “Regional Product”; raw source retains literal names.
- Product-owner work emails and four named market contacts from the knowledge index appear on the site. The Squad Lead's personal email is not shown.

## Deploy / update

GitHub Pages publishes `docs/` from `main` automatically after each push.

First-time Streamlit Cloud deploy (one manual click; Streamlit Community Cloud has no CLI/API for app creation):

1. Open the deploy link: https://share.streamlit.io/deploy?repository=andyyu6227/regional-product-hub&branch=main&mainModule=streamlit_app.py — sign in with GitHub (`andyyu6227`) if asked.
2. Confirm repo `andyyu6227/regional-product-hub`, branch `main`, main file `streamlit_app.py`; click **Deploy**.
3. Choose the subdomain `regional-product-hub` (URL then https://regional-product-hub.streamlit.app/).

After that, every push to `main` rebuilds the Streamlit app.

## Public exposure

The repo and GitHub Pages are **public** because public access was selected for sharing. That makes the internal plan, RACI/KPI content, product-owner work emails and four named market contacts visible at the URL. The Squad Lead's personal address was removed. If this should be internal-only, move hosting to internal GitLab Pages/MyPage or add access control.

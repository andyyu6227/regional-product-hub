# Regional Product hub — simplified report-card site (v7.3)

A deliberately small public demo for Regional Product (Shopee Supply Chain): **Home** explains the idea and helps you search; **Products** follows the OGP Report Cards directory design (title → search → icon module tabs → uniform cards); **Team** is a member list; each member page is their portfolio.

- **Site (GitHub Pages):** https://andyyu6227.github.io/regional-product-hub/
- **Streamlit wrapper:** not created yet — Streamlit Community Cloud has no CLI/API for creating a new app, so the first app needs one manual web click (see below). Suggested URL after deploy: https://regional-product-hub.streamlit.app/

The Streamlit shell embeds the GitHub Pages site full-screen, so deep links should use the Pages URL.

## What is in v7.3 (23 Dec 2026)

- **v7.3 update — Team is people-first:** a first-name **A–Z index (C / H / M)** and rows sorted by first name — Chengcheng Huang, Heather Lu, **Huaian**, Murphy. Rows and member pages show name + portfolio focus, not job titles, reporting lines or capacity. No “Squad Lead”; **Huaian** appears by name with a five-product **Portfolio**. Murphy’s two work areas no longer mention 0.5 FTE or “Shared role”. `team/squad-lead.html` is retired (404).
- **v7.3 update — Home:** H1 is `Find a product for your next decision` (no full stop). The lede now reads: “Regional Product builds features for the backbone of operations and for operational efficiency and SLA improvement. See what exists, what it has delivered, and who to talk to.” Feedback card points to **Huaian on SeaTalk**.
- **v7.2 update — Fit for your market on every product page:** directly below How it works, four checks help local teams judge suitability — **When it fits**, **Onboarding cost**, **Local input**, **Pilot criteria** — plus a **Before scaling** limit. Content comes from the internal adoption guide; no pricing is invented (commercial terms are noted as not recorded in this snapshot and to be confirmed with the owner).
- **v7.1 update — Products page uses the OGP Report Cards design** (https://reports.open.gov.sg/products): `Product report cards` H1 (centred desktop, left mobile), pill search, icon tabs **All / Network / Line Haul / Cross-domain** with active underline, and a flat uniform card grid — logo mark, product name + domain pill, `Owner: … · For market teams`, problem statement, phase pill. 3 columns on desktop, 2 on tablet, 1 on phone. No module headings, no wide single-product rows, no text links. Site chrome (light Home/Products/Team top bar and minimal footer) is kept for consistency with Home/Team.
- **Phase pills** follow OGP semantics site-wide: Pilot blue, Active green, Maintenance amber, Retired grey.
- **Only three top-level entries:** Home / Products / Team in the top bar. Home has no body links; the footer has no links. Product cards and team rows are the only ways into product/member pages.
- **Home:** hero vision + search, **Why this platform** (three audience values), **Product lifecycle** (Pilot / Active / Maintenance / Retired, with counts and one-line definitions). Removed: Who we are, product preview, outcomes strip, CTA band.
- **Team:** four-row member list sorted by first name with an A–Z index (C / H / M); rows show name + product focus only. Each member page is profile + portfolio: Chengcheng Huang = 3 Line Haul products; Heather Lu = 2 products; Huaian = all five products; Murphy = 2 work areas (no 0.5 FTE / shared-role labels). Product pages still show the owner’s role for contact context.
- **Product pages:** problem + summary; markets (live / piloting / in build / planned 2027) + next milestone; outcomes or pilot progress with caveat and source line; 4-step how it works; owner email + portfolio link.
- **Removed pages:** `2027-plan.html`, `knowledge-base.html`, `data-notes.html`, `feedback.html`, `capabilities.html`, `results.html`, `updates.html` — all return 404 on Pages.
- **Search + tabs:** Home typeahead; click a suggestion (or ↑/↓ + Enter) to open a product; Enter and Search both open Products with `?q=` applied. Products combines live search with module tabs and keeps `?q=` / `?module=` in the URL, with clear/Esc/empty states. Phase, module, `savings` and market-code queries act as precise filters; owner names, problems, sources and outcome numbers also match. No global search overlay.
- **Feedback:** email the product owner from any product page (prefilled subject), or reach Huaian on SeaTalk for platform / new-product ideas. No form or register is included.

## Data and dates

- **Plan snapshot:** 18 Dec 2026 (master sheet sync; workbook export 22 Dec 2026).
- **Outcome metrics:** latest monthly record 24 Sep 2026; September figures are month-to-date.
- **Next milestones** follow the 22 Dec sheet: Network `31 Dec 2026 · ID Ramadan network design`; Trips `Q1 2027 · ID Inter-SOC Planner go-live (date TBD)`; Fleet `Q1 2027 · TH own-fleet allocation trial gate`; Copilot `28 Feb 2027 · MY Copilot v1`; E2E `15 Jan 2027 · TH offline simulation logic`.
- **Honest claims:** reported savings are not finance-confirmed; Fleet’s US$6.35M is BR own-fleet allocation, Jan–Sep 2026, and its 578 is an offline weeks 45–49 backtest (plan output, not executed trips); Copilot has no savings claim yet (3 clean before/after SOCs, measurement in progress); E2E is Pilot progress with no outcome claim. Outcomes are product-specific, not additive.
- **Markets:** Network `BR live · ID piloting · TH planned 2027`; Trips `BR, ID, TH, PH live`; Fleet `BR live · ID, TH planned 2027`; Copilot `BR live · ID in build · TH, MY planned 2027`; E2E `TH in build · ID, BR planned 2027`.
- Each product page carries a source line under its numbers; the footer carries both the plan snapshot and outcome record dates.

## What is in this repo

- `docs/` — the built static site served by GitHub Pages: 12 HTML pages (Home, Products, Team, five product pages, four member pages), self-hosted fonts, one CSS file, one JS file and a five-product search index. Latest build: v7.3, 23 Dec 2026 (`SITE_VERSION=20261223e`).
- `streamlit_app.py` — Streamlit Community Cloud shell that displays the Pages site edge-to-edge.
- `requirements.txt`, `.streamlit/config.toml` — Streamlit Cloud settings.

The editable source (`content.py`, `build.py`, `audit_v7.py`, review records and the archived v6 source) lives in the internal work-assistant deliverable; this repo carries the built site for public sharing. v7.3 passed 629 local checks and 88 public checks; the Products OGP design passed an independent fidelity review (Pass with fixes; both wrapping fixes applied).

## Public exposure

The repo and GitHub Pages are **public** because public access was selected for sharing. That makes reported outcomes, next milestones, planned markets, product-owner work emails (Chengcheng Huang, Heather Lu), team names and product focus visible at the URL. Team/member pages no longer show job titles, org structure, capacity or 0.5 FTE. Huaian’s and Murphy’s emails are not shown; Huaian is reachable on SeaTalk and Murphy via the product owners. If this should be internal-only, move hosting to internal GitLab Pages/MyPage or add access control.

## Deploy / update

GitHub Pages publishes `docs/` from `main` automatically after each push.

First-time Streamlit Cloud deploy (one manual click):

1. Open https://share.streamlit.io/deploy?repository=andyyu6227/regional-product-hub&branch=main&mainModule=streamlit_app.py and sign in with GitHub (`andyyu6227`) if asked.
2. Confirm repo `andyyu6227/regional-product-hub`, branch `main`, main file `streamlit_app.py`; click **Deploy**.
3. Choose the subdomain `regional-product-hub` (URL then https://regional-product-hub.streamlit.app/).

After that, every push to `main` rebuilds the Streamlit app automatically, and it embeds the current Pages build.

# Regional Product report cards — public demo

A product-centric website for Regional Product, Middle Mile Optimisation (Shopee Supply Chain). Five products, reported outcomes, the 18 Dec 2026 master-sheet plan, RACI, KPIs, knowledge base and owners.

## Live links

- **Site (GitHub Pages, live):** https://andyyu6227.github.io/regional-product-hub/
- **Streamlit wrapper:** **not created yet** — Streamlit Community Cloud has no CLI/API for creating a new app, so the first app must be created in the web UI with the repo owner's GitHub login (one click; see below). Suggested URL after deploy: https://regional-product-hub.streamlit.app/. Use the GitHub Pages link for now.

The Streamlit app embeds the GitHub Pages site full-screen. Direct deep links (for example a product page or the 2027 plan) should use the GitHub Pages URL.

## What is in this repo

- `docs/` — the built static site served by GitHub Pages (Home, Products, Team, 2027 plan, Knowledge base, Data notes, five product report cards, redirect aliases, assets/fonts). Latest build: 21 Dec 2026, sheet sync 18 Dec 2026, UI polish by the Kimi UI Review agent.
- `streamlit_app.py` — Streamlit Community Cloud shell that displays the site edge-to-edge.
- `requirements.txt`, `.streamlit/config.toml` — Streamlit Cloud settings.

The editable source (`build.py`, `content.py`, `content_sheet.py`, audit and review records) lives in the internal work-assistant deliverable; this repo carries the built site for public sharing.

## Deploy / update

GitHub Pages publishes `docs/` from `main` automatically after each push.

First-time Streamlit Cloud deploy (one manual click; Streamlit Community Cloud has no CLI/API for app creation):

1. Open the deploy link: https://share.streamlit.io/deploy?repository=andyyu6227/regional-product-hub&branch=main&mainModule=streamlit_app.py — sign in with GitHub (`andyyu6227`) if asked.
2. Confirm repo `andyyu6227/regional-product-hub`, branch `main`, main file `streamlit_app.py`; click **Deploy**.
3. Choose the subdomain `regional-product-hub` (URL then https://regional-product-hub.streamlit.app/).

After that, every push to `main` rebuilds the Streamlit app.

## Content and dates

- **Outcome metrics:** latest monthly record 24 Sep 2026 (September month-to-date); reported, not finance-confirmed.
- **Plan, progress, RACI, KPIs, knowledge index:** master Google Sheet sync 18 Dec 2026 (workbook modified 21 Dec 2026); built 21 Dec 2026.
- 2027 target scope, KPI targets and expected value are plans, not reported outcomes or commitments.
- Copilot is shown at scale only; E2E has no reported outcome yet; savings are capability/market-specific and not additive.
- Owner work emails and internal market contacts appear on the site for internal use. This is an internal demo; do not circulate beyond the intended audience without checking.
